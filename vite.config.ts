import solidPlugin from "@solidjs/vite-plugin"
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import tailwindcss from "@tailwindcss/vite"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vitest/config"
import pkg from "./package.json" with { type: "json" }
// Prebundle Zag up front: Ark's component modules import the machines directly.
const scriptDependencies = Object.keys(pkg.dependencies).filter((name) => !name.startsWith("@fontsource"))

// Positioning, focus trapping and outside clicks need real layout and input, which jsdom lacks. Vitest names the
// instances in place, so each project gets its own object.
const browser = () => ({
  enabled: true,
  headless: true,
  provider: playwright(),
  instances: [{ browser: "chromium" as const }],
  screenshotFailures: false,
})

export default defineConfig({
  plugins: [solidPlugin(), tailwindcss()],
  // Vite reloads the page when it finds a dependency to prebundle mid-run, which can fail the test that was running.
  // The cache is always cold in the Nix check, so every dependency is prebundled up front.
  optimizeDeps: {
    include: [...scriptDependencies, "@zag-js/dom-query/dismissable", "@zag-js/utils/i18n", "tailwind-variants/lite"],
  },
  resolve: {
    conditions: ["development", "browser"],
  },
  test: {
    globals: true,
    // Everything so far is tested through its stories, so the components and bundle projects have no files yet
    passWithNoTests: true,
    projects: [
      {
        extends: true,
        test: {
          name: "components",
          include: ["tests/**/*.test.tsx"],
          setupFiles: "./vitest.setup.ts",
          browser: browser(),
        },
      },
      {
        // Every story is a test: it renders, and its `play` function runs
        extends: true,
        plugins: [storybookTest({ configDir: ".storybook" })],
        test: {
          name: "stories",
          // Simultaneous cold imports of all story files can exhaust Chromium in the sandbox.
          maxWorkers: 2,
          browser: browser(),
        },
      },
      {
        extends: true,
        test: {
          name: "bundle",
          include: ["tests/**/*.test.ts"],
          environment: "node",
        },
      },
    ],
  },
})
