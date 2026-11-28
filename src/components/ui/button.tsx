import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Pill buttons (docs/09-design-system.md §5–6). Height tiers are shared with
 * fields and chips so toolbars line up: xs 28 · sm 36 · md 40 · lg 48.
 * One `primary` (ink, or the brand color on branded pages) per view;
 * everything else is secondary/tonal/ghost.
 * Cynaris: refined height tiers, CSS variable hover states, new primary-subtle variant.
 */

export type ButtonVariant = 'primary' | 'primary-subtle' | 'secondary' | 'tonal' | 'ghost' | 'critical';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

const base =
  'inline-flex shrink-0 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium transition-[background-color,color,box-shadow,transform,scale] duration-[var(--duration-fast)] ease-[var(--ease-standard)] active:scale-[0.97] active:bg-[var(--color-active-surface)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-40 [&_svg]:shrink-0';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-on-brand hover:bg-[color-mix(in_oklab,var(--color-brand)_90%)] active:bg-[color-mix(in_oklab,var(--color-brand)_85%)]',
  'primary-subtle': 'bg-[var(--color-brand)]/10 text-brand hover:bg-[var(--color-brand)]/20 active:bg-[var(--color-brand)]/30',
  secondary: 'bg-surface text-ink hover:bg-[var(--color-hover-surface)] active:bg-[var(--color-active-surface)]',
  tonal: 'bg-muted text-ink hover:bg-[color-mix(in_oklab,var(--color-muted),var(--color-ink)_8%)] active:bg-[color-mix(in_oklab,var(--color-muted),var(--color-ink)_15%)]',
  ghost: 'text-ink-2 hover:bg-[var(--color-hover-surface)] hover:text-ink active:bg-[var(--color-active-surface)]',
  critical: 'bg-critical text-white hover:bg-[color-mix(in_oklab,var(--color-critical)_90%)] active:bg-[color-mix(in_oklab,var(--color-critical)_85%)]',
};

const sizes: Record<ButtonSize, string> = {
  xs: 'h-7 px-2.5 text-xs [&_svg]:size-3.5',
  sm: 'h-9 px-3 text-sm [&_svg]:size-4',
  md: 'h-10 px-4 text-sm [&_svg]:size-4',
  lg: 'h-12 px-5 text-base [&_svg]:size-5',
};

const iconSizes: Record<ButtonSize, string> = {
  xs: 'size-7 [&_svg]:size-3.5',
  sm: 'size-9 [&_svg]:size-4',
  md: 'size-10 [&_svg]:size-4',
  lg: 'size-12 [&_svg]:size-5',
};

/** Class string for anything that should look like a button (Links, labels). */
export function buttonClass({
  variant = 'secondary',
  size = 'md',
  icon = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon-only circle, same height as the text tier. */
  icon?: boolean;
  className?: string;
} = {}) {
  return cn(base, variants[variant], icon ? iconSizes[size] : sizes[size], className);
}

export const Button = forwardRef<
  HTMLButtonElement,
  React.ComponentProps<'button'> & { variant?: ButtonVariant; size?: ButtonSize; icon?: boolean }
>(function Button({ variant, size, icon, className, type = 'button', ...props }, ref) {
  return (
    <button
      ref={ref}
      type={type}
      className={buttonClass({ variant, size, icon, className })}
      {...props}
    />
  );
});