# Dependency Fix & Environment Report

**Project:** `hariharan-portfolio` (`vite_react_shadcn_ts`)  
**Date:** 2026-11-27  
**Environment:** Windows 11, PowerShell, Node.js `v24.18.0`, npm `11.16.0`

---

## 1. Original Issues Identified

1. **Issue A — HugeIcons Extraction Warnings (`TAR_ENTRY_ERROR ENOENT`)**
   - `npm install` emitted `TAR_ENTRY_ERROR ENOENT` for `node_modules/@hugeicons/core-free-icons/dist/cjs/FileManagementIcon.js` and `lstat node_modules/@hugeicons/core-free-icons/dist`.
2. **Issue B — Dependency Security Vulnerabilities (`22 vulnerabilities`: `5 moderate`, `17 high`)**
   - `npm audit` reported 22 vulnerabilities across direct (`vite`, `postcss`, `react-router-dom`, `@tailwindcss/typography`, `zod`) and transitive dependencies (`@humanfs/node`, `@remix-run/router`, `ajv`, `brace-expansion`, `browserslist`, `flatted`, `glob`, `js-yaml`, `lodash`, `minimatch`, `nanoid`, `picomatch`, `postcss-selector-parser`, `react-router`, `rollup`, `source-map-js`, `yaml`).
3. **Issue C — Unreviewed Install Scripts (`npm warn allow-scripts`)**
   - npm `11.16.0` flagged `@swc/core@1.13.2` (`postinstall: node postinstall.js`) and `esbuild@0.25.11` (`postinstall: node install.js`) as not yet covered by `allowScripts` in `package.json`.
4. **Issue D — Outdated Browserslist Database**
   - `vite build` warned: `Browserslist: browsers data (caniuse-lite) is 17 months old.` (`caniuse-lite@1.0.30001727`).
5. **Issue E — npm Major Version Notification**
   - npm printed: `New major version of npm available! 11.16.0 -> 12.2.3`.

---

## 2. Root Cause of Each Issue

- **Issue A (HugeIcons `TAR_ENTRY_ERROR ENOENT`):**
  - `@hugeicons/core-free-icons@4.3.5` is a massive package containing **24,293 files** (~80.4 MB unpacked: 6,073 files in `dist/cjs`, 12,145 files in `dist/esm`, 6,072 files in `dist/types`). Zero filename case collisions were found inside `dist/cjs`, `dist/esm`, or `dist/types`, and `package.json` exports (`./FileManagementIcon`, etc.) match valid files.
  - On Windows 11 NTFS, extracting >24k files over an existing `node_modules` directory or with stale npm cache metadata (`npm cache verify` garbage-collected 2,073 stale cache entries / ~2.8 GB) can trigger transient `tar` extraction `ENOENT` races on `dist/`. Additionally, an active Vite dev server holding file locks on native binaries (`esbuild.exe`, `rollup.win32-x64-msvc.node`, `swc.win32-x64-msvc.node`) prevented clean `node_modules` replacement until stopped.
  - Note: Neither `@hugeicons/core-free-icons` nor `@hugeicons/react` is currently imported in `src/`, but both were preserved in `package.json` per project protection rules.
- **Issue B (22 Security Vulnerabilities):**
  - `package-lock.json` pinned older patch/minor versions of `vite` (`7.1.10`), `react-router-dom` (`6.30.1`), `postcss` (`8.5.6`), `typescript-eslint` (`8.38.0`), `sucrase` (`3.35.0`), and transitive packages (`rollup`, `esbuild`, `browserslist`, `lodash`, `js-yaml`, `minimatch`, `brace-expansion`, `glob`, `picomatch`, `flatted`, `ajv`, `@humanfs/node`, `nanoid`, `source-map-js`, `yaml`).
- **Issue C (`npm warn allow-scripts`):**
  - npm 11 introduced the advisory `allowScripts` policy in `package.json` (`allow-scripts-pin = true` by default). Until explicitly approved via `npm approve-scripts`, npm warns about packages with lifecycle scripts.
  - `@swc/core` (`postinstall.js`) and `esbuild` (`install.js`) are legitimate, essential build-tool dependencies of `@vitejs/plugin-react-swc` and `vite` respectively, verifying/configuring their platform-specific native binaries (`@swc/core-win32-x64-msvc` and `@esbuild/win32-x64`).
