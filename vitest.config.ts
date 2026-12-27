import { defineLibraryTest } from "@sharadox/vitest-configuration-web-library/library-test";

const configuration = defineLibraryTest({
  root: new URL("./", import.meta.url),
  environment: "happy-dom",
  react: true,
});

// Until @sharadox/nutrition-web-library is on npm it is linked from its worktree, which has no build: read its
// TypeScript source through its `sharadox-source` export condition. Remove this once package.json uses the release.
const conditions = ["sharadox-source", "module", "browser", "development|production"];

export default {
  ...configuration,
  resolve: { ...configuration.resolve, conditions },
  ssr: { resolve: { conditions } },
};
