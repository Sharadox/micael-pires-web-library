import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { ToastProvider } from "@sharadox/interface-web-library/toast";
import { SetUpDialog, UnlockDialog } from "@sharadox/micael-pires-web-library/vault-dialog";

const PHRASE = Array.from({ length: 24 }, (_, index) => `word${index + 1}`).join(" ");
const VALID = "abandon ".repeat(23) + "art";

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const shell = (node: ReactNode) => (
  <ToastProvider label="Notifications" dismissLabel="Close">
    {node}
  </ToastProvider>
);
const wrap = (node: ReactNode) => render(shell(node));
const UNDERSTAND = "I Understand That Sharadox Can't Recover My Data";

test("set-up shows the 24 words and the warning, and can't go on before the checkbox", () => {
  wrap(
    <SetUpDialog
      locale="en"
      open
      onClose={() => {}}
      onSetUp={async () => true}
      createPhrase={() => PHRASE}
      pickWords={() => [0, 5, 23]}
    />,
  );
  expect(screen.getByText(/Sharadox can't recover it, and nobody else can/)).toBeTruthy();
  expect(screen.getByRole("list", { name: "Recovery Phrase" }).querySelectorAll("li")).toHaveLength(24);
  const next = screen.getByRole("button", { name: "Next" }) as HTMLButtonElement;
  expect(next.disabled).toBe(true);
  fireEvent.click(screen.getByLabelText(UNDERSTAND));
  expect(next.disabled).toBe(false);
});

test("set-up downloads a text file of the words to keep", async () => {
  const create = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:words");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  wrap(
    <SetUpDialog
      locale="pt"
      open
      onClose={() => {}}
      onSetUp={async () => true}
      createPhrase={() => PHRASE}
      pickWords={() => [0, 5, 23]}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Descarregar as Palavras" }));
  expect(await (create.mock.calls[0]![0] as Blob).text()).toContain(PHRASE);
});

test("set-up asks three words back, refuses wrong ones, then sets up and closes", async () => {
  const onSetUp = vi.fn(async () => true);
  const onClose = vi.fn();
  wrap(
    <SetUpDialog
      locale="en"
      open
      onClose={onClose}
      onSetUp={onSetUp}
      createPhrase={() => PHRASE}
      pickWords={() => [0, 5, 23]}
    />,
  );
  fireEvent.click(screen.getByLabelText(UNDERSTAND));
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  fireEvent.change(screen.getByLabelText("Word 1"), { target: { value: "word1" } });
  fireEvent.change(screen.getByLabelText("Word 6"), { target: { value: "nope" } });
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Finish Set-Up" })));
  expect(screen.getByText("That isn't word 6.")).toBeTruthy();
  expect(screen.getByText("That isn't word 24.")).toBeTruthy();
  expect(onSetUp).not.toHaveBeenCalled();
  fireEvent.change(screen.getByLabelText("Word 6"), { target: { value: " Word6 " } });
  fireEvent.change(screen.getByLabelText("Word 24"), { target: { value: "word24" } });
  fireEvent.click(screen.getByLabelText("Keep This Device Unlocked"));
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Finish Set-Up" })));
  expect(onSetUp).toHaveBeenCalledWith(PHRASE, false);
  expect(onClose).toHaveBeenCalled();
});

test("a new phrase: the same steps, titled for it, without the device choice", async () => {
  const onSetUp = vi.fn(async () => true);
  wrap(
    <SetUpDialog
      locale="en"
      open
      replacing
      onClose={() => {}}
      onSetUp={onSetUp}
      createPhrase={() => PHRASE}
      pickWords={() => [0, 5, 23]}
    />,
  );
  expect(screen.getByRole("heading", { name: "New Recovery Phrase" })).toBeTruthy();
  fireEvent.click(screen.getByLabelText(UNDERSTAND));
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.queryByLabelText("Keep This Device Unlocked")).toBeNull();
  fireEvent.change(screen.getByLabelText("Word 1"), { target: { value: "word1" } });
  fireEvent.change(screen.getByLabelText("Word 6"), { target: { value: "word6" } });
  fireEvent.change(screen.getByLabelText("Word 24"), { target: { value: "word24" } });
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Use the New Phrase" })));
  expect(onSetUp).toHaveBeenCalledWith(PHRASE, true);
});

test("set-up stays open when it fails, goes back to the words, and starts over once closed", async () => {
  const onClose = vi.fn();
  const create = vi.fn(() => PHRASE);
  const dialog = (open: boolean) => (
    <SetUpDialog
      locale="en"
      open={open}
      onClose={onClose}
      onSetUp={async () => false}
      createPhrase={create}
      pickWords={() => [0, 1, 2]}
    />
  );
  const view = wrap(dialog(true));
  fireEvent.click(screen.getByLabelText(UNDERSTAND));
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  for (const number of [1, 2, 3]) {
    fireEvent.change(screen.getByLabelText(`Word ${number}`), { target: { value: `word${number}` } });
  }
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Finish Set-Up" })));
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Back" }));
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(onClose).toHaveBeenCalled();
  view.rerender(shell(dialog(false)));
  view.rerender(shell(dialog(true)));
  expect(create).toHaveBeenCalledTimes(2);
  expect((screen.getByRole("button", { name: "Next" }) as HTMLButtonElement).disabled).toBe(true);
});

test("set-up makes real recovery words and three different places by default", () => {
  wrap(<SetUpDialog locale="en" open onClose={() => {}} onSetUp={async () => true} />);
  const words = [...screen.getByRole("list", { name: "Recovery Phrase" }).querySelectorAll("li")].map(
    (item) => item.textContent,
  );
  expect(words).toHaveLength(24);
  fireEvent.click(screen.getByLabelText(UNDERSTAND));
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getAllByLabelText(/^Word \d+$/)).toHaveLength(3);
});

test("unlock refuses words that aren't a phrase, says when the phrase is wrong, and closes once open", async () => {
  const onUnlock = vi.fn<(phrase: string, keep: boolean) => Promise<"done" | "wrong" | "failed">>(async () => "wrong");
  const onClose = vi.fn();
  wrap(<UnlockDialog locale="en" open onClose={onClose} onUnlock={onUnlock} />);
  fireEvent.change(screen.getByLabelText("Recovery Phrase"), { target: { value: "not a phrase" } });
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Unlock" })));
  expect(screen.getByText("These aren't 24 valid recovery words.")).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Recovery Phrase"), { target: { value: `  ${VALID.toUpperCase()} ` } });
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Unlock" })));
  expect(onUnlock).toHaveBeenCalledWith(VALID, false);
  expect(screen.getByText("This phrase doesn't open these records.")).toBeTruthy();
  onUnlock.mockResolvedValueOnce("failed");
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Unlock" })));
  expect(onClose).not.toHaveBeenCalled();
  onUnlock.mockResolvedValueOnce("done");
  fireEvent.click(screen.getByLabelText("Keep This Device Unlocked"));
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Unlock" })));
  expect(onUnlock).toHaveBeenLastCalledWith(VALID, true);
  expect(onClose).toHaveBeenCalledOnce();
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(onClose).toHaveBeenCalledTimes(2);
});
