import { useState, type ComponentType } from 'react';
import type { IconProps as AnimatedIconProps } from '@animate-ui/react/icons';
import type { LucideIcon } from 'lucide-react';

/**
 * A Lucide icon animated by Animate UI (components/animate-ui/icons, added with the shadcn CLI).
 * It moves only when told to: by its own `animate`, or by an `AnimateIcon` around the button it
 * sits in (e.g. `<AnimateIcon animateOnHover asChild>`). The OS's reduced-motion setting stops it.
 */
export type AnimatedIcon = ComponentType<AnimatedIconProps<never>>;

interface IconProps {
  className?: string;
  /** Names the icon for screen readers; without it, the icon is decorative. */
  label?: string;
  fill?: string;
  strokeWidth?: number;
  'data-testid'?: string;
}

/**
 * Every icon in the app goes through here: Lucide line icons (lucide.dev), drawn as inline SVG
 * so they look the same on macOS and Windows, unlike emoji or symbol characters. Icons size
 * with the surrounding text (1.15em) and take its colour; they are decorative unless given a
 * label, since the button around them already carries one. Some come in an animated version
 * (`AnimatedIcon`), which looks the same at rest.
 */
export function Icon({
  icon: Glyph,
  label,
  className,
  animate,
  strokeWidth = 2,
  ...rest
}: IconProps &
  (
    | { icon: LucideIcon; animate?: never }
    | {
        icon: AnimatedIcon;
        /** Plays while true; an icon that mounts with it true plays at once. */
        animate?: boolean;
      }
  )) {
  // Its `size` takes pixels only, so both kinds are sized by width and height instead.
  const props = {
    className: className ? `icon ${className}` : 'icon',
    width: '1.15em',
    height: '1.15em',
    strokeWidth,
    ...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }),
    ...rest,
  };
  return animate === undefined ? <Glyph {...props} /> : <Glyph {...props} animate={animate} />;
}

/**
 * True once `value` has changed since the component mounted, and from then on. An animated icon
 * swapped in on a change (mic → muted mic) passes it as `animate`, so it plays when someone acts,
 * not when the screen first shows.
 */
export function useHasChanged(value: unknown): boolean {
  const [initial] = useState(value);
  const [changed, setChanged] = useState(false);
  if (!changed && !Object.is(value, initial)) setChanged(true);
  return changed || !Object.is(value, initial);
}
