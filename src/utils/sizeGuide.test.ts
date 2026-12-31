import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cmToIn,
  formatMeasure,
  formatRange,
  inToCm,
  recommendHatSize,
  recommendSkirtSize,
  recommendTopSize,
} from './sizeGuide';

test('cm / inches conversions are accurate and reversible to 0.1', () => {
  assert.equal(cmToIn(56), 22);
  assert.equal(cmToIn(88), 34.6);
  assert.equal(inToCm(10), 25.4);
  assert.equal(formatMeasure(88, 'cm'), '88 cm');
  assert.equal(formatMeasure(56.5, 'cm'), '56,5 cm');
  assert.equal(formatMeasure(56, 'in'), '22,0 po');
  assert.equal(formatRange(80, 87, 'cm'), '80–87 cm');
  assert.equal(formatRange(80, 87, 'in'), '31,5 – 34,3 po');
});

test('recommendTopSize selects matching chart size, cup hint and crochet ease', () => {
  const adjusted = recommendTopSize(88, 74, 36, 'ajuste', 'cm');
  assert.equal(adjusted.sizeCode, 'M');
  assert.equal(adjusted.cupHint, 'Bonnet C');
  assert.equal(adjusted.easeCm, -4);
  assert.equal(adjusted.finishedBandCm, 70);
  assert.ok(adjusted.summaryText.includes('Taille M'));
  assert.ok(adjusted.summaryText.includes('88 cm'));

  const ample = recommendTopSize(102, 82, 42, 'ample', 'cm');
  assert.equal(ample.sizeCode, 'L');
  assert.equal(ample.cupHint, 'Bonnet E+ (couvrance renforcée)');
  assert.equal(ample.easeCm, 2);
  assert.equal(ample.finishedBandCm, 84);

  const clampedSmall = recommendTopSize(50, 40, 20, 'equilibre', 'cm');
  assert.equal(clampedSmall.sizeCode, 'XS');
  assert.equal(clampedSmall.easeCm, -2);
  assert.equal(clampedSmall.finishedBandCm, 58);
});

test('recommendHatSize adds hair volume allowance and computes beanie negative ease', () => {
  const shortHair = recommendHatSize(56, 21, 'court_lisse', 'cm');
  assert.equal(shortHair.sizeCode, 'A-S');
  assert.equal(shortHair.hairAllowanceCm, 0);
  assert.equal(shortHair.effectiveHeadCm, 56);
  assert.equal(shortHair.finishedBeanieCm, 53);
  assert.equal(shortHair.finishedBucketCm, 56.5);

  const braids = recommendHatSize(56, 21, 'tresses_moyennes', 'cm');
  assert.equal(braids.sizeCode, 'A-M');
  assert.equal(braids.hairAllowanceCm, 2);
  assert.equal(braids.effectiveHeadCm, 58);

  const locs = recommendHatSize(57, 23, 'volume_locks', 'cm');
  assert.equal(locs.sizeCode, 'A-XL');
  assert.equal(locs.hairAllowanceCm, 3.5);
  assert.equal(locs.effectiveHeadCm, 60.5);
  assert.equal(locs.finishedBeanieCm, 57.5);
  assert.ok(locs.summaryText.includes('locks'));

  const childInInches = recommendHatSize(50, 18, 'court_lisse', 'in');
  assert.equal(childInInches.sizeCode, 'ENF');
  assert.ok(childInInches.summaryText.includes('po'));
});

test('recommendSkirtSize picks the larger tier between waist and hips', () => {
  const pear = recommendSkirtSize(68, 108, 40, 'equilibre', 'cm');
  // Waist 68 -> S, Hips 108 -> L => should recommend L
  assert.equal(pear.sizeCode, 'L');
  assert.equal(pear.easeCm, 0);
  assert.equal(pear.lengthLabel, 'Mini');

  const midiAdjusted = recommendSkirtSize(82, 98, 60, 'ajuste', 'cm');
  // Waist 82 -> L, Hips 98 -> M => should recommend L
  assert.equal(midiAdjusted.sizeCode, 'L');
  assert.equal(midiAdjusted.easeCm, -2);
  assert.equal(midiAdjusted.finishedWaistCm, 80);
  assert.equal(midiAdjusted.lengthLabel, 'Midi');

  const aboveKnee = recommendSkirtSize(72, 98, 48, 'ample', 'cm');
  assert.equal(aboveKnee.sizeCode, 'M');
  assert.equal(aboveKnee.lengthLabel, 'Au-dessus du genou');
  assert.equal(aboveKnee.finishedHipsCm, 101);
});
