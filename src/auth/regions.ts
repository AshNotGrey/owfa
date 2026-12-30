import type { RegionOption } from './types';

/**
 * Unrestricted regions available for Phase 1 sign up.
 * Add restricted jurisdictions with `isRestricted: true` once legal confirms exclusions.
 */
export const REGIONS: readonly RegionOption[] = [
  { code: 'AU', label: 'Australia', isRestricted: false },
  { code: 'CA', label: 'Canada', isRestricted: false },
  { code: 'CH', label: 'Switzerland', isRestricted: false },
  { code: 'DE', label: 'Germany', isRestricted: false },
  { code: 'DK', label: 'Denmark', isRestricted: false },
  { code: 'ES', label: 'Spain', isRestricted: false },
  { code: 'FR', label: 'France', isRestricted: false },
  { code: 'GB', label: 'United Kingdom', isRestricted: false },
  { code: 'IE', label: 'Ireland', isRestricted: false },
  { code: 'IT', label: 'Italy', isRestricted: false },
  { code: 'JP', label: 'Japan', isRestricted: false },
  { code: 'NL', label: 'Netherlands', isRestricted: false },
  { code: 'NO', label: 'Norway', isRestricted: false },
  { code: 'SE', label: 'Sweden', isRestricted: false },
  { code: 'SG', label: 'Singapore', isRestricted: false },
  { code: 'US', label: 'United States', isRestricted: false },
] as const;

export const UNRESTRICTED_REGIONS: readonly RegionOption[] = REGIONS.filter(
  (region) => !region.isRestricted,
);

export function findRegion(code: string): RegionOption | undefined {
  return REGIONS.find((region) => region.code === code);
}
