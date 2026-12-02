import { describe, expect, it } from 'vitest';
import {
  decodePlusOne,
  encodePlusOne,
  PLUS_ONE_FADE_MS,
  PLUS_ONE_HOLD_MS,
  plusOneKey,
  PlusOnes,
  RECENT_SPEAKER_MS,
  recentSpeaker,
} from './plus-one.ts';

const ayse = plusOneKey('camera', 'ayse');

describe('a burst of +1s (A57)', () => {
  it('gathers everyone’s +1 on a tile, each person once', () => {
    const plusOnes = new PlusOnes();
    expect(plusOnes.add(ayse, 'ali', 0)).toBe(true);
    expect(plusOnes.add(ayse, 'veli', 1000)).toBe(true);
    expect(plusOnes.add(ayse, 'ali', 2000)).toBe(false);
    expect(plusOnes.view(2000).bursts.get(ayse)).toMatchObject({
      givers: ['ali', 'veli'],
      ending: false,
    });
  });

  it('keeps a tile’s burst apart from the same person’s share', () => {
    const plusOnes = new PlusOnes();
    plusOnes.add(ayse, 'ali', 0);
    plusOnes.add(plusOneKey('share', 'ayse'), 'ali', 0);
    expect(plusOnes.view(0).bursts.size).toBe(2);
  });

  it('stays up while +1s keep coming, then fades, then is gone', () => {
    const plusOnes = new PlusOnes();
    plusOnes.add(ayse, 'ali', 0);
    plusOnes.add(ayse, 'veli', 3000);
    const holding = plusOnes.view(3000 + PLUS_ONE_HOLD_MS - 1);
    expect(holding.bursts.get(ayse)?.ending).toBe(false);
    expect(holding.nextChangeAt).toBe(3000 + PLUS_ONE_HOLD_MS);

    const fading = plusOnes.view(3000 + PLUS_ONE_HOLD_MS);
    expect(fading.bursts.get(ayse)?.ending).toBe(true);
    expect(fading.nextChangeAt).toBe(3000 + PLUS_ONE_HOLD_MS + PLUS_ONE_FADE_MS);

    const gone = plusOnes.view(3000 + PLUS_ONE_HOLD_MS + PLUS_ONE_FADE_MS);
    expect(gone.bursts.size).toBe(0);
    expect(gone.nextChangeAt).toBeNull();
  });

  it('starts a new burst, which anyone can join again, once the last one is fading', () => {
    const plusOnes = new PlusOnes();
    plusOnes.add(ayse, 'ali', 0);
    const first = plusOnes.view(0).bursts.get(ayse)?.id;
    expect(plusOnes.add(ayse, 'ali', PLUS_ONE_HOLD_MS + 100)).toBe(true);
    const second = plusOnes.view(PLUS_ONE_HOLD_MS + 100).bursts.get(ayse);
    expect(second?.id).not.toBe(first);
    expect(second).toMatchObject({ givers: ['ali'], ending: false });
  });

  it('reports the soonest change across tiles', () => {
    const plusOnes = new PlusOnes();
    plusOnes.add(ayse, 'ali', 0);
    plusOnes.add(plusOneKey('camera', 'veli'), 'ali', 1000);
    expect(plusOnes.view(1000).nextChangeAt).toBe(PLUS_ONE_HOLD_MS);
  });
});

describe('+1 messages', () => {
  it('round-trip', () => {
    const message = { on: 'share', userId: 'ayse' } as const;
    expect(decodePlusOne(encodePlusOne(message))).toEqual(message);
  });

  it('ignore anything else on the channel', () => {
    const bytes = (text: string) => new TextEncoder().encode(text);
    expect(decodePlusOne(bytes('not json'))).toBeNull();
    expect(decodePlusOne(bytes('null'))).toBeNull();
    expect(decodePlusOne(bytes('{"on":"chat","userId":"ayse"}'))).toBeNull();
    expect(decodePlusOne(bytes('{"on":"camera","userId":""}'))).toBeNull();
    expect(decodePlusOne(bytes('{"on":"camera","userId":7}'))).toBeNull();
    expect(decodePlusOne(bytes(`{"on":"camera","userId":"${'a'.repeat(300)}"}`))).toBeNull();
  });
});

describe('whoever’s talking', () => {
  it('is someone else speaking now, or the last one heard', () => {
    const lastSpoke = new Map([
      ['ali', 1000],
      ['veli', 2000],
      ['me', 3000],
    ]);
    expect(recentSpeaker(lastSpoke, 'me', 3000)).toBe('veli');
  });

  it('is nobody once everyone has been quiet a while', () => {
    const lastSpoke = new Map([['ali', 0]]);
    expect(recentSpeaker(lastSpoke, 'me', RECENT_SPEAKER_MS)).toBe('ali');
    expect(recentSpeaker(lastSpoke, 'me', RECENT_SPEAKER_MS + 1)).toBeNull();
  });
});
