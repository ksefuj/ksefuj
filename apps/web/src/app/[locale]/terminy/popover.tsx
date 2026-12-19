"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface PopoverProps {
  /** Accessible name of the dialog. */
  title: string;
  closeLabel: string;
  /** Classes for the trigger button. */
  triggerClassName: string;
  trigger: ReactNode;
  /** Desktop panel width. */
  panelClassName?: string;
  onOpenChange?: (open: boolean) => void;
  children: (close: () => void) => ReactNode;
}

/**
 * A small dependency-free popover: anchored under its trigger on desktop, a bottom sheet on mobile.
 * Esc and outside click close it, Tab stays inside, and focus returns to the trigger.
 */
export function Popover({
  title,
  closeLabel,
  triggerClassName,
  trigger,
  panelClassName,
  onOpenChange,
  children,
}: PopoverProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [flip, setFlip] = useState(false);

  // Collision handling (desktop): if the panel would pass the page container or the viewport on the
  // right, align its right edge with the trigger's instead.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!open) {
      setFlip(false);
      return;
    }
    if (!panel || !window.matchMedia("(min-width: 768px)").matches) {
      return;
    }
    const boundary = triggerRef.current?.closest("[data-popover-boundary]");
    const limit = Math.min(
      window.innerWidth - 16,
      boundary ? boundary.getBoundingClientRect().right : Infinity,
    );
    setFlip(panel.getBoundingClientRect().right > limit + 0.5);
  }, [open]);

  const change = useCallback(
    (next: boolean) => {
      setOpen(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );

  const close = useCallback(() => {
    change(false);
    triggerRef.current?.focus();
  }, [change]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        close();
        return;
      }
      if (event.key !== "Tab" || !panel) {
        return;
      }
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!panel.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => change(!open)}
        className={triggerClassName}
      >
        {trigger}
      </button>
      {open && (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-slate-900/10 md:bg-transparent"
            onClick={close}
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cn(
              "z-50 overflow-y-auto border border-slate-200 bg-white p-5 shadow-lg",
              "fixed inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl pb-8",
              "md:absolute md:inset-x-auto md:bottom-auto md:right-0 md:top-full md:mt-2 md:max-h-[70vh] md:rounded-2xl md:pb-5",
              panelClassName,
              flip && "md:left-auto md:right-0",
            )}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id={titleId} className="text-base font-bold text-slate-900">
                {title}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label={closeLabel}
                className="-mr-1 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-300"
              >
                <svg
                  viewBox="0 0 20 20"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              </button>
            </div>
            {children(close)}
          </div>
        </>
      )}
    </div>
  );
}