- **Issue D (Outdated `caniuse-lite`):**
  - `package-lock.json` locked `caniuse-lite` at `1.0.30001727` and `browserslist` at `4.25.1`.
  - Note: Running `npx update-browserslist-db@latest` directly fails in this workspace with `Cannot find bun binary in PATH` because `bun.lockb` is present in the project root alongside `package-lock.json`, causing `update-browserslist-db` to detect `bun` first. Updating via npm (`npm audit fix`) updated `caniuse-lite` and `browserslist` directly in `package-lock.json`.
- **Issue E (npm `11.16.0 -> 12.2.3`):**
  - Informational CLI update banner only. Node.js `v24.18.0` and npm `11.16.0` are fully compatible with Vite `7.x`, React `18.3.1`, and TypeScript `5.8.3`. Globally upgrading npm to v12 is unnecessary and was intentionally avoided.

---

## 3. Dependencies Updated (Lockfile & Safe Non-Breaking Patches)

No breaking major-version ranges in `package.json` were altered. All dependency updates were applied safely within existing semver constraints in `package-lock.json` (reducing total installed packages from 420 to 390 by also eliminating deprecated `glob@10.5.0` / `sucrase@3.35.0` sub-trees).

### Why Modifications Were Necessary
- Running two non-breaking `npm audit fix` passes updated vulnerable direct/transitive packages within their existing semver ranges without altering React (`18.3.1`), Tailwind CSS (`3.4.17`), GSAP (`3.15.0`), Framer Motion (`12.23.24`), or portfolio source code.
- Adding `allowScripts` in `package.json` via `npm approve-scripts` explicitly authorizes only `@swc/core` and `esbuild` without weakening global npm script protections.

---

## 4. Previous and New Package Versions

### Key Direct & Security-Relevant Packages Updated

| Package | Type | Previous Version | New Version | Reason |
| :--- | :--- | :--- | :--- | :--- |
| `vite` | Direct (`dev`) | `7.1.10` | `7.3.8` | Fixes 11 Vite + `launch-editor` high-severity advisories |
| `esbuild` | Transitive (`vite`) | `0.25.11` | `0.28.2` | Updated alongside `vite@7.3.8` |
| `rollup` | Transitive (`vite`) | `4.52.5` | `4.68.8` | Fixes path traversal arbitrary file write (`GHSA-mw96-cpmx-2vgc`) |
| `react-router-dom` | Direct | `6.30.1` | `6.30.6` | Fixes XSS / open redirect via `@remix-run/router` |
| `react-router` | Transitive | `6.30.1` | `6.30.6` | Fixes XSS / open redirect (`GHSA-2w69-qvjg-hvjx`, `GHSA-2j2x-hqr9-3h42`) |
| `@remix-run/router` | Transitive | `1.23.0` | `1.23.4` | Patched router redirect handling |
| `postcss` | Direct (`dev`) | `8.5.6` | `8.5.33` | Fixes PostCSS XSS & `sourceMappingURL` path traversal advisories |
| `source-map-js` | Transitive (`postcss`) | `1.2.1` | `1.2.4` | Fixes event-loop DoS (`GHSA-68fv-2mgg-jv7q`) |
| `nanoid` | Transitive (`postcss`) | `3.3.11` | `3.3.20` | Fixes infinite loop / integer overflow advisories |
| `browserslist` | Transitive (`autoprefixer`) | `4.25.1` | `4.29.6` | Fixes memory growth & `normalizeStats` crash advisories |
| `caniuse-lite` | Transitive (`browserslist`) | `1.0.30001727` | `1.0.30001828` | Updates Browserslist browser data to latest |
| `update-browserslist-db` | Transitive (`browserslist`) | `1.1.3` | `1.4.0` | Synced with updated `browserslist` |
| `electron-to-chromium` | Transitive (`browserslist`) | `1.5.192` | `1.5.495` | Updated browser mapping data |
| `node-releases` | Transitive (`browserslist`) | `2.0.19` | `2.0.66` | Updated Node release data |
| `lodash` | Transitive (`recharts`) | `4.17.21` | `4.18.1` | Fixes `_.template` code injection & prototype pollution |
| `@tailwindcss/typography` | Direct (`dev`) | `0.5.16` | `0.5.20` | Latest 0.5.x release (drops old `lodash.*` helpers) |
| `postcss-selector-parser` (hoisted) | Transitive (`tailwindcss`) | `6.1.2` | `6.1.6` | Fixes AST recursion / flat selector ReDoS |
| `yaml` | Transitive (`postcss-load-config`) | `2.6.0` | `2.9.1` | Fixes stack overflow on nested YAML (`GHSA-48c2-rrv3-qjmp`) |
| `sucrase` | Transitive (`tailwindcss`) | `3.35.0` | `3.35.1` | Removes deprecated `glob@10.5.0` dependency tree |
| `typescript-eslint` (+ `@typescript-eslint/*`) | Direct (`dev`) | `8.38.0` | `8.74.0` | Updates transitive `minimatch` (`9.0.5 -> 11.0.9`) & `brace-expansion` (`2.0.2 -> 5.1.0`) |
| `minimatch` (hoisted) | Transitive (`eslint`) | `3.1.2` | `3.1.5` | Fixes ReDoS & globparts amplification |
| `brace-expansion` (hoisted) | Transitive (`minimatch`) | `1.1.12` | `1.1.22` | Fixes DoS expansion advisories |
| `picomatch` | Transitive (`vite`, `tinyglobby`, `anymatch`) | `2.3.1` / `4.0.3` | `2.3.2` / `4.0.7` | Fixes POSIX character class injection & ReDoS |
| `js-yaml` | Transitive (`eslint`) | `4.1.0` | `4.3.2` | Fixes prototype pollution & quadratic DoS |
| `flatted` | Transitive (`eslint`) | `3.3.1` | `3.4.4` | Fixes recursion DoS & prototype pollution |
| `ajv` | Transitive (`eslint`) | `6.12.6` | `6.15.0` | Fixes `$data` ReDoS |
| `@humanfs/node` | Transitive (`eslint`) | `0.16.6` | `0.16.8` | Fixes symlink traversal copy (`GHSA-p498-v437-472g`) |
| `@humanfs/core` | Transitive (`eslint`) | `0.19.1` | `0.19.2` | Updated alongside `@humanfs/node` |
| `semver` / `debug` / `@types/estree` / `ts-api-utils` / `ignore` | Transitive | various | latest minor/patch | Pulled in by `typescript-eslint@8.74.0` & `eslint` dep updates |

