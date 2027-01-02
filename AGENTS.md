# micael-pires-web-library: agent guide

Read the workspace guide first, [`../sharadox-tool/AGENTS.md`](https://github.com/Sharadox/sharadox-tool/blob/index/AGENTS.md): its rules are never broken, and its topic files in `../sharadox-tool/agent/topic/` (`library.md` and `engineering-standard.md` here) hold the details. This file holds only what is particular to this repository.

## What it is for

Micael Pires's sites and applications: the shared frame and logo, and application.micaelpires.com, the owner's private
training, nutrition and finance application: its content (74 zero-equipment exercises, a push/pull/legs-twice week with
running, mobility and agility in phases; 41 foods and 22 vegan Easy and Special recipes in a six-meal day), and its
interface: six areas (Today, Training, Nutrition, Progress, Finance, Data) whose checklists and statistics come from the
owner's records, end-to-end encrypted on the device with a 24-word recovery phrase (never readable by Sharadox, never
sent anywhere). Finance shows the owner's investments (holdings, history, Portuguese taxes, open questions) from one
end-to-end encrypted item of the account's Finance folder, written by the `micael-pires-finance-import` command (which
refuses, by JSON path only, anything that looks like a wallet address, an extended key or an account number: never put
a real one in a test or a fixture), with crypto prices fetched by the browser from CoinGecko's free endpoint, padded
with fifty large coins; development shows made-up figures labeled Sample Data. The plan renders on the server; the records stream in on the client. The owner's personal numbers are
never written in this repository (it is public): they live only in the encrypted profile.

## Commands

`pnpm install`, then `pnpm verify` runs every quick check (format, lint, type check, unit tests, build); `ship` runs it before pushing. Also:

- **Test:** `pnpm test:unit` (Vitest, 100% coverage), `pnpm test:benchmark`.
- **Build:** `pnpm build`.
- **Documentation:** `pnpm documentation:build` (`documentation-generate`: `documentation.json`, `llms.txt` and the README from the JSDoc and `source/guide/index.md`; never edit those three by hand, `pnpm lint` fails while they are stale).

## Specialist

An agent opened here is this repository's specialist (the workspace guide's "Agents and worktrees"): it changes only this repository, ships with `ship`, `check` and `merge`, and reports back to the orchestrator.

## License

Sharadox Open Source License (Licença de Código Aberto Sharadox), version 0.3.0 (`LICENSE.md`; see `license.md`).
