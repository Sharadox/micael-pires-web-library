import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { useToast } from "@sharadox/interface-web-library/toast";
import { InterfaceFrame } from "@sharadox/micael-pires-web-library/interface-frame";

afterEach(cleanup);

function Say() {
  const { notify } = useToast();
  return <button onClick={() => notify("Saved.", "success")}>Say</button>;
}

test("the interface pieces in Sharadox's look, and notifications in the reader's language", () => {
  const { container } = render(
    <InterfaceFrame locale="pt">
      <Say />
    </InterfaceFrame>,
  );
  expect((container.firstElementChild as HTMLElement).getAttribute("style")).toContain("--interface-");
  act(() => screen.getByRole("button", { name: "Say" }).click());
  expect(screen.getByText("Saved.")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Fechar" })).toBeTruthy();
});
