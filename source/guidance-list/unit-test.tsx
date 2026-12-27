import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { GuidanceList } from "@sharadox/micael-pires-web-library/guidance-list";
import { PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";

afterEach(cleanup);

test("each text as a card, its first paragraph under the title, the rest and its sources after", () => {
  const guidance = [
    {
      identifier: "long",
      title: { en: "Long", pt: "Longo" },
      paragraphs: [
        { en: "One.", pt: "Um." },
        { en: "Two.", pt: "Dois." },
      ],
      sources: ["source-a", "missing", "source-b"],
    },
    ...PLAN.nutritionGuidance,
    { identifier: "empty", title: { en: "Empty", pt: "Vazio" }, paragraphs: [] },
  ];
  render(
    <GuidanceList locale="en" guidance={guidance} sources={[...PLAN.trainingSources, ...PLAN.nutritionSources]} />,
  );
  expect(screen.getByRole("heading", { name: "Long" })).toBeTruthy();
  expect(screen.getByText("One.")).toBeTruthy();
  expect(screen.getByText("Two.")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Someone A 2020" }).getAttribute("href")).toBe("#source-source-a");
  expect(screen.getByText("Vitamin C helps.")).toBeTruthy();
  render(<GuidanceList locale="pt" guidance={PLAN.trainingGuidance} />);
  expect(screen.getByText("Stop at 4. (pt)")).toBeTruthy();
});
