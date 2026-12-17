// Feature profile: one env var switches whole features on or off without deleting code.
// VITE_* values are inlined at build time: changing the profile needs a rebuild.
const PROFILES = ['production', 'development'] as const;
type Profile = (typeof PROFILES)[number];

const FEATURES = {
  todos: { production: true, development: true },
  anime: { production: true, development: true },
  /** WebGL sky in the weather hero; off falls back to a flat icon. */
  scene3d: { production: true, development: true },
  /** ?sky=rain|snow|storm|fog|cloudy|partly|clear&night to preview any sky. Dev only. */
  skyPreview: { production: false, development: true },
} as const satisfies Record<string, Record<Profile, boolean>>;

export type Feature = keyof typeof FEATURES;

function readProfile(): Profile {
  const raw = import.meta.env.VITE_FEATURE_PROFILE || 'production';
  if (!(PROFILES as readonly string[]).includes(raw)) {
    throw new Error(`VITE_FEATURE_PROFILE must be one of ${PROFILES.join(', ')}, got "${raw}"`);
  }
  return raw as Profile;
}

const profile = readProfile();

export const featureEnabled = (feature: Feature) => FEATURES[feature][profile];
