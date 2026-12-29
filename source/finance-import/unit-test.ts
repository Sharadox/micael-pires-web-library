// @vitest-environment node
import { expect, test, vi } from "vitest";
import { encodeBase64Url } from "@sharadox/end-to-end-encryption-web-library/base-64-url";
import { createFolderClient } from "@sharadox/end-to-end-encryption-web-library/folder-client";
import { createTestFolderServer } from "@sharadox/end-to-end-encryption-web-library/test-folder-server";
import type { TestFolderUser } from "@sharadox/end-to-end-encryption-web-library/test-folder-server/type";
// The real key reader, watched: the import must always hand it the key from its environment.
const keyReader = vi.hoisted(() => ({ calls: [] as unknown[][] }));
vi.mock("@sharadox/end-to-end-encryption-web-library/agent-key-file", async (original) => {
  const real = await original<typeof import("@sharadox/end-to-end-encryption-web-library/agent-key-file")>();
  return {
    ...real,
    readAgentKeys: (...parameters: Parameters<typeof real.readAgentKeys>) => {
      keyReader.calls.push(parameters);
      return real.readAgentKeys(...parameters);
    },
  };
});
const { runFinanceImport } = await import("@sharadox/micael-pires-web-library/finance-import");
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

const ADDRESS = "https://application.example";

const keyText = ({ identity }: TestFolderUser) =>
  JSON.stringify({
    kind: identity.kind,
    identifier: identity.identifier,
    encryption: {
      publicKey: encodeBase64Url(identity.keypairs.encryption.publicKey),
      privateKey: encodeBase64Url(identity.keypairs.encryption.privateKey),
    },
    signing: {
      publicKey: encodeBase64Url(identity.keypairs.signing.publicKey),
      privateKey: encodeBase64Url(identity.keypairs.signing.privateKey),
    },
  });

const setUp = async () => {
  const server = createTestFolderServer();
  const owner = await server.addAccount("owner");
  const agent = await server.addAccess("agent", "owner");
  const environment = {
    MICAEL_PIRES_APPLICATION_ADDRESS: ADDRESS,
    MICAEL_PIRES_FINANCE_IMPORT_TOKEN: agent.token,
    END_TO_END_ENCRYPTION_PRIVATE_KEY: keyText(agent),
  };
  const lines: string[] = [];
  const errors: string[] = [];
  const run = (input: string, given: Record<string, string | undefined> = environment) =>
    runFinanceImport({
      input,
      environment: given,
      fetch: server.fetch,
      output: (line) => lines.push(line),
      error: (line) => errors.push(line),
    });
  const ownerClient = createFolderClient({
    address: ADDRESS,
    token: owner.token,
    fetch: server.fetch,
    identity: owner.identity,
  });
  return { server, owner, agent, environment, lines, errors, run, ownerClient };
};

test("the first run makes the Finance folder, wrapped to the owner, with the summary as its one item", async () => {
  const { server, lines, errors, run, ownerClient } = await setUp();
  expect(await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY))).toBe(0);
  expect(errors).toEqual([]);
  expect(JSON.parse(lines[0]!)).toEqual({
    folder: "created",
    holdings: 8,
    platforms: 6,
    transactions: 79,
    taxYears: 6,
    openQuestions: 3,
  });
  const [folder] = await ownerClient.folderList();
  expect(folder).toMatchObject({ metadata: { name: "Finance" }, invitation: false });
  const { items } = await ownerClient.itemList({ folderId: folder!.id });
  expect(items).toHaveLength(1);
  expect(items[0]).toMatchObject({ verified: true, content: SAMPLE_FINANCE_SUMMARY });
  expect(JSON.stringify(server.stored())).not.toContain("USDT Flow");
});

test("later runs replace the item, never add one", async () => {
  const { lines, run, ownerClient } = await setUp();
  await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY));
  const changed = {
    ...SAMPLE_FINANCE_SUMMARY,
    recordUntil: "2026-12-27",
    openQuestions: SAMPLE_FINANCE_SUMMARY.openQuestions.filter((question) => question.identifier === "sol-origin"),
  };
  expect(await run(JSON.stringify(changed))).toBe(0);
  expect(JSON.parse(lines[1]!)).toMatchObject({ folder: "updated", openQuestions: 1 });
  const [folder] = await ownerClient.folderList();
  const { items } = await ownerClient.itemList({ folderId: folder!.id });
  expect(items).toHaveLength(1);
  expect(items[0]!.content).toEqual(changed);
});

