/**
 * Demo integration contract.
 *
 * The Unity WebGL build is served outside the app bundle (or from public/demo/).
 * The UI mounts an iframe pointing at this URL only when the user asks for it,
 * so no demo asset is fetched before the click.
 *
 * Override at build time with PUBLIC_DEMO_URL (e.g. an external hosted build).
 * Default: /demo/ (drop the Unity WebGL build into public/demo/).
 */
export const DEFAULT_DEMO_URL = '/demo/';

export function resolveDemoUrl(raw: string | undefined | null): string {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (!value) return DEFAULT_DEMO_URL;
  // Keep absolute URLs and root-relative paths as-is; normalize a bare path.
  if (/^(https?:)?\/\//i.test(value) || value.startsWith('/')) return value;
  return `/${value}`;
}

export function isDemoConfigured(raw: string | undefined | null): boolean {
  return resolveDemoUrl(raw).length > 0;
}
