import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { FinanceStateCard } from "@sharadox/micael-pires-web-library/finance-state-card";

afterEach(cleanup);

test("locked, with the site's unlock action; empty, saying what the import does; unreadable", () => {
  const view = render(<FinanceStateCard locale="en" state="locked" unlock={<button type="button">Unlock</button>} />);
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Unlock" })).toBeTruthy();
  view.rerender(<FinanceStateCard locale="pt" state="empty" />);
  expect(screen.getByRole("heading", { name: "Ainda Nada Importado" })).toBeTruthy();
  expect(screen.getByText(/encripta-o só para si/)).toBeTruthy();
  view.rerender(<FinanceStateCard locale="en" state="error" />);
  expect(screen.getByRole("heading", { name: "Your Figures Can't Be Read" })).toBeTruthy();
});
