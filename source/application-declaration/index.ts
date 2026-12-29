import type { AccountAction } from "@sharadox/account-web-library/account-application/type";
import type { SubApplicationSetUp } from "@sharadox/account-web-library/sub-application-set-up/type";
import { FOLDER_ACTIONS } from "@sharadox/encrypted-folder-web-library/folder-route-way";
import { ACCOUNT_APPLICATION } from "@sharadox/sharadox-web-library/content/account";

/** Every way, asking for nothing beyond signing in. */
const EVERY_WAY = {
  create: { requiresAuthentication: false },
  read: { requiresAuthentication: false },
  write: { requiresAuthentication: false },
  delete: { requiresAuthentication: false },
} as const;

/** Every way of an Action, by name. */
const ALL = ["create", "read", "write", "delete"] as const;

/** Its Actions: the two areas, the account's end-to-end keys (create, read), and the folder API's Actions. */
const ACTIONS: readonly AccountAction[] = [
  { identifier: "finance", ways: EVERY_WAY },
  { identifier: "health", ways: EVERY_WAY },
  {
    identifier: "account-key",
    ways: { create: { requiresAuthentication: false }, read: { requiresAuthentication: false } },
  },
  ...FOLDER_ACTIONS.map((identifier) => ({ identifier, ways: EVERY_WAY })),
];

/**
 * The Micael Pires Application (application.micaelpires.com) in the Sharadox account system: a sub-Application of the
 * Sharadox Account's (`ACCOUNT_APPLICATION`), modeled on Sharadox Calendar. Actions `finance` and `health` in every
 * way, `account-key` (create, read) and the folder Actions (encrypted-folder-web-library's `FOLDER_ACTIONS`), all in
 * its Index Role `micael-pires-application-index` (the Ban Role `micael-pires-application-ban` comes by itself);
 * closed (only the owner and the accounts holding `micael-pires-application-entry` get in); banned, an account keeps
 * every `read`. Its return addresses are the sign-in callbacks of production, development and every feature branch
 * (the branch pattern, honored only off production). Plain data: the account site's seed and the application's
 * deploy step both pass it to account-web-library's `setUpSubApplication`, so the two declarations match exactly.
 * Communications, if ever added, go in this declaration only, so the seed and the deploy step agree.
 *
 * @example
 * await setUpSubApplication(server, MICAEL_PIRES_APPLICATION);
 */
export const MICAEL_PIRES_APPLICATION: SubApplicationSetUp = {
  identifier: "micael-pires-application-web-application",
  parentIdentifier: ACCOUNT_APPLICATION.identifier,
  rolePrefix: "micael-pires-application",
  actions: ACTIONS,
  roles: [
    {
      identifier: "micael-pires-application-index",
      actions: Object.fromEntries(
        ACTIONS.map(({ identifier, ways }) => [identifier, ALL.filter((way) => way in ways)]),
      ),
    },
  ],
  languages: ["pt"],
  closed: true,
  banExceptions: ACTIONS.map(({ identifier }) => ({ action: identifier, way: "read" as const })),
  returnAddresses: [
    "https://application.micaelpires.com/api/sign-in/complete",
    "https://development.application.micaelpires.com/api/sign-in/complete",
    "https://*.development.application.micaelpires.com/api/sign-in/complete",
  ],
};
