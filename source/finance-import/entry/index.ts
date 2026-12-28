#!/usr/bin/env node
// The micael-pires-finance-import command: `micael-pires-finance-import < summary.json` (see runFinanceImport).
import { text } from "node:stream/consumers";
import { runFinanceImport } from "@sharadox/micael-pires-web-library/finance-import";

process.exitCode = await runFinanceImport({
  input: await text(process.stdin),
  environment: process.env,
  output: (line) => console.log(line),
  error: (line) => console.error(line),
});
