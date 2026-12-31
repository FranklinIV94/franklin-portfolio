'use client';

/**
 * ContactActions — Book / Text / Call, with the motion treatment Franklin asked for (2026-12-31).
 *
 * WHY THIS EXISTS
 * Three actions, one visual language: each control rises out of a blur on mount, leans a few pixels
 * toward the pointer (magnetic hover), and the group carries a faint 3D tilt with a spotlight that
 * tracks the cursor. It is the "premium page" feel on the only three controls that matter: booking,
 * texting, calling.
 *
 * The technique is common to a lot of motion-heavy sites; this is an original implementation, no
 * third-party motion library and no copied source. Two hard rules from our own house style:
 *
 *  1. `prefers-reduced-motion: reduce` turns every one of these effects off, in CSS and in JS. A
 *     visitor who has asked their OS to stop things moving must get a still, working button.
 *  2. Hover/magnetism/tilt are pointer-fine only. On touch there is no hover, so the buttons must be
 *     completely ordinary tap targets — no transforms that shift the hit area under a thumb.
 *
 * Booking stays the single primary door (house rule); text and call are secondary, quieter, and
 * sized so they never compete with it.
 */

import { useEffect, useRef } from 'react';
import { CONTACT } from '@/lib/site';

const ACTIONS = [
  {
    key: 'book',
    label: 'Book 15 minutes',
    sub: 'Runs on software I built',
    href: CONTACT.booking,
    primary: true,
  },
  { key: 'text', label: 'Text me', sub: CONTACT.phone, href: CONTACT.smsHref, primary: false },
  { key: 'call', label: 'Call', sub: 'Weekdays, ET', href: CONTACT.phoneHref, primary: false },
] as const;

export function ContactActions({
  bookTarget,
  variant = 'full',
}: {
  bookTarget?: string;
  /** 'full' = book + text + call. 'alternatives' = text + call only, for a page that already has
   *  the booking form on it (a second identical green "Book" button is decoration, not a choice). */
  variant?: 'full' | 'alternatives';
} = {}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    if (reduce || !finePointer) return;

    const group = groupRef.current;
    if (!group) return;

    const MAX_MAGNET = 7; // px — small enough to read as weight, not as a broken target
    const MAX_TILT = 4; // degrees

    const onGroupMove = (e: PointerEvent) => {
      const r = group.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      group.style.setProperty('--ca-mx', `${(px * 100).toFixed(1)}%`);
      group.style.setProperty('--ca-my', `${(py * 100).toFixed(1)}%`);
      group.style.setProperty('--ca-ry', `${((px - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
      group.style.setProperty('--ca-rx', `${((0.5 - py) * 2 * MAX_TILT).toFixed(2)}deg`);
    };

    const onGroupLeave = () => {
      group.style.setProperty('--ca-rx', '0deg');
      group.style.setProperty('--ca-ry', '0deg');
    };

    group.addEventListener('pointermove', onGroupMove);
    group.addEventListener('pointerleave', onGroupLeave);

    // Magnetic pull, one handler per control
    const perItem = itemRefs.current.map((el) => {
      if (!el) return null;
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * MAX_MAGNET;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * MAX_MAGNET;
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      };
      const leave = () => {
        el.style.transform = 'translate3d(0,0,0)';
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return { el, move, leave };
    });

    return () => {
      group.removeEventListener('pointermove', onGroupMove);
      group.removeEventListener('pointerleave', onGroupLeave);
      for (const p of perItem) {
        if (!p) continue;
        p.el.removeEventListener('pointermove', p.move);
        p.el.removeEventListener('pointerleave', p.leave);
      }
    };
  }, []);

  return (
    <div ref={groupRef} className="ca-group relative rounded-2xl">
      <div className="ca-glow pointer-events-none absolute -inset-6 rounded-3xl" aria-hidden="true" />
      <div className="relative flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch">
        {ACTIONS.filter((a) => variant === 'full' || a.key !== 'book').map((a, i) => (
          <a
            key={a.key}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            href={a.key === 'book' && bookTarget ? bookTarget : a.href}
            className={
              a.primary
                ? 'ca-item flex w-full flex-col justify-center rounded-xl bg-accent px-6 py-3 font-semibold text-canvas transition-colors duration-200 hover:bg-accent/90 sm:w-auto'
                : 'ca-item flex w-full flex-col justify-center rounded-xl border border-border px-5 py-3 text-white transition-colors duration-200 hover:border-accent/50 sm:w-auto'
            }
            style={{ animationDelay: `${120 + i * 90}ms` }}
          >
            <span className="text-sm leading-tight">{a.label}</span>
            <span
              className={
                a.primary
                  ? 'mt-0.5 text-[10px] font-normal text-canvas/70'
                  : 'mt-0.5 text-[10px] font-normal text-muted'
              }
            >
              {a.sub}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
