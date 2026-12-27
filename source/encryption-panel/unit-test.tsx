import { act, cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { EncryptionPanel } from "@sharadox/micael-pires-web-library/encryption-panel";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function Shown() {
  const { status } = useHealthData();
  return <output>{status}</output>;
}

test("the browser warning, the export reminder, Export, the device switch, a new phrase and Lock", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:x");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  const clicked = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  await renderWithRecords(
    <>
      <EncryptionPanel locale="en" />
      <Shown />
    </>,
  );
  expect(screen.getByText(/Clearing the browser's data without an export loses them for good/)).toBeTruthy();
  expect(screen.getByText("Never exported yet.")).toBeTruthy();
  expect(screen.getByText(/^Export now to keep a copy outside this browser/)).toBeTruthy();
  expect(screen.getByText(/This device stays unlocked\./)).toBeTruthy();
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Export" })));
  await waitFor(() => expect(clicked).toHaveBeenCalled());
  expect(screen.getByText(/^Last export: /)).toBeTruthy();
  expect(screen.queryByText(/^Export now to keep a copy/)).toBeNull();
  await act(async () => fireEvent.click(screen.getByRole("switch", { name: "Keep This Device Unlocked" })));
  await waitFor(() => expect(screen.getByText(/The recovery phrase is needed on this device\./)).toBeTruthy());
  fireEvent.click(screen.getByRole("button", { name: "New Recovery Phrase" }));
  expect(screen.getByRole("heading", { name: "New Recovery Phrase" })).toBeTruthy();
  const words = [...screen.getByRole("list", { name: "Recovery Phrase" }).querySelectorAll("li")].map(
    (item) => item.textContent!,
  );
  fireEvent.click(screen.getByLabelText("I Understand That Sharadox Can't Recover My Data"));
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  for (const field of screen.getAllByLabelText(/^Word \d+$/)) {
    const number = Number((field as HTMLInputElement).labels![0]!.textContent!.replace("Word ", ""));
    fireEvent.change(field, { target: { value: words[number - 1] } });
  }
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Use the New Phrase" })));
  await waitFor(() =>
    expect(screen.getByText("Your new recovery phrase is set; the old one no longer works.")).toBeTruthy(),
  );
  await waitFor(() => expect(screen.queryByRole("heading", { name: "New Recovery Phrase" })).toBeNull());
  fireEvent.click(screen.getByRole("button", { name: "Lock This Device" }));
  await waitFor(() => expect(document.querySelector("output")!.textContent).toBe("locked"));
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Import an Export" })).toBeTruthy();
});

test("a week after the last export, the reminder comes back", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:x");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  vi.spyOn(Date.prototype, "toISOString").mockReturnValueOnce("2027-01-01T05:00:00.000Z");
  await renderWithRecords(<EncryptionPanel locale="en" />, { today: "2027-01-09" });
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Export" })));
  await waitFor(() => expect(screen.getByText("Last export: Friday, January 1, 2027.")).toBeTruthy());
  expect(screen.getByText(/^It has been more than a week since your last export/)).toBeTruthy();
});
