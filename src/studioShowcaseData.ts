export type StudioRetainerKey = 'starter' | 'growth' | 'scale';

export interface StudioRhythmStep {
  id: string;
  index: string;
  phase: string;
  cadence: string;
  title: string;
  detail: string;
  deliverable: string;
}

export interface StudioRetainerTier {
  key: StudioRetainerKey;
  label: string;
  badge: string;
  selectValue: string;
  ctaLabel: string;
  summary: string;
  rows: ReadonlyArray<{ label: string; value: string }>;
}

export const STUDIO_WEEKLY_RHYTHM: readonly StudioRhythmStep[] = [
  {
    id: 'shoot',
    index: '01',
    phase: 'CAPTURE',
    cadence: 'WEEK 01 · ON LOCATION',
    title: 'In-house cinema & hook shoots',
    detail:
      'Directors, camera crew, lighting, and talent prep run under one roof across Bhilai & Raipur — zero freelancer handoffs.',
    deliverable: 'Full monthly raw bank + hook variations',
  },
  {
    id: 'edit',
    index: '02',
    phase: 'POST & MOTION',
    cadence: '48H TURNAROUND',
    title: 'Retention cuts, colour & sound',
    detail:
      'Dedicated editors cut 9:16 Reels, ad hooks, motion titles, and static design carousels calibrated for thumb-stop retention.',
    deliverable: 'Mastered Reels + static grid kit',
  },
  {
    id: 'scale',
    index: '03',
    phase: 'DISTRIBUTION',
    cadence: 'WEEKLY SHIPPING',
    title: 'Paid ads, organic & clear reporting',
    detail:
      'We publish on schedule, launch Meta & search ad variants, monitor cost-per-lead daily, and ship crisp monthly pipeline PDFs.',
    deliverable: 'Live ad spend optimization + monthly PDF',
  },
];

export const STUDIO_RETAINER_TIERS: Record<StudioRetainerKey, StudioRetainerTier> = {
  starter: {
    key: 'starter',
    label: 'Starter',
    badge: 'CONSISTENT FEED',
    selectValue: 'Starter',
    ctaLabel: 'Book Starter Plan →',
    summary: 'Steady weekly brand presence for cafés, clinics, and local leaders.',
    rows: [
      { label: 'Reels & Short-Form Film', value: '4 / month' },
      { label: 'Static Design Posts', value: '6 / month' },
      { label: 'Stories & Page Handling', value: '3 / week' },
      { label: 'In-House Shoot Day', value: 'Half-day / mo' },
      { label: 'Performance Reporting', value: 'Bi-weekly PDF' },
    ],
  },
  growth: {
    key: 'growth',
    label: 'Growth',
    badge: 'MOST BOOKED',
    selectValue: 'Growth (Most Booked)',
    ctaLabel: 'Book Growth Plan →',
    summary: 'Full-stack weekly Reels, ad hooks, and feed authority built for measurable pipeline.',
    rows: [
      { label: 'Reels & Short-Form Film', value: '8 / month' },
      { label: 'Static Design Posts', value: '8 / month' },
      { label: 'Stories & Page Handling', value: 'Included' },
      { label: 'In-House Shoot Day', value: '1 / month' },
      { label: 'Performance Reporting', value: 'Monthly PDF' },
    ],
  },
  scale: {
    key: 'scale',
    label: 'Scale',
    badge: 'ADS + PRODUCTION',
    selectValue: 'Scale',
    ctaLabel: 'Book Scale Plan →',
    summary: 'High-velocity multi-hook production paired with full-funnel Meta & Google acquisition.',
    rows: [
      { label: 'Reels & Short-Form Film', value: '14 / month' },
      { label: 'Static Design Posts', value: '12 / month' },
      { label: 'Stories & Paid Ad Hooks', value: 'Daily + Ad Testing' },
      { label: 'In-House Shoot Days', value: '2 / month' },
      { label: 'Performance Reporting', value: 'Weekly Dashboard' },
    ],
  },
};

export function resolveStudioTier(key: string): StudioRetainerTier {
  if (key === 'starter' || key === 'growth' || key === 'scale') {
    return STUDIO_RETAINER_TIERS[key];
  }
  return STUDIO_RETAINER_TIERS.growth;
}

export function resolveRhythmStep(id: string): StudioRhythmStep {
  return STUDIO_WEEKLY_RHYTHM.find(step => step.id === id) ?? STUDIO_WEEKLY_RHYTHM[0];
}

/**
 * Formats the compact monospace status line at the top of Section 06's production brief sheet
 * so prospective clients immediately see their live selected package and service scope.
 */
export function formatEnquiryBriefSummary(planValue: string, scopes: readonly string[]): string {
  const cleanPlan = (planValue || 'Growth')
    .replace(/\s*\([^)]*\)/g, '')
    .trim()
    .toUpperCase();
  const cleanScopes = scopes
    .map(s => s.trim().toUpperCase())
    .filter(Boolean);
  const scopePart = cleanScopes.length > 0 ? cleanScopes.join(' + ') : 'CUSTOM SCOPE';
  return `BRIEF · ${cleanPlan || 'GROWTH'} · ${scopePart}`;
}