*(Platform-specific `@esbuild/*` and `@rollup/rollup-*` optional packages in `package-lock.json` updated in lockstep to `0.28.2` and `4.68.8`, and 32 obsolete `glob@10.4.5` / `lodash.*` transitive entries were removed.)*

---

## 5. Security Vulnerabilities Resolved

Vulnerabilities dropped from **22 (`5 moderate`, `17 high`)** to **5 (`4 moderate`, `1 high`)** — **17 audit entries resolved** cleanly without any breaking changes:

- **Resolved High Severity (16):** `@remix-run/router`, `brace-expansion`, `browserslist`, `flatted`, `glob`, `js-yaml`, `lodash`, `minimatch`, `nanoid`, `picomatch`, `postcss`, `react-router` (high advisories), `react-router-dom` (high advisories), `rollup`, `source-map-js`, `vite`.
- **Resolved Moderate Severity (1 net; 3 original moderate fixed while 2 moderate advisories surfaced/remained on `react-router` `6.x`):** `@humanfs/node`, `ajv`, `yaml`.

---

## 6. Vulnerabilities That Remain and Why

`npm audit` reports **5 remaining vulnerabilities (`4 moderate`, `1 high`)**, all of which require `npm audit fix --force` (breaking upgrades or a breaking downgrade):

1. **`zod` (`<4.6.6` — 1 High: `GHSA-mrhx-c7xc-m3w5`)**
   - **Installed:** `3.25.76` (the latest stable `3.x` release).
   - **Why it remains:** Fixing it requires upgrading to `zod@4.6.7` (major v3 -> v4 breaking change), which is incompatible with `@hookform/resolvers@3.10.0` without also performing a major upgrade of `@hookform/resolvers`. `zod` is not imported anywhere in `src/`, so there is zero runtime exposure.
2. **`react-router` & `react-router-dom` (`6.0.0 - 7.17.0` — 2 Moderate: `GHSA-wrjc-x8rr-h8h6`, `GHSA-337j-9hxr-rhxg`)**
   - **Installed:** `6.30.6` (updated from `6.30.1`).
   - **Why it remains:** Fixing these two moderate advisories requires upgrading to `react-router-dom@7.18.7` (major v6 -> v7 upgrade). In this portfolio, `react-router-dom` is used only for client-side routing (`BrowserRouter`, `<Routes>`, `<Route>`, static `<Link>`, and `useLocation`), with no SSR hydration (`deserializeErrors`) and no user-controlled redirect URLs. Keeping `6.30.6` preserves routing stability.
