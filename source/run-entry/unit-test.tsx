import { cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { RunEntry } from "@sharadox/micael-pires-web-library/run-entry";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("distance and time give the pace; Add Run keeps it, listed with Delete", async () => {
  await renderWithRecords(<RunEntry locale="en" date="2026-12-29" />);
  const add = screen.getByRole("button", { name: "Add Run" }) as HTMLButtonElement;
  expect(add.disabled).toBe(true);
  fireEvent.change(screen.getByLabelText("Distance"), { target: { value: "3" } });
  fireEvent.change(screen.getByLabelText("Minutes"), { target: { value: "20" } });
  fireEvent.change(screen.getByLabelText("Seconds"), { target: { value: "0" } });
  expect(screen.getByText("Pace: 6:40 per km")).toBeTruthy();
  fireEvent.click(add);
  const list = await screen.findByRole("list", { name: "Runs Today" });
  expect(within(list).getByText("3 km · 20:00 · 6:40 per km")).toBeTruthy();
  await waitFor(() => expect(screen.getByText("Run added.")).toBeTruthy());
  expect((screen.getByLabelText("Distance") as HTMLInputElement).value).toBe("");
  fireEvent.click(within(list).getByRole("button", { name: "Delete Run" }));
  await waitFor(() => expect(screen.queryByRole("list", { name: "Runs Today" })).toBeNull());
});

test("a run that can't be saved keeps what was typed", async () => {
  await renderWithRecords(<RunEntry locale="pt" date="2026-12-29" />, { locale: "pt", failSaving: () => true });
  fireEvent.change(screen.getByLabelText("Distância"), { target: { value: "5" } });
  fireEvent.change(screen.getByLabelText("Minutos"), { target: { value: "30" } });
  fireEvent.click(screen.getByRole("button", { name: "Adicionar Corrida" }));
  await waitFor(() => expect(screen.getByText(/Não foi possível guardar/)).toBeTruthy());
  expect((screen.getByLabelText("Distância") as HTMLInputElement).value).toBe("5");
});