test("a Finance folder emptied by hand gets its item again", async () => {
  const { lines, run, ownerClient } = await setUp();
  await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY));
  const [folder] = await ownerClient.folderList();
  const { items } = await ownerClient.itemList({ folderId: folder!.id });
  await ownerClient.itemDelete({ itemId: items[0]!.id });
  expect(await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY))).toBe(0);
  expect(JSON.parse(lines[1]!)).toMatchObject({ folder: "updated" });
  const after = await ownerClient.itemList({ folderId: folder!.id });
  expect(after.items.filter((item) => !item.deleted)).toHaveLength(1);
});

test("refuses an address, naming only its JSON path, and writes nothing", async () => {
  const { server, lines, errors, run } = await setUp();
  const address = `0x${"ab".repeat(20)}`;
  const summary = structuredClone(SAMPLE_FINANCE_SUMMARY) as unknown as { openQuestions: { asset: string }[] };
  summary.openQuestions[1]!.asset = `Its address is ${address}.`;
  expect(await run(JSON.stringify(summary))).toBe(1);
  expect(errors).toEqual([
    "refused: $.openQuestions[1].asset: looks like an address, a key, an account number or a transaction id",
  ]);
  expect(errors.join(" ")).not.toContain(address);
  expect(lines).toEqual([]);
  expect(JSON.stringify(server.stored())).not.toContain("Finance");
});

test("refuses input that isn't JSON, and a missing setting, naming only the variable", async () => {
  const { environment, errors, run } = await setUp();
  expect(await run("{ not json")).toBe(1);
  for (const name of Object.keys(environment)) {
    expect(await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY), { ...environment, [name]: undefined })).toBe(1);
  }
  expect(errors).toEqual([
    "refused: the input is not JSON",
    "set MICAEL_PIRES_APPLICATION_ADDRESS (through sharadox with-credentials)",
    "set MICAEL_PIRES_FINANCE_IMPORT_TOKEN (through sharadox with-credentials)",
    "set END_TO_END_ENCRYPTION_PRIVATE_KEY (through sharadox with-credentials)",
  ]);
});

test("refuses an account's keys, and reports what the application refused", async () => {
  const { owner, environment, errors, run } = await setUp();
  expect(
    await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY), {
      ...environment,
      END_TO_END_ENCRYPTION_PRIVATE_KEY: keyText(owner),
    }),
  ).toBe(1);
  expect(
    await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY), { ...environment, MICAEL_PIRES_FINANCE_IMPORT_TOKEN: "wrong" }),
  ).toBe(1);
  expect(
    await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY), { ...environment, END_TO_END_ENCRYPTION_PRIVATE_KEY: "{}" }),
  ).toBe(1);
  expect(errors[0]).toBe("the keys are not an artificial-intelligence Access's");
  expect(errors[1]).toMatch(/^the application refused: 401/);
  expect(errors[2]).toMatch(/^failed: /);
});

test("uses the platform's fetch when given none", async () => {
  const { server, environment, lines } = await setUp();
  vi.stubGlobal("fetch", server.fetch);
  const code = await runFinanceImport({
    input: JSON.stringify(SAMPLE_FINANCE_SUMMARY),
    environment,
    output: (line) => lines.push(line),
    error: () => {},
  });
  vi.unstubAllGlobals();
  expect(code).toBe(0);
  expect(lines).toHaveLength(1);
});

test("the agent's keys always come from END_TO_END_ENCRYPTION_PRIVATE_KEY as given, never a key file", async () => {
  const { environment, run } = await setUp();
  keyReader.calls.length = 0;
  expect(await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY))).toBe(0);
  expect(keyReader.calls).toEqual([
    [
      "finance-import",
      { environment: { END_TO_END_ENCRYPTION_PRIVATE_KEY: environment.END_TO_END_ENCRYPTION_PRIVATE_KEY } },
    ],
  ]);
  // Without it, nothing reads keys at all (no file fallback).
  keyReader.calls.length = 0;
  expect(
    await run(JSON.stringify(SAMPLE_FINANCE_SUMMARY), { ...environment, END_TO_END_ENCRYPTION_PRIVATE_KEY: "" }),
  ).toBe(1);
  expect(keyReader.calls).toEqual([]);
});
