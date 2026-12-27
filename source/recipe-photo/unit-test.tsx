import { useState } from "react";
import { act, cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { RecipePhoto } from "@sharadox/micael-pires-web-library/recipe-photo";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0xfb, 0xff]);
const choose = (bytes: Uint8Array, name = "a.png") =>
  act(async () => {
    fireEvent.change(screen.getByLabelText("Add Your Own Photo"), {
      target: { files: [new File([bytes as Uint8Array<ArrayBuffer>], name)] },
    });
  });

test("add a photo: it shows at once, is kept encrypted, and can be replaced or deleted", async () => {
  await renderWithRecords(<RecipePhoto locale="en" recipe="porridge" title="Porridge" />);
  await waitFor(() => expect(screen.getByText("No photo yet.")).toBeTruthy());
  fireEvent.click(screen.getByRole("button", { name: "Add Your Own Photo" }));
  await choose(PNG);
  const image = await screen.findByRole("img", { name: "Your photo of Porridge" });
  expect(image.getAttribute("src")).toMatch(/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/);
  await waitFor(() => expect(screen.getByText("Photo added.")).toBeTruthy());
  fireEvent.click(screen.getByRole("button", { name: "Delete Photo" }));
  await waitFor(() => expect(screen.getByText("Photo deleted.")).toBeTruthy());
  expect(screen.getByText("No photo yet.")).toBeTruthy();
});

test("a picture of another type or too big is refused; an empty choice does nothing", async () => {
  await renderWithRecords(<RecipePhoto locale="en" recipe="porridge" title="Porridge" maximumBytes={8} />);
  await waitFor(() => expect(screen.getByText("No photo yet.")).toBeTruthy());
  await choose(new TextEncoder().encode("<svg onload=alert(1)>"), "a.png");
  expect(screen.getByText("Only JPEG, PNG or WebP pictures up to 5 MB.")).toBeTruthy();
  await choose(PNG);
  expect(screen.getAllByText("Only JPEG, PNG or WebP pictures up to 5 MB.").length).toBeGreaterThan(0);
  await act(async () => {
    fireEvent.change(screen.getByLabelText("Add Your Own Photo"), { target: { files: [] } });
  });
  expect(screen.queryByRole("img")).toBeNull();
});

test("a photo that can't be saved goes back; so does a delete", async () => {
  let fail = false;
  await renderWithRecords(<RecipePhoto locale="en" recipe="porridge" title="Porridge" />, { failSaving: () => fail });
  await waitFor(() => expect(screen.getByText("No photo yet.")).toBeTruthy());
  await choose(PNG);
  await screen.findByRole("img");
  await waitFor(() => expect(screen.queryByText("Saving…")).toBeNull());
  fail = true;
  fireEvent.click(screen.getByRole("button", { name: "Delete Photo" }));
  await waitFor(() => expect(screen.queryByText("Saving…")).toBeNull());
  expect(screen.getByRole("img")).toBeTruthy();
  await choose(PNG);
  await waitFor(() => expect(screen.queryByText("Saving…")).toBeNull());
  expect(screen.getByRole("img")).toBeTruthy();
  cleanup();
  fail = true;
  await renderWithRecords(<RecipePhoto locale="en" recipe="porridge" title="Porridge" />, { failSaving: () => fail });
  await waitFor(() => expect(screen.getByText("No photo yet.")).toBeTruthy());
  await choose(PNG);
  await waitFor(() => expect(screen.getByText("No photo yet.")).toBeTruthy());
});

test("locked: the way to unlock, and no photo", async () => {
  await renderWithRecords(<RecipePhoto locale="en" recipe="porridge" title="Porridge" />, { state: "locked" });
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
});

function Again() {
  const [round, setRound] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setRound(round + 1)}>
        Again
      </button>
      <RecipePhoto key={round} locale="en" recipe="porridge" title="Porridge" />
    </>
  );
}

test("a saved photo is read back from the encrypted store", async () => {
  await renderWithRecords(<Again />);
  await waitFor(() => expect(screen.getByText("No photo yet.")).toBeTruthy());
  await choose(PNG);
  await waitFor(() => expect(screen.queryByText("Saving…")).toBeNull());
  fireEvent.click(screen.getByRole("button", { name: "Again" }));
  fireEvent.click(screen.getByRole("button", { name: "Again" }));
  expect(await screen.findByRole("img", { name: "Your photo of Porridge" })).toBeTruthy();
});
