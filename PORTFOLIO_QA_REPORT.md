# Portfolio Runtime & Visual Regression QA Report

**Project:** `hariharan-portfolio` (`vite_react_shadcn_ts`)  
**Date:** 2026-11-27  
**Environment:** Windows 11, Google Chrome (Remote Debugging `127.0.0.1:9222`), Node.js `v24.18.0`, npm `11.16.0`, Vite `7.3.8`  
**Test URL:** `http://localhost:8081/` *(port `8080` was occupied on the host)*

---

## Executive Summary

- **Overall Result:** **Passed with pre-existing non-dependency notices.**
- **Dependency-Related Regressions:** **None.** Every dependency updated during maintenance (`vite@7.3.8`, `esbuild@0.28.2`, `rollup@4.68.8`, `react-router-dom@6.30.6`, `postcss@8.5.33`, `@tailwindcss/typography@0.5.20`, `typescript-eslint@8.74.0`, `browserslist@4.29.6`, `caniuse-lite@1.0.30001828`) ran cleanly in Chrome with `70/70` network requests returning `200 OK`, all images/icons/fonts loaded, Three.js WebGL rendered without errors, GSAP and Framer Motion animations functioned properly, and desktop/tablet/mobile layouts had zero horizontal overflow.
- **Files Modified:** None (`src/` and `package.json` left untouched per QA restrictions; only `PORTFOLIO_QA_REPORT.md` was updated).

---

## 1. Routes Tested (Direct URL Navigation & Page Refresh)

| Route | Direct Navigation Result | Page Refresh (`reload`) Result | Status |
| :--- | :--- | :--- | :--- |
| `/` | Loaded `http://localhost:8081/` (`scrollY: 0`), Hero rendered cleanly | Reloaded cleanly at `scrollY: 0` | Pass |
| `/about` | Replaced URL to `/#about`, scrolled to `#about` (`top: 80px`, `scrollY: 744`), Header active nav = `About` | Reloaded to `#about` cleanly | Pass |
| `/projects` | Replaced URL to `/#projects`, scrolled to `#projects` (`top: 95.61px`, `scrollY: 3729.45`), Header active nav = `Projects` | Reloaded to `#projects` cleanly | Pass |
| `/achievements` | Replaced URL to `/#achievements`, but initial smooth scroll stopped short at `scrollY: 5730.18` (`#achievements` `top: 291.69px`), leaving active nav on `Projects` | Same behavior on reload | Partial (pre-existing mount scroll timing) |
| `/contact` | Replaced URL to `/#contact`, but initial smooth scroll from `/` stopped short at `scrollY: 7955.64` (`#contact` `top: 375.01px`), leaving active nav on `Achievements` | Reloaded on `/#contact` scrolled cleanly to `#contact` (`top: 79.74px`, `scrollY: 8250.91`), active nav = `Contact` | Partial (pre-existing mount scroll timing) |
| `/nonexistent-qa-test` | Rendered 404 `"Oops! Page not found"` card; `"Return to Home"` navigated to `/` | Reloaded 404 page cleanly | Pass |

---

## 2. Components, Navigation, Links, Assets & Interactions Tested

### Navigation & Controls
- **Header ([Header.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/components/Header.tsx)):** Clicking `Home`, `About`, `Projects`, `Achievements`, and `Contact` smoothly scrolled each target section to `top: ~80px`, updated the URL hash (`/#home`, `/#about`, `/#projects`, `/#achievements`, `/#contact`), and updated active pill styling (`text-primary bg-primary/10`).
- **Theme Toggle:** Toggled `<html>` class `light` (`rgb(249, 249, 251)`) → `dark` (`rgb(10, 14, 26)`) → `light` (`rgb(249, 249, 251)`) and updated `aria-label` between `"Switch to dark mode"` and `"Switch to light mode"`.
- **Floating Bottom Dock ([Dock.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/components/Dock/Dock.tsx)):** All 5 items (`Home`, `About`, `Projects` with badge `6`, `Achievements`, `Contact`) rendered (`48x48` buttons). Clicking `Projects` and `Home` scrolled accurately; right-clicking (`contextmenu`) `Projects` opened `[role="menu"]` (`["Featured Projects", "Explore GitHub"]`).
- **BackToTop & Footer ([BackToTop.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/components/BackToTop.tsx), [Footer.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/components/Footer.tsx)):** Footer `"Scroll back to top"` returned `scrollY` to `0` (`/#home`). Floating `"Back to top"` button (`44x44`) functioned without overlapping the Dock (`bttDockOverlap: false`).

