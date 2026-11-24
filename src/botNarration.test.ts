import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  BOT_SECTION_SCRIPTS,
  ROBO_CLICK_MELODY,
  getBotSectionScript,
  computeBotBubblePlacement,
} from './botNarration.ts';

describe('botNarration & speech bubble placement', () => {
  it('provides concise section explanations and valid robo-kid melodies for every stage', () => {
    const expectedStages = [
      'hero',
      'ribbon',
      'grid',
      'about',
      'team',
      'projects',
      'services',
      'testimonials',
      'enquiry',
      'faq',
      'footer',
    ];

    for (const id of expectedStages) {
      const script = getBotSectionScript(id);
      assert.equal(script.id, id);
      assert.ok(script.badge.length >= 3, `stage ${id} has readable badge`);
      assert.ok(script.text.length >= 24 && script.text.length <= 105, `stage ${id} concise explanation`);
      assert.ok(script.melody.length >= 2, `stage ${id} has multi-note robo-kid chirp`);
      for (const note of script.melody) {
        assert.ok(note.freq >= 350 && note.freq <= 1600, 'playful robo-kid pitch range');
        assert.ok(note.dur > 0.04 && note.dur <= 0.25, 'snappy chirp note duration');
      }
    }

    assert.ok(BOT_SECTION_SCRIPTS.about.text.includes('Kyron Productions'));
    assert.ok(BOT_SECTION_SCRIPTS.footer.text.includes('@kyron.productions'));
    assert.ok(ROBO_CLICK_MELODY.length >= 3);
  });

  it('positions the speech bubble strictly inside viewport bounds without covering the robot', () => {
    // Desktop Hero (centered top) -> bubble sits to the right
    const heroPos = computeBotBubblePlacement(0, 0.56, 138, 1440, 900, 240, 68);
    assert.equal(heroPos.side, 'right');
    assert.ok(heroPos.left > 720 + 69, 'hero bubble clears right edge of centered robot');
    assert.ok(heroPos.top >= 82, 'hero bubble stays below top navbar');

    // Desktop right flank (About / Services) -> bubble sits to the left of robot
    const rightDock = computeBotBubblePlacement(0.915, -0.58, 92, 1440, 900, 240, 68);
    assert.equal(rightDock.side, 'left');
    assert.ok(rightDock.left + 240 < 1440 - 60, 'right-flank bubble stays cleanly left of robot');
    assert.ok(rightDock.top + 68 <= 900 - 18, 'right-flank bubble never clips bottom');

    // Desktop left flank (Projects / Enquiry) -> bubble sits to the right of robot
    const leftDock = computeBotBubblePlacement(-0.915, -0.58, 90, 1440, 900, 240, 68);
    assert.equal(leftDock.side, 'right');
    assert.ok(leftDock.left >= 100, 'left-flank bubble clears right side of left-docked robot');

    // Mobile Hero -> stays cleanly inside 390px viewport
    const mobileHero = computeBotBubblePlacement(0, 0.58, 70, 390, 844, 174, 52);
    assert.ok(mobileHero.left >= 10 && mobileHero.left + 174 <= 380, 'mobile hero bubble never overflows');

    // Mobile bottom-right corner dock -> compact bubble sits left of bot along bottom edge
    const mobileCorner = computeBotBubblePlacement(0.84, -0.86, 45, 390, 844, 174, 52);
    const botLeftEdge = (0.84 * 0.5 + 0.5) * 390 - 22.5;
    assert.equal(mobileCorner.side, 'left');
    assert.ok(mobileCorner.left >= 10, 'mobile corner bubble stays inside left margin');
    assert.ok(mobileCorner.left + 174 <= botLeftEdge - 4, 'mobile corner bubble clears compact bot');
    assert.ok(mobileCorner.top + 52 <= 844 - 10 && mobileCorner.top >= 740, 'mobile corner bubble hugs bottom edge');
  });
});
