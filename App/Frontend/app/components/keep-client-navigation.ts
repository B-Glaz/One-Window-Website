"use client";
/**
 * Workaround for a vinext production-build bug (vinext 1.0.0-beta.5 + Rolldown).
 *
 * vinext's <Link> lazy-loads its navigation module and then reads `navigateClientSide`
 * from it by name. Nothing else references that function directly, so the bundler drops
 * it from the shared chunk, and every link click on the Cloudflare build threw
 * "e is not a function" instead of navigating.
 *
 * Link prefetching reads other functions from the same module the same way, so the
 * whole module is referenced here. That makes the bundler keep and export it; vite.config.ts also keeps
 * export names unshortened (`minifyInternalExports: false`) so the name matches.
 * Remove both once vinext fixes this upstream (check: click any internal link on a
 * production build).
 */
import * as vinextNavigation from "vinext/shims/navigation";

if (typeof window !== "undefined") {
  (window as unknown as { __owKeepVinextNavigation?: unknown }).__owKeepVinextNavigation = vinextNavigation;
}
