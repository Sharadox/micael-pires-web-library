import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => {} }), usePathname: () => "/en" }));
const { Frame } = await import("@sharadox/micael-pires-web-library/frame");

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("Sharadox's bar and footer with the owner's logo, both style switches and the credit line", () => {
  const { container } = render(
    <Frame locale="en" path="/training">
      <p>Page</p>
    </Frame>,
  );
  const bar = screen.getByRole("banner");
  expect(within(bar).getByRole("link", { name: "Micael Pires" }).getAttribute("href")).toBe("/en");
  expect(within(bar).getByRole("radiogroup", { name: "Corners" })).toBeTruthy();
  expect(within(bar).queryByRole("link", { name: /Start a Project/ })).toBeNull();
  expect(container.querySelector("main")!.textContent).toBe("Page");
  const footer = container.querySelector("footer")!;
  expect(footer.textContent).toMatch(/© 2026(–\d{4})? Micael Pires · All rights reserved\./);
  expect(footer.querySelector('a[href="https://sharadox.com"]')!.closest("p")!.textContent).toContain("Website by");
  expect(within(footer).getByRole("link", { name: "contact@micaelpires.com" })).toBeTruthy();
});

test("the logo leads to the given home, and the bar carries the given action", () => {
  render(
    <Frame locale="pt" home="https://micaelpires.com/pt" action={<a href="/x">Ação</a>}>
      <p>Página</p>
    </Frame>,
  );
  const bar = screen.getByRole("banner");
  expect(within(bar).getAllByRole("link", { name: "Micael Pires" })[0]!.getAttribute("href")).toBe(
    "https://micaelpires.com/pt",
  );
  expect(within(bar).getAllByRole("link", { name: "Ação" }).length).toBeGreaterThan(0);
});

test("the site's own browser storage reaches the cookie panel", async () => {
  render(
    <Frame
      locale="en"
      storage={[
        {
          name: "__Secure-development-access",
          place: "cookie",
          text: { en: "Keeps you signed in.", pt: "Mantém a sessão iniciada." },
        },
      ]}
    >
      <p>Page</p>
    </Frame>,
  );
  // A first visit opens the panel; its Details list the site's own storage under Required.
  await act(async () => (await screen.findByRole("button", { name: "Details" }, { timeout: 3000 })).click());
  expect(screen.getByText(/__Secure-development-access/).textContent).toContain("Keeps you signed in.");
});