### Internal & External Links
- **Resume (`/HARIHARAN_CV.pdf`):** Links in Hero and About have `target="_blank" rel="noopener noreferrer"`; direct fetch returned `200 OK` (`content-type: application/pdf`, `301,566` bytes).
- **Projects & Social Links:** All GitHub (`https://github.com/hariharan4814`, `.../noticeboard`, `.../blood-management-live`), LinkedIn (`https://linkedin.com/in/hariharan4814`), and WhatsApp (`https://wa.me/919940099083`) links have valid `href`, `target="_blank"`, and `rel="noopener noreferrer"`.
- **Certifications (5 items in [certifications.ts](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/data/certifications.ts)):** All 5 `View Certificate` links point to valid external credential URLs (`nptel.ac.in`, `coursera.org` ×2, `certificates.isoc.org`, `archive.nptel.ac.in`) with `target="_blank" rel="noopener noreferrer"`.
- **Contact Details ([Contact.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/pages/Contact.tsx)):** `tel:+919940099083`, `mailto:hariharan4814@gmail.com`, LinkedIn, and WhatsApp links are valid; `Location` (`Coimbatore, Tamil Nadu`) uses `href="#"` (pre-existing).

### Forms & Interactive Components
- **Contact Form:**
  - Empty submit blocked by HTML5 validation (`form.checkValidity() === false`; `name`, `email`, `message` required; `subject` optional).
  - Valid submit called `window.open("https://api.whatsapp.com/send?phone=919940099083&text=...", "_blank")`, displayed toast `"Redirecting to WhatsApp / Your message will be sent via WhatsApp"`, and reset all 4 inputs to `""`.
- **Interactive `HangingIdCard` ([hanging-id-card.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/components/lightswind/hanging-id-card.tsx)):** Tap/click triggered pendulum swing animation (`matrix(0.795226, 0.606313, -0.606313, 0.795226, 0, 0)` sampled at `300ms`) with zero errors.

### Images, Icons & Fonts
- **Network Requests:** `70/70` requests on initial load returned `200 OK` (`0` failed requests).
- **Images:** Both `/myimg.png` instances (Hero & About ID card) loaded (`complete === true`, `941x1672`).
- **SVG Icons (`lucide-react`):** `109` total SVGs (`88` visible on desktop all with non-zero bounding boxes; `21` inside `md:hidden` mobile containers).
- **Fonts (`document.fonts`):** `14` active Latin font faces loaded (`Roboto` `400, 500, 700, 900`; `Space Grotesk` `600, 700`).

---

## 3. Browser Console Findings

- **Runtime Crashes / Uncaught Exceptions:** `0` uncaught exceptions; `0` failed network requests.
- **Pre-Existing Console Error (Not Dependency-Related):**
  - `Warning: Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()? Check the render method of PopChild. at ProjectCard (src/pages/Projects.tsx:27:81)` — triggered by `<AnimatePresence mode="popLayout">` wrapping the non-`forwardRef` `ProjectCard` component in [Projects.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/pages/Projects.tsx).
  - Expected `console.error` on `/nonexistent-qa-test`: `404 Error: User attempted to access non-existent route: /nonexistent-qa-test` (intentional logging in [NotFound.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/pages/NotFound.tsx)).
- **Pre-Existing Console Warnings / Notices (Not Dependency-Related):**
  - `THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.` (from `three@0.186.1` in [animated-wave.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/components/lightswind/animated-wave.tsx)).
  - React Router v7 future flag warnings (`v7_startTransition`, `v7_relativeSplatPath`) from `react-router-dom@6.30.6`.
  - Framer Motion `useScroll` container position warning (`relative`/`fixed`/`absolute`) in [scroll-reveal.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/components/lightswind/scroll-reveal.tsx).
  - Contact form `autocomplete` attribute browser hint (`count: 2`).

---

## 4. Responsive Testing Results

