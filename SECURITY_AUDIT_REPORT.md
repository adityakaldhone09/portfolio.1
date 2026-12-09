# SECURITY AUDIT REPORT

## Executive Summary
- **Application:** `hyperspace-portfolio` (Aditya Kaldhone Portfolio)
- **Stack:** Next.js 16.5.0 (App Router), React 19.3.1, TypeScript 5.7.2, Three.js / React Three Fiber, GSAP, Framer Motion, Lenis, Tailwind CSS
- **Environment reviewed:** Local repository (`/Users/adityak/Projects/portfolio.1`)
- **Date:** 2026-12-09
- **Overall status:** Hardened for static/frontend deployment (3 findings identified and fixed; 0 remaining automated vulnerabilities)
- **Remaining manual checks:** Verify live HTTP response headers (`Strict-Transport-Security`, `Content-Security-Policy`) at the production hosting/CDN edge; fix or replace `npm run lint` script (`next lint` is unsupported in Next.js 16) if CI relies on it.

## Attack Surface
- **Public endpoints:** `/` (3D Journey), `/classic` (Classic portfolio), `/projects/[slug]` (SSG project pages: `pragyan`, `alphanexus`, `shikshasetu`, `shriram-automobiles`), `/_not-found`, `/icon.svg`, `/resume.pdf`
- **Authenticated endpoints:** None (no authentication, sessions, or login flows)
- **Admin endpoints:** None
- **File uploads:** None
- **Webhooks:** None
- **Payments:** None
- **External services:** Google Fonts (`next/font/google` for `Figtree` and `Newsreader`); outbound links to GitHub, LinkedIn, and `mailto:`
- **Sensitive data stores:** None (all portfolio content is static public data in `data/site.ts` and `data/projects.ts`)

## Findings

### [SEC-001]
- **Severity:** Medium
- **Category:** Security Misconfiguration / Missing HTTP Security Headers
- **Component:** `next.config.ts`
- **Evidence:** `next.config.ts` did not define `headers()` or `poweredByHeader: false`, leaving `X-Powered-By: Next.js` enabled and omitting standard browser security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control`).
- **Risk:** Clickjacking (framing), MIME-type sniffing, overly permissive referrer leakage, and unnecessary framework fingerprinting.
- **Fix implemented:** Set `poweredByHeader: false` and added `async headers()` on `/(.*)` with `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `X-DNS-Prefetch-Control: off`.
- **Verification:** Verified `next.config.ts` compiles and executes via `npm run build` (`Running next.config.ts took 55ms`, exit code 0). Live HTTP header inspection against a deployed edge server was not performed.
- **Residual risk:** Low. A strict `Content-Security-Policy` (CSP) and `Strict-Transport-Security` (HSTS) are best tuned with the production hosting/CDN configuration to avoid breaking inline Next.js hydration scripts or WebGL/font loading.
- **Manual action:** Configure HSTS and a tested CSP (with nonces/hashes or Next.js-compatible directives) at your hosting/CDN layer, and verify response headers in production with `curl -I`.

### [SEC-002]
- **Severity:** Medium
- **Category:** SSRF / Overly Permissive Image Optimization Proxy
- **Component:** `next.config.ts` (`images.remotePatterns`)
- **Evidence:** `next.config.ts` configured `images.remotePatterns` with `{ protocol: "https", hostname: "**" }`, while `grep` across `app/`, `components/`, `data/`, and `config/` confirmed `next/image` (`<Image>`) is not used anywhere in the application.
- **Risk:** Wildcard `hostname: "**"` allows `/_next/image` to fetch and proxy arbitrary external HTTPS URLs, creating an image-proxy SSRF and bandwidth-amplification surface.
- **Fix implemented:** Removed the unused wildcard `images.remotePatterns` block from `next.config.ts`.
- **Verification:** Confirmed zero `<Image>` / `next/image` references in the codebase and verified `npm run build` succeeds cleanly.
- **Residual risk:** None.
- **Manual action:** If `next/image` is introduced for external images in the future, add only explicit, trusted hostnames to `images.remotePatterns`.

### [SEC-003]
- **Severity:** Low
- **Category:** Dependencies & Supply Chain
- **Component:** `package-lock.json` (`minimatch` `11.0.6 - 11.0.9` under `@typescript-eslint/typescript-estree`)
- **Evidence:** `npm audit` reported 1 low-severity vulnerability: `GHSA-3924-r96c-gp9w` (*Proto Key Bypasses Cache-Key Weighting in minimatch's Shared Matcher Cache*).
- **Risk:** Low-severity dev-time dependency issue (not shipped in runtime client/server bundles).
- **Fix implemented:** Ran `npm audit fix` (updated 1 package in `package-lock.json`).
- **Verification:** Re-ran `npm audit` after the fix; result: `found 0 vulnerabilities` across 455 audited packages.
- **Residual risk:** None.
- **Manual action:** None.

## Verification
- **Build:** `npm run build` (`next build` 16.5.0 Turbopack) — Passed (exit code 0, all 9 static/SSG routes built cleanly).
- **Tests:** No automated test suite is configured in `package.json`; `npm run typecheck` (`tsc --noEmit`) — Passed (exit code 0).
- **Dependency audit:** `npm audit` — Passed (`found 0 vulnerabilities` after `npm audit fix`).
- **Static/security checks:** `npx eslint app components data lib next.config.ts` — Passed (exit code 0). Note: `npm run lint` (`next lint`) fails in Next.js 16 because `next lint` was removed.
- **Re-scan:** Re-ran `npm audit` (0 vulnerabilities) and secret/XSS sink scan across `app/`, `components/`, `data/`, `lib/`, `config/`, `public/`, and `next.config.ts` (no hardcoded secrets, no `.env` files, no `dangerouslySetInnerHTML`/`eval`, all `target="_blank"` links include `rel="noreferrer"` or `rel="noopener noreferrer"`).
- **Production configuration review:** `app/reticle-dev.tsx` is strictly gated by `process.env.NODE_ENV === 'development'` in `app/layout.tsx` and uses `sourceMapping: false` in `next.config.ts`.

## Production Checklist
- [x] Secrets protected (no `.env` files or hardcoded credentials in source or git history)
- [ ] Authorization verified *(N/A — static portfolio with no auth/database/admin routes)*
- [ ] Rate limits configured *(N/A for static routes; apply CDN/platform rate limiting if API routes are added later)*
- [x] Input schemas enforced (`/projects/[slug]` validates `slug` against `projects` and invokes `notFound()`)
- [ ] Uploads isolated *(N/A — no file upload flows)*
- [x] Errors sanitized (static `notFound()` handling; no stack traces or DB/server internals exposed)
- [x] Dependencies audited (`0 vulnerabilities` via `npm audit`)
- [ ] Webhooks verified *(N/A — no webhooks)*
- [ ] Payment/business logic protected *(N/A — no payment or credit flows)*
- [ ] Monitoring/logging reviewed *(Manual — configure at hosting provider)*
- [ ] Backup/recovery reviewed *(Manual — repository-backed static site)*
- [ ] Manual security review completed *(Pending live production header/CSP verification)*
