/**
 * +1s in a call (A57): backing what someone just said or did. They go peer to peer over the
 * call's data channel and are never stored: a burst of them shows on the person's tile and fades.
 */

/** Which of a person's tiles a +1 is for: them, or their screen share. */
export type PlusOneOn = 'camera' | 'share';
/** A tile, as `Stage` keys them. */
export type PlusOneKey = `${PlusOneOn}:${string}`;

export const plusOneKey = (on: PlusOneOn, userId: string): PlusOneKey => `${on}:${userId}`;

/** The LiveKit data topic +1s travel on. */
export const PLUS_ONE_TOPIC = 'plus-one';
/** A burst stays up this long after its latest +1, so more can join it. */
export const PLUS_ONE_HOLD_MS = 4000;
/** Then it fades out for this long. */
export const PLUS_ONE_FADE_MS = 500;
/** "Whoever's talking" still means someone who stopped this recently. */
export const RECENT_SPEAKER_MS = 5000;

/** The +1s on one tile, as it shows them. */
export interface PlusOneBurst {
  /** New for each burst, so a new one starts its animations afresh. */
  id: number;
  /** Who gave one, in order; each person once. */
  givers: readonly string[];
  /** Fading out: no more +1s join it, a new one starts a new burst. */
  ending: boolean;
}

export interface PlusOneMessage {
  on: PlusOneOn;
  userId: string;
}

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export function encodePlusOne(message: PlusOneMessage): Uint8Array<ArrayBuffer> {
  return encoder.encode(JSON.stringify({ on: message.on, userId: message.userId }));
}

/** What another client sent, or null if it isn't a +1 this version understands. */
export function decodePlusOne(payload: Uint8Array): PlusOneMessage | null {
  if (payload.byteLength > 256) return null;
  let value: unknown;
  try {
    value = JSON.parse(decoder.decode(payload));
  } catch {
    return null;
  }
  if (typeof value !== 'object' || value === null) return null;
  const { on, userId } = value as Record<string, unknown>;
  if (on !== 'camera' && on !== 'share') return null;
  if (typeof userId !== 'string' || userId.length === 0 || userId.length > 64) return null;
  return { on, userId };
}

/** The bursts of +1s on every tile, by time (`performance.now()`). */
export class PlusOnes {
  readonly #bursts = new Map<PlusOneKey, { id: number; givers: string[]; lastAt: number }>();
  #nextId = 1;

  /** Counts someone's +1; false if they already gave one in this burst. */
  add(key: PlusOneKey, giver: string, now: number): boolean {
    let burst = this.#bursts.get(key);
    if (burst && now >= burst.lastAt + PLUS_ONE_HOLD_MS) burst = undefined; // ending: start anew
    if (!burst) {
      burst = { id: this.#nextId++, givers: [], lastAt: now };
      this.#bursts.set(key, burst);
    }
    if (burst.givers.includes(giver)) return false;
    burst.givers.push(giver);
    burst.lastAt = now;
    return true;
  }

  /** What the tiles show at `now`, and when that next changes (null: nothing left to show). */
  view(now: number): {
    bursts: ReadonlyMap<PlusOneKey, PlusOneBurst>;
    nextChangeAt: number | null;
  } {
    const bursts = new Map<PlusOneKey, PlusOneBurst>();
    let nextChangeAt: number | null = null;
    for (const [key, burst] of this.#bursts) {
      const endsAt = burst.lastAt + PLUS_ONE_HOLD_MS;
      const goneAt = endsAt + PLUS_ONE_FADE_MS;
      if (now >= goneAt) {
        this.#bursts.delete(key);
        continue;
      }
      const ending = now >= endsAt;
      bursts.set(key, { id: burst.id, givers: [...burst.givers], ending });
      const change = ending ? goneAt : endsAt;
      nextChangeAt = nextChangeAt === null ? change : Math.min(nextChangeAt, change);
    }
    return { bursts, nextChangeAt };
  }

  clear(): void {
    this.#bursts.clear();
  }
}

/**
 * Who a +1 "for whoever's talking" goes to: someone else speaking now, or the last one who
 * spoke in the past few seconds. `lastSpoke` holds when each person was last heard.
 */
export function recentSpeaker(
  lastSpoke: ReadonlyMap<string, number>,
  me: string,
  now: number,
): string | null {
  let best: { id: string; at: number } | null = null;
  for (const [id, at] of lastSpoke) {
    if (id === me || now - at > RECENT_SPEAKER_MS) continue;
    if (!best || at > best.at) best = { id, at };
  }
  return best?.id ?? null;
}
