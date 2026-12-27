import { act, cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { IDBFactory } from "fake-indexeddb";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { createRecoveryPhrase } from "@sharadox/end-to-end-encryption-web-library/recovery-phrase";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { createMemoryHealthStore } from "@sharadox/micael-pires-web-library/health-store";
import { browserVaultApi } from "@sharadox/micael-pires-web-library/health-vault-browser";
import { ImportCard } from "@sharadox/micael-pires-web-library/import-card";
import { PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

async function anExport() {
  const phrase = createRecoveryPhrase();
  const vault = await browserVaultApi({ store: createMemoryHealthStore(), indexedDB: new IDBFactory() }).setUp(phrase);
  await vault.writeProfile(PROFILE);
  return { phrase, text: JSON.stringify(await vault.exportData("2026-12-27T10:00:00.000Z")) };
}

function Shown() {
  const { status, profile } = useHealthData();
  return <output>{`${status} ${profile?.programStartDate ?? "-"}`}</output>;
}

const fill = async (text: string, phrase: string) => {
  await act(async () => {
    fireEvent.change(screen.getByLabelText("Export File"), { target: { files: [new File([text], "export.json")] } });
  });
  fireEvent.change(screen.getByRole("textbox", { name: "Recovery Phrase" }), {
    target: { value: `  ${phrase.toUpperCase()}\n` },
  });
};

test("an export and its phrase bring the records back, even on a device never set up", async () => {
  const { phrase, text } = await anExport();
  await renderWithRecords(
    <>
      <ImportCard locale="en" />
      <Shown />
    </>,
    { state: "empty" },
  );
  const button = screen.getByRole("button", { name: "Import" }) as HTMLButtonElement;
  expect(button.disabled).toBe(true);
  await fill(text, phrase);
  await act(async () => fireEvent.click(button));
  await waitFor(() => expect(screen.getByText("Records imported.")).toBeTruthy());
  expect(document.querySelector("output")!.textContent).toBe("unlocked 2026-12-28");
  expect((screen.getByRole("textbox", { name: "Recovery Phrase" }) as HTMLTextAreaElement).value).toBe("");
});

test("a changed file, a file that isn't one, or the wrong phrase is refused", async () => {
  const { phrase, text } = await anExport();
  await renderWithRecords(<ImportCard locale="en" />, { state: "locked" });
  const at = text.lastIndexOf('"e2e1.') + 40;
  const changed = text.slice(0, at) + (text[at] === "A" ? "B" : "A") + text.slice(at + 1);
  await fill(changed, phrase);
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Import" })));
  await waitFor(() =>
    expect(screen.getAllByText("This file isn't an export this phrase opens, or it was changed.").length).toBe(1),
  );
  await fill("not json", phrase);
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Import" })));
  await waitFor(() =>
    expect(screen.getAllByText("This file isn't an export this phrase opens, or it was changed.").length).toBe(2),
  );
  await fill(text, createRecoveryPhrase());
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Import" })));
  await waitFor(() =>
    expect(screen.getAllByText("This file isn't an export this phrase opens, or it was changed.").length).toBe(3),
  );
  await act(async () => {
    fireEvent.change(screen.getByLabelText("Export File"), { target: { files: [] } });
  });
  fireEvent.submit(screen.getByRole("button", { name: "Import" }).closest("form")!);
});
