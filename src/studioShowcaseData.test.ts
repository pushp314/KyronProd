import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  STUDIO_WEEKLY_RHYTHM,
  STUDIO_RETAINER_TIERS,
  resolveStudioTier,
  resolveRhythmStep,
  formatEnquiryBriefSummary,
} from './studioShowcaseData.ts';

describe('studioShowcaseData', () => {
  it('defines a 3-step studio weekly rhythm with deterministic lookup and fallback', () => {
    assert.equal(STUDIO_WEEKLY_RHYTHM.length, 3);
    assert.equal(resolveRhythmStep('edit').index, '02');
    assert.equal(resolveRhythmStep('scale').phase, 'DISTRIBUTION');
    assert.equal(resolveRhythmStep('unknown').id, 'shoot');
  });

  it('resolves starter, growth, and scale retainer tiers matching enquiry select values', () => {
    const growth = resolveStudioTier('growth');
    assert.equal(growth.badge, 'MOST BOOKED');
    assert.equal(growth.selectValue, 'Growth (Most Booked)');
    assert.equal(growth.rows.length, 5);

    const scale = resolveStudioTier('scale');
    assert.equal(scale.selectValue, 'Scale');
    assert.equal(scale.ctaLabel, 'Book Scale Plan →');

    assert.equal(resolveStudioTier('invalid').key, 'growth');
    assert.equal(Object.keys(STUDIO_RETAINER_TIERS).length, 3);
  });

  it('formats a crisp live production brief summary from selected package and scopes', () => {
    assert.equal(
      formatEnquiryBriefSummary('Growth (Most Booked)', ['ADS', 'CONTENT']),
      'BRIEF · GROWTH · ADS + CONTENT',
    );
    assert.equal(
      formatEnquiryBriefSummary('Scale', ['ADS', 'CONTENT', 'SEO']),
      'BRIEF · SCALE · ADS + CONTENT + SEO',
    );
    assert.equal(
      formatEnquiryBriefSummary('Custom Campaign', []),
      'BRIEF · CUSTOM CAMPAIGN · CUSTOM SCOPE',
    );
  });
});