| Viewport | Dimensions Tested | Overflow Check | Layout & Component Verification |
| :--- | :--- | :--- | :--- |
| **Desktop** | `1440x900` emulated (`1309x818` CSS at 1.1x DPR) | `scrollWidth === clientWidth === 1305` (0 overflow) | Desktop Header visible, mobile top bar hidden (`display: none`), 3-column Projects grid (`lg:grid-cols-3`), Dock centered (`302x62`). |
| **Tablet** | `768x1024` & `845x1024` (`769x931` CSS for `md:` breakpoint) | `scrollWidth === clientWidth === 764` (0 overflow) | Desktop Header visible at `769px`, 2-column Projects grid (`md:grid-cols-2`), Dock centered cleanly. |
| **Mobile** | `375x812` (`mobile, touch`) | `scrollWidth === clientWidth === 375` (0 overflow) | Mobile top bar (`md:hidden`, `375.2x52.4px`) visible, desktop Header hidden. Projects mobile switcher toggled cleanly between Carousel (`265.56px` cards + swipe hint) and Vertical List (`343.2px` stacked cards). Contact form (`284px`) and Dock (`302x62`) had zero overlap with BackToTop. |

*(Note: `take_screenshot` on mobile timed out due to continuous WebGL/animation rendering; all layout geometry was verified via DOM and computed-style measurements.)*

---

## 5. Animation Testing Results

- **Three.js `AnimatedWave`:** WebGL `<canvas>` mounted (`1793x1124` internal / `1305x818` CSS), `hasWebGLContext: true`, `contextLost: false`, `0` WebGL errors.
- **GSAP + ScrollTrigger (`About.tsx`, `Achievements.tsx`):** Counters animated cleanly (`0+` → `4+`, `6+`, `5+` in About; `4+`, `3+`, `5+` in Achievements); all cards revealed cleanly (`opacity: 1`).
- **Framer Motion (`WordReveal`, `ScrollReveal`, `EducationCard`, `CertCard`, `ProfileImage`, `Header`):** All scroll and mount transitions completed cleanly without runtime errors.
- **Custom Physics (`HangingIdCard`, `Dock`):** Spring magnification and pendulum swing executed smoothly on interaction.

---

## 6. Dependency-Related Regressions

- **None found.** All updated dependencies (`vite@7.3.8`, `esbuild@0.28.2`, `rollup@4.68.8`, `react-router-dom@6.30.6`, `postcss@8.5.33`, `@tailwindcss/typography@0.5.20`, `typescript-eslint@8.74.0`, `browserslist@4.29.6`, `caniuse-lite@1.0.30001828`) operate with full runtime compatibility.

---

## 7. Issues Fixed

- None changed during this QA pass, as **zero** dependency-related regressions were detected and strict restrictions prohibit modifying existing styling, routing, animations, or working components unnecessarily.

---

## 8. Remaining Issues (All Pre-Existing)

1. **`ProjectCard` `forwardRef` Console Error ([Projects.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/pages/Projects.tsx)):** Wrapping `ProjectCard` in `React.forwardRef` would silence the `PopChild` ref warning under `<AnimatePresence mode="popLayout">`.
2. **Direct-Route Initial Scroll Shortfall on `/achievements` and `/contact` ([App.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/App.tsx)):** `SectionPage` calls `scrollIntoView` immediately on initial mount before layout/animation heights finish settling, stopping ~200–300px above the target section when navigating directly to `/achievements` or `/contact`.
3. **Three.js `THREE.Clock` Deprecation Warning ([animated-wave.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/components/lightswind/animated-wave.tsx)):** Pre-existing `three@0.186.1` deprecation notice suggesting `THREE.Timer`.
4. **Framer Motion `useScroll` Container Warning ([scroll-reveal.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/components/lightswind/scroll-reveal.tsx)):** Container lacks `relative` positioning class.
5. **Contact Card & Form Minor UX Items ([Contact.tsx](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/src/pages/Contact.tsx)):** Location card uses `href="#"` (scrolls to top on click); form inputs lack `autocomplete` attributes; WhatsApp URL query string relies on `%0A` without `encodeURIComponent` for user message body.
6. **Missing Social Share Image ([index.html](file:///c:/Users/bsanj/Desktop/hariharan-portfolio/index.html#L29-L37)):** `og:image` and `twitter:image` reference `Banner.png`, which does not exist in `public/`.
