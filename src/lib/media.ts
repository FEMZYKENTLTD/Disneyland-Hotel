/**
 * Image registry.
 *
 * Every asset is a locally bundled, pre-cropped WebP produced by
 * `npm run images`. Vite fingerprints them at build time, so the site makes
 * zero third-party image requests at runtime.
 *
 * Three widths are emitted per subject (see scripts/build-images.mjs); pair
 * them with `srcSet` so the browser downloads the smallest acceptable file.
 */
const modules = import.meta.glob<string>('../assets/media/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const rawManifest = import.meta.glob<Record<string, { width: number; height: number; blur: string }>>(
  '../assets/media/manifest.json',
  { eager: true, import: 'default' },
);
const manifest = (Object.values(rawManifest)[0] ?? {}) as Record<
  string,
  { width: number; height: number; blur: string }
>;

const lookup: Record<string, string> = {};
for (const [filePath, url] of Object.entries(modules)) {
  const name = filePath.split('/').pop()?.replace('.webp', '') ?? '';
  lookup[name] = url;
}

/** Resolve a media key to the master (largest) hashed asset URL. */
export function media(key: string): string {
  const url = lookup[key];
  if (!url) {
    if (import.meta.env.DEV) {
      throw new Error(
        `Unknown media key "${key}". Available: ${Object.keys(lookup).sort().join(', ')}`,
      );
    }
    return '';
  }
  return url;
}

/** The small tier — used for narrow slots and as a fallback. */
export function mediaSm(key: string): string {
  return lookup[`${key}-sm`] ?? media(key);
}

/** The medium tier. */
export function mediaMd(key: string): string {
  return lookup[`${key}-md`] ?? media(key);
}

/**
 * Full `srcSet` for a subject, derived from the emitted widths
 * (master, 0.68×, 0.4× — see the TIERS table in the build script).
 */
export function srcSetFor(key: string): string {
  const meta = manifest[key];
  if (!meta) {
    return `${mediaSm(key)} 480w, ${media(key)} 1600w`;
  }
  const master = meta.width;
  return [
    `${mediaSm(key)} ${Math.round(master * 0.4)}w`,
    `${mediaMd(key)} ${Math.round(master * 0.68)}w`,
    `${media(key)} ${master}w`,
  ].join(', ');
}

/** A tiny inline WebP of the subject, shown beneath the sharp image while it decodes. */
export function blurFor(key: string): string | undefined {
  return manifest[key]?.blur;
}

/** Intrinsic dimensions, to reserve layout space and prevent shift. */
export function sizeFor(key: string): { width?: number; height?: number } {
  const meta = manifest[key];
  return meta ? { width: meta.width, height: meta.height } : {};
}

export const imageKeys = Object.keys(lookup)
  .filter((k) => !k.endsWith('-sm') && !k.endsWith('-md'))
  .sort();