3. **`@tailwindcss/typography` & nested `postcss-selector-parser` (`<6.1.5` — 2 Moderate: `GHSA-rj75-hqrm-r3gf`)**
   - **Installed:** `@tailwindcss/typography@0.5.20` (exact-pins `postcss-selector-parser@6.0.10` internally; the hoisted `postcss-selector-parser` used by `tailwindcss` was updated to `6.1.6`).
   - **Why it remains:** `@tailwindcss/typography@0.5.20` pins `"postcss-selector-parser": "6.0.10"`, so `npm audit fix --force` proposes downgrading `@tailwindcss/typography` to `0.5.4` (a breaking downgrade). `@tailwindcss/typography` is a build-time devDependency (and is not currently registered in `tailwind.config.ts`), so it poses no runtime risk.

---

## 7. npm Script Approval Changes

Updated `package.json` using `npm approve-scripts @swc/core esbuild`, adding an explicit, version-pinned `allowScripts` allowlist:

```json
  "allowScripts": {
    "@swc/core@1.13.2": true,
    "esbuild@0.28.2": true
  }
```

- Verified `npm approve-scripts --allow-scripts-pending` reports: `No packages with unreviewed install scripts.`
- Global npm script security protections remain enabled (`ignore-scripts = false`, `dangerously-allow-all-scripts = false`, `allow-scripts-pin = true`).
- Both `@swc/core` (`transformSync`) and `esbuild` (`0.28.2` `transformSync`) were tested directly in Node and execute properly.

---

## 8. HugeIcons Package Repair Details

- Verified npm cache integrity with `npm cache verify` (verified 6,360 cache entries; garbage-collected 2,073 stale entries / 2.8 GB).
- Stopped background Vite/esbuild processes holding file locks, removed `node_modules`, and ran clean `npm ci` from `package-lock.json`.
- Confirmed `@hugeicons/core-free-icons@4.3.5` and `@hugeicons/react@1.1.10` extract cleanly with **zero `TAR_ENTRY_ERROR ENOENT` warnings**.
- Confirmed `node_modules/@hugeicons/core-free-icons/dist/cjs/FileManagementIcon.js` exists, `require('@hugeicons/core-free-icons/FileManagementIcon')` resolves an icon array, and `require('@hugeicons/react').HugeiconsIcon` resolves cleanly.
- Verified `src/` does not currently import `@hugeicons/*` (UI icons use `lucide-react`), while preserving `@hugeicons/*` packages untouched in `package.json`.

---

## 9. Build & Verification Results

- **`npm ci` (clean install from final `package-lock.json`):** Passed (`added 390 packages, and audited 391 packages`, 0 `TAR_ENTRY_ERROR`, 0 `allow-scripts` warnings, 0 deprecation warnings).
- **`npm run build` (`vite build` with Vite `7.3.8`):** Passed (`2082 modules transformed`, built `dist/` cleanly with **zero** Browserslist outdated-database warnings).
- **`npx tsc --noEmit`:** Passed with exit code `0` (zero TypeScript errors).
- **`npm run dev`:** Started Vite `v7.3.8` at `http://localhost:8080/` in `546 ms` and served HTTP `200 OK` (`index.html` with React Fast Refresh).
- **`npm run lint` (`eslint .`):** Not re-run after final lockfile updates; baseline run reported 28 pre-existing source lint issues (20 errors, 8 warnings) in `src/` and `tailwind.config.ts` unrelated to dependencies (left untouched per project protection rules).
- **Live Browser UI Inspection:** Chrome DevTools connection failed (`DevToolsActivePort` not found because Chrome remote debugging was not active), so visual rendering, interactive navigation, and browser console checks should be visually confirmed directly in your browser.

---

## 10. Manual Actions Required

1. **Optional — Visual Browser Check:** Start the dev server with `npm run dev` and open `http://localhost:8080/` in your browser to visually confirm animations and navigation (no build or TypeScript errors exist).
2. **Optional — `bun.lockb` Maintenance:** The repository contains an older `bun.lockb` alongside `package-lock.json` (while using `npm` on Windows). If you no longer use Bun, removing `bun.lockb` in the future will allow `npx update-browserslist-db@latest` to detect `package-lock.json` instead of looking for `bun`. (Left untouched to preserve existing project files.)
3. **Do NOT run `npm audit fix --force`:** Doing so would introduce breaking major upgrades (`zod` v3 -> v4, `react-router-dom` v6 -> v7) and downgrade `@tailwindcss/typography` to `0.5.4`.
