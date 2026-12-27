import { existsSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineLibraryTest } from "@sharadox/vitest-configuration-web-library/library-test";

const configuration = defineLibraryTest({
  root: new URL("./", import.meta.url),
  environment: "happy-dom",
  react: true,
});

// Until @sharadox/training-web-library and @sharadox/nutrition-web-library are on npm they are linked from their main
// folders, which have no build: their imports are read from their TypeScript source (`index.ts` or `index.tsx`, as
// their `sharadox-source` export condition says), with one React for all (the linked folders have their own). Remove
// this once package.json uses their releases.
const LINKED = /^@sharadox\/(training|nutrition)-web-library\/(.+)$/;
const linkedSource = {
  name: "linked-source",
  enforce: "pre" as const,
  resolveId(source: string) {
    const match = LINKED.exec(source);
    if (!match) return null;
    const folder = realpathSync(
      fileURLToPath(new URL(`node_modules/@sharadox/${match[1]}-web-library/`, import.meta.url)),
    );
    const path = match[2]!;
    const candidates = path.endsWith("/type")
      ? [`${folder}/source/${path}.ts`]
      : [`${folder}/source/${path}/index.ts`, `${folder}/source/${path}/index.tsx`];
    return candidates.find((candidate) => existsSync(candidate)) ?? null;
  },
};

export default {
  ...configuration,
  plugins: [linkedSource, ...(configuration.plugins ?? [])],
  resolve: { ...configuration.resolve, dedupe: ["react", "react-dom", "next"] },
};
