import { expect, test } from "vitest";
import { FOLDER_ACTIONS } from "@sharadox/encrypted-folder-web-library/folder-route-way";
import { ACCOUNT_APPLICATION } from "@sharadox/sharadox-web-library/content/account";
import { isApplicationAddress } from "@sharadox/account-web-library/application-address";
import {
  isReturnAddressPattern,
  matchesReturnAddressPattern,
} from "@sharadox/account-web-library/return-address-pattern";
import { MICAEL_PIRES_APPLICATION } from "@sharadox/micael-pires-web-library/application-declaration";

const ALL = ["create", "read", "write", "delete"];

test("the Micael Pires Application: a closed sub-Application of the Sharadox Account", () => {
  expect(MICAEL_PIRES_APPLICATION.identifier).toBe("micael-pires-application-web-application");
  expect(MICAEL_PIRES_APPLICATION.parentIdentifier).toBe(ACCOUNT_APPLICATION.identifier);
  expect(MICAEL_PIRES_APPLICATION.rolePrefix).toBe("micael-pires-application");
  expect(MICAEL_PIRES_APPLICATION.closed).toBe(true);
  expect(MICAEL_PIRES_APPLICATION.languages).toEqual(["pt"]);
});

test("its Actions: finance and health in every way, account-key (create, read) and the folder Actions, all in its Index Role", () => {
  const ways = Object.fromEntries(
    MICAEL_PIRES_APPLICATION.actions.map(({ identifier, ways }) => [identifier, Object.keys(ways)]),
  );
  expect(ways).toEqual({
    finance: ALL,
    health: ALL,
    "account-key": ["create", "read"],
    ...Object.fromEntries(FOLDER_ACTIONS.map((identifier) => [identifier, ALL])),
  });
  for (const action of MICAEL_PIRES_APPLICATION.actions)
    for (const way of Object.values(action.ways)) expect(way.requiresAuthentication).toBe(false);
  expect(MICAEL_PIRES_APPLICATION.roles).toEqual([{ identifier: "micael-pires-application-index", actions: ways }]);
});

test("banned, an account keeps every read and loses every other way", () => {
  expect(MICAEL_PIRES_APPLICATION.banExceptions).toEqual(
    MICAEL_PIRES_APPLICATION.actions.map(({ identifier }) => ({ action: identifier, way: "read" })),
  );
});

test("its return addresses: production's, development's and every feature branch's callback", () => {
  const addresses = MICAEL_PIRES_APPLICATION.returnAddresses ?? [];
  expect(addresses).toEqual([
    "https://application.micaelpires.com/api/sign-in/complete",
    "https://development.application.micaelpires.com/api/sign-in/complete",
    "https://*.development.application.micaelpires.com/api/sign-in/complete",
  ]);
  for (const address of addresses) expect(isApplicationAddress(address), address).toBe(true);
  expect(isReturnAddressPattern(addresses[2]!)).toBe(true);
  expect(
    matchesReturnAddressPattern(
      addresses[2]!,
      "https://finance-area.development.application.micaelpires.com/api/sign-in/complete",
    ),
  ).toBe(true);
});
