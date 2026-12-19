// Temporary until @ark-ui/solid publishes its Solid 2 branch. Compile just the subpaths Bloom uses,
// preserving JSX for the consuming app's Solid compiler. Never fetch anything in a consumer install.
import { createHash } from "node:crypto"
import { execFileSync } from "node:child_process"
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { revision, sha256 } from "./ark.json"

const output = "dist/ark"
const marker = ".ark/revision"
if (existsSync(marker) && readFileSync(marker, "utf8") === revision && existsSync(output)) process.exit(0)

const archive = process.env.ARK_ARCHIVE
  ? readFileSync(process.env.ARK_ARCHIVE)
  : Buffer.from(await (await fetch(`https://codeload.github.com/chakra-ui/ark/tar.gz/${revision}`)).arrayBuffer())
if (createHash("sha256").update(archive).digest("base64") !== sha256) throw Error("Ark archive checksum mismatch")

rmSync(".ark", { recursive: true, force: true })
mkdirSync(".ark")
execFileSync("tar", ["-xz", "--strip-components=3", "-C", ".ark", `ark-${revision}/packages/solid`], { input: archive })
const components = [
  "accordion",
  "angle-slider",
  "avatar",
  "carousel",
  "checkbox",
  "clipboard",
  "collapsible",
  "combobox",
  "drawer",
  "editable",
  "hover-card",
  "menu",
  "navigation-menu",
  "number-input",
  "pagination",
  "password-input",
  "pin-input",
  "popover",
  "presence",
  "progress",
  "radio-group",
  "rating-group",
  "select",
  "slider",
  "splitter",
  "steps",
  "swap",
  "switch",
  "tabs",
  "toggle",
  "toggle-group",
  "tooltip",
  "tree-view",
]
writeFileSync(
  ".ark/build.json",
  JSON.stringify({
    extends: "../tsconfig.json",
    compilerOptions: {
      rootDir: "src",
      outDir: "../dist/ark",
      types: [],
      declaration: true,
      noEmit: false,
      rewriteRelativeImportExtensions: true,
      exactOptionalPropertyTypes: false,
    },
    include: components.map((name) => `src/components/${name}/index.tsx`),
  }),
)
execFileSync("node", ["node_modules/typescript/bin/tsc", "-p", ".ark/build.json"], { stdio: "inherit" })
copyFileSync(".ark/LICENSE", `${output}/LICENSE`)
writeFileSync(marker, revision)
