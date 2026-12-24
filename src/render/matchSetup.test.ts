import { describe, expect, it } from 'vitest';
import { MAP_CHOICE } from '../data/maps';
import { STRINGS } from '../data/strings';
import { chooseMap, chooseRace, chooseSeed, goalText } from './matchSetup';

const base = {
  asked: undefined,
  inAddress: null,
  testMode: false,
  defaultSeed: 1,
  random: () => 0.5,
};

describe('chooseSeed', () => {
  it('draws a new map for every match: a number from 1 to 99 999', () => {
    expect(MAP_CHOICE.largestDrawnSeed).toBe(99999);
    expect(chooseSeed({ ...base, random: () => 0 })).toBe(1);
    expect(chooseSeed({ ...base, random: () => 0.5 })).toBe(50000);
    expect(chooseSeed({ ...base, random: () => 0.99999999 })).toBe(99999);
    // Two matches with different lots are on different maps.
    expect(chooseSeed({ ...base, random: () => 0.25 })).not.toBe(
      chooseSeed({ ...base, random: () => 0.75 }),
    );
  });

  it('plays the map with the number in the address, whatever the lot says', () => {
    expect(chooseSeed({ ...base, inAddress: '48213' })).toBe(48213);
    expect(chooseSeed({ ...base, inAddress: '0' })).toBe(0);
    // A number larger than any that is drawn is a map too.
    expect(chooseSeed({ ...base, inAddress: '4000000000' })).toBe(4000000000);
  });

  it('draws by lot when the address says something that is no number', () => {
    for (const text of ['', 'abc', '-3', '1.5', '99999999999']) {
      expect(chooseSeed({ ...base, inAddress: text }), text).toBe(50000);
    }
  });

  it('plays the map "the same map" asked for, before the address and the lot', () => {
    expect(chooseSeed({ ...base, asked: 777 })).toBe(777);
    expect(chooseSeed({ ...base, asked: 777, inAddress: '5' })).toBe(777);
    expect(chooseSeed({ ...base, asked: 0, inAddress: '5' })).toBe(0);
    expect(chooseSeed({ ...base, asked: 777, testMode: true })).toBe(777);
  });

  it('never draws in test mode: the same seed every time, unless one is given', () => {
    const random = () => {
      throw new Error('drew a lot in test mode');
    };
    expect(chooseSeed({ ...base, testMode: true, random })).toBe(1);
    expect(chooseSeed({ ...base, testMode: true, defaultSeed: 9, random })).toBe(9);
    expect(chooseSeed({ ...base, testMode: true, inAddress: '42', random })).toBe(42);
    expect(chooseSeed({ ...base, testMode: true, inAddress: 'x', random })).toBe(1);
  });
});

describe('chooseMap', () => {
  const none = { restarted: false, inAddress: null, remembered: undefined };

  it('is Granheden when nothing else is said', () => {
    expect(chooseMap(none)).toBe('granheden');
    expect(chooseMap({ ...none, inAddress: 'nowhere' })).toBe('granheden');
    expect(chooseMap({ ...none, restarted: true })).toBe('granheden');
  });

  it('is the map named in the address', () => {
    expect(chooseMap({ ...none, inAddress: 'dimsjoarna' })).toBe('dimsjoarna');
  });

  it('is the map the player chose last, when the address names none', () => {
    expect(chooseMap({ ...none, remembered: 'vindstappen' })).toBe('vindstappen');
    expect(chooseMap({ ...none, inAddress: 'nowhere', remembered: 'vindstappen' })).toBe(
      'vindstappen',
    );
  });

  it("follows the address on a page opened anew, and the player's choice after a restart", () => {
    const both = { inAddress: 'dimsjoarna', remembered: 'vindstappen' as const };
    expect(chooseMap({ ...both, restarted: false })).toBe('dimsjoarna');
    expect(chooseMap({ ...both, restarted: true })).toBe('vindstappen');
    // After a restart with nothing chosen, the address still counts.
    expect(chooseMap({ restarted: true, inAddress: 'dimsjoarna', remembered: undefined })).toBe(
      'dimsjoarna',
    );
  });
});

describe('chooseRace', () => {
  const none = { restarted: false, inAddress: null, remembered: undefined };

  it('is the bears when nothing else is said', () => {
    expect(chooseRace(none)).toBe('bear');
    expect(chooseRace({ ...none, inAddress: 'dragon' })).toBe('bear');
    expect(chooseRace({ ...none, restarted: true })).toBe('bear');
  });

  it('is the clan named in the address, or else the one the player chose last', () => {
    expect(chooseRace({ ...none, inAddress: 'tiger' })).toBe('tiger');
    expect(chooseRace({ ...none, remembered: 'tiger' })).toBe('tiger');
    expect(chooseRace({ ...none, inAddress: 'dragon', remembered: 'tiger' })).toBe('tiger');
  });

  it("follows the address on a page opened anew, and the player's choice after a restart", () => {
    const both = { inAddress: 'tiger', remembered: 'bear' as const };
    expect(chooseRace({ ...both, restarted: false })).toBe('tiger');
    expect(chooseRace({ ...both, restarted: true })).toBe('bear');
  });
});

describe('goalText', () => {
  it('names the barracks and the soldiers of the player`s clan and the enemy`s main building', () => {
    expect(goalText('bear', 'bear')).toBe(
      'Samla mat och trä, bygg en Krigshall och träna Ramkrigare. Förstör fiendens Storide för att vinna.',
    );
    expect(goalText('tiger', 'bear')).toBe(
      'Samla mat och trä, bygg en Klohall och träna Glödklor. Förstör fiendens Storide för att vinna.',
    );
    expect(goalText('bear', 'tiger')).toBe(
      'Samla mat och trä, bygg en Krigshall och träna Ramkrigare. Förstör fiendens Glödhov för att vinna.',
    );
  });

  it('is the first part of the text of the start screen, before how to steer', () => {
    const text = STRINGS.start.help(goalText('tiger', 'tiger'));
    const parts = text.split('\n\n');
    expect(parts).toHaveLength(3);
    expect(parts[0]).toContain('Klohall');
    expect(parts[0]).toContain('Glödhov');
    expect(parts[1]).toMatch(/^Mus:/);
    expect(parts[2]).toMatch(/^Pekskärm:/);
  });
});
