import type { User } from '@hasbihal/protocol';
import { Avatar } from '../components/Avatar.tsx';
import { useChatState } from '../chat/context.tsx';
import { formatList, useT } from '../i18n.tsx';
import type { PlusOneBurst } from './plus-one.ts';

/** Each glyph's strokes, in a 10 × 16 cell. */
const PLUS = 'M5 4.6 V11.4 M1.6 8 H8.4';
const DIGITS = [
  'M5 2 Q1.6 2 1.6 8 Q1.6 14 5 14 Q8.4 14 8.4 8 Q8.4 2 5 2',
  'M3.2 4.2 L6 2 L6 14',
  'M1.6 4.6 Q2 1.6 5 1.6 Q8.4 1.6 8.4 4.6 Q8.4 6.8 1.6 14 L8.6 14',
  'M1.8 2 L8 2 L4.6 6.8 Q8.6 6.8 8.6 10.4 Q8.6 14 5 14 Q2.6 14 1.6 12.6',
  'M6.6 14 L6.6 2 L1.2 10.4 L9 10.4',
  'M8 2 L2.6 2 L2.2 7.4 Q3.6 6.6 5 6.6 Q8.6 6.6 8.6 10.2 Q8.6 14 5 14 Q2.6 14 1.6 12.6',
  'M7.6 2 Q2 4 1.8 10 Q1.8 14 5 14 Q8.5 14 8.5 10.5 Q8.5 7 5 7 Q2.5 7 1.9 9',
  'M1.6 2 L8.6 2 L4 14',
  'M5 7.5 Q1.8 7.5 1.8 4.75 Q1.8 2 5 2 Q8.2 2 8.2 4.75 Q8.2 7.5 5 7.5 Q1.5 7.5 1.5 10.75 Q1.5 14 5 14 Q8.5 14 8.5 10.75 Q8.5 7.5 5 7.5',
  'M8.2 7 Q7.5 9 5 9 Q1.5 9 1.5 5.5 Q1.5 2 5 2 Q8.5 2 8.5 5.5 Q8.5 12 2.5 14',
];
const CELL = 10;
const GAP = 0.5;
/** Room around the cells for the strokes' round ends. */
const BLEED = 1.5;

/**
 * "+1", "+3": drawn, not typed, so the mark looks the same on every computer and at every size
 * (A57). It takes the text's color; its height is set in CSS, the width follows.
 */
export function PlusOneGlyph({ count = 1 }: { count?: number }) {
  const digits = Array.from(String(count), Number);
  const width = (CELL + GAP) * (digits.length + 1) - GAP + 2 * BLEED;
  const height = 16 + 2 * BLEED;
  return (
    <svg className="plus-one-glyph" viewBox={`${-BLEED} ${-BLEED} ${width} ${height}`} aria-hidden>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={PLUS} />
        {digits.map((digit, i) => (
          <path key={i} d={DIGITS[digit]} transform={`translate(${(CELL + GAP) * (i + 1)} 0)`} />
        ))}
      </g>
    </svg>
  );
}

/** Where along the tile's width each +1 in a burst rises (percent), so they don't stack. */
const MARK_SPOTS = [50, 36, 64, 44, 56, 30, 70];
const SPARKS = Array.from({ length: 6 }, (_, i) => (i * Math.PI) / 3 + 0.3);

/** One person's +1 floating up from the bottom of the tile, with a small burst around it. */
function RisingMark({ giver, index }: { giver: User | undefined; index: number }) {
  return (
    <span
      className="plus-one-mark"
      style={{ left: `${MARK_SPOTS[index % MARK_SPOTS.length] ?? 50}%` }}
      aria-hidden
    >
      <svg className="plus-one-mark__sparks" viewBox="-32 -32 64 64">
        {SPARKS.map((angle) => (
          <line
            key={angle}
            x1={Math.cos(angle) * 22}
            y1={Math.sin(angle) * 22}
            x2={Math.cos(angle) * 30}
            y2={Math.sin(angle) * 30}
          />
        ))}
      </svg>
      <span className="plus-one-mark__badge">
        <PlusOneGlyph />
      </span>
      {giver && <Avatar user={giver} />}
    </span>
  );
}

/** How many avatars the chip shows: the latest ones. */
const CHIP_FACES = 4;

/**
 * The +1s on one tile (A57). Each rises from the bottom as it comes; from the second one on, a
 * chip in the corner keeps the count and who gave them, until the burst fades. Keyed by the
 * burst's id, so a new burst starts its animations afresh.
 */
export function PlusOneBurstView({ burst }: { burst: PlusOneBurst }) {
  const t = useT();
  const { members } = useChatState();
  const count = burst.givers.length;
  return (
    <div className="plus-ones" data-ending={burst.ending ? true : undefined}>
      {burst.givers.map((id, i) => (
        <RisingMark key={id} giver={members.get(id)} index={i} />
      ))}
      {count > 1 && (
        <div
          className="plus-one-chip"
          role="img"
          data-testid="plus-one-chip"
          aria-label={t('hangout.plusOnes', {
            count,
            names: formatList(burst.givers.map((id) => members.get(id)?.displayName ?? '?')),
          })}
        >
          <span key={count} className="plus-one-chip__count">
            <PlusOneGlyph count={count} />
          </span>
          <span className="plus-one-chip__faces">
            {burst.givers.slice(-CHIP_FACES).map((id) => {
              const giver = members.get(id);
              return giver ? <Avatar key={id} user={giver} /> : null;
            })}
          </span>
        </div>
      )}
    </div>
  );
}
