import { expect, test } from "vitest";
import { FINANCE_FOLDER_METADATA, isFinanceFolder } from "@sharadox/micael-pires-web-library/finance-folder";

test("the Finance folder is known by its name", () => {
  expect(FINANCE_FOLDER_METADATA).toEqual({ name: "Finance" });
  expect(isFinanceFolder({ metadata: { name: "Finance" } })).toBe(true);
  for (const metadata of [{ name: "Personal" }, null, "Finance", undefined])
    expect(isFinanceFolder({ metadata })).toBe(false);
});
