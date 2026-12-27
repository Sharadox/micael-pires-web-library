import { cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { ProfilePanel } from "@sharadox/micael-pires-web-library/profile-panel";
import { PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

function Saved() {
  const { profile } = useHealthData();
  return <output>{JSON.stringify(profile ?? null)}</output>;
}
const saved = () => JSON.parse(document.querySelector("output")!.textContent!);
const type = (label: string, value: string) => {
  const field = screen.getByRole(/Data|Date/.test(label) ? "textbox" : "spinbutton", { name: label });
  fireEvent.change(field, { target: { value } });
  fireEvent.blur(field);
};
const choose = (label: string, option: string) => {
  fireEvent.click(screen.getByRole("combobox", { name: label }));
  fireEvent.click(screen.getByRole("option", { name: option }));
};

test("the first time: the empty form at once, its errors on their fields, then the profile kept", async () => {
  await renderWithRecords(
    <>
      <ProfilePanel locale="pt" />
      <Saved />
    </>,
    { locale: "pt" },
  );
  expect(screen.getAllByText("Encriptado de Ponta a Ponta").length).toBeGreaterThan(0);
  fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
  await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("Obrigatório."));
  type("Data de Nascimento", "10/03/1990");
  choose("Sexo", "Masculino");
  type("Altura", "178");
  type("Peso", "72");
  type("Fator de Atividade", "1,3");
  type("Energia do Treino", "300");
  type("Data de Início do Programa", "28/12/2026");
  fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
  await waitFor(() => expect(saved()).toEqual(PROFILE));
  expect(screen.getByText("Perfil guardado.")).toBeTruthy();
});

test("saved: read-only with Edit; Save shows the change at once; a wrong value or a failed save goes back", async () => {
  let fail = false;
  await renderWithRecords(
    <>
      <ProfilePanel locale="en" />
      <Saved />
    </>,
    { profile: { ...PROFILE, nutrition: { ...PROFILE.nutrition, goal: "gain-slowly" } }, failSaving: () => fail },
  );
  expect(screen.getByText("72 kg")).toBeTruthy();
  expect(screen.getByText("Gain Slowly")).toBeTruthy();
  expect(screen.getByText("Male")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Edit" }));
  type("Weight", "73.5");
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(screen.getByText("73.5 kg")).toBeTruthy();
  await waitFor(() => expect(saved().nutrition.weightKilograms).toBe(73.5));
  expect(screen.getAllByText("Profile saved.")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Edit" }));
  type("Height", "");
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  await waitFor(() =>
    expect(
      within(screen.getByRole("spinbutton", { name: "Height" }).closest("div")!.parentElement!).getByText("Required."),
    ).toBeTruthy(),
  );
  type("Height", "180");
  fail = true;
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  await waitFor(() => expect(screen.getAllByText("That didn't work. Please try again.").length).toBeGreaterThan(0));
  expect(saved().nutrition.heightCentimeters).toBe(178);
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.getByText("178 cm")).toBeTruthy();
});

test("locked: the way to unlock", async () => {
  await renderWithRecords(<ProfilePanel locale="en" />, { state: "locked" });
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
});
