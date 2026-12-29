import { expect, test, vi } from "vitest";
import { createFolderClient } from "@sharadox/end-to-end-encryption-web-library/folder-client";
import { createTestFolderServer } from "@sharadox/end-to-end-encryption-web-library/test-folder-server";
import { folderFinanceSource } from "@sharadox/micael-pires-web-library/finance-folder-source";
import { FinanceSummaryError } from "@sharadox/micael-pires-web-library/finance-summary-error";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

const ADDRESS = "https://application.example";

const setUp = async () => {
  const server = createTestFolderServer();
  const owner = await server.addAccount("owner");
  const agent = await server.addAccess("agent", "owner");
  const client = (user: typeof owner) =>
    createFolderClient({ address: ADDRESS, token: user.token, fetch: server.fetch, identity: user.identity });
  const source = folderFinanceSource({
    address: ADDRESS,
    identity: owner.identity,
    fetch: server.fetch,
    token: owner.token,
  });
  return { server, owner, agent, client, source };
};

test("locked without the account's keys", async () => {
  expect(await folderFinanceSource({ address: ADDRESS, identity: null }).load()).toEqual({ state: "locked" });
});

test("empty without a Finance folder, or with one holding nothing yet", async () => {
  const { agent, client, source } = await setUp();
  await client(agent).folderCreate({ metadata: { name: "Calendar" } });
  expect(await source.load()).toEqual({ state: "empty" });
  await client(agent).folderCreate({ metadata: { name: "Finance" } });
  expect(await source.load()).toEqual({ state: "empty" });
  expect(source.sample).toBeUndefined();
});

test("reads the item the agent wrote, checked against the contract", async () => {
  const { agent, client, source } = await setUp();
  const folderId = await client(agent).folderCreate({ metadata: { name: "Finance" } });
  const itemId = await client(agent).itemCreate({ folderId, content: SAMPLE_FINANCE_SUMMARY });
  expect(await source.load()).toEqual({ state: "ready", summary: SAMPLE_FINANCE_SUMMARY });
  await client(agent).itemWrite({ itemId, content: { ...SAMPLE_FINANCE_SUMMARY, version: 1 } });
  await expect(source.load()).rejects.toBeInstanceOf(FinanceSummaryError);
  await client(agent).itemDelete({ itemId });
  expect(await source.load()).toEqual({ state: "empty" });
});

test("an item failing its check is never read", async () => {
  const { server, agent, client, source } = await setUp();
  const folderId = await client(agent).folderCreate({ metadata: { name: "Finance" } });
  const one = await client(agent).itemCreate({ folderId, content: SAMPLE_FINANCE_SUMMARY });
  const two = await client(agent).itemCreate({ folderId, content: { other: true } });
  server.swapItemVersions(one, two);
  await expect(source.load()).rejects.toThrow("The Finance item can't be verified");
});

test("in the browser: the platform's fetch and the cookie (here none, so the server refuses)", async () => {
  const { server, owner } = await setUp();
  vi.stubGlobal("fetch", server.fetch);
  await expect(folderFinanceSource({ address: ADDRESS, identity: owner.identity }).load()).rejects.toThrow();
  vi.unstubAllGlobals();
});
