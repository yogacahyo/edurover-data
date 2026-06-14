'use client';

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { DrawerProps } from '@/types/components';

export default function Drawer({
  isOpen,
  onClose,
  position = 'left',
  children,
  title,
}: DrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  // Track the element that had focus before the drawer opened so we can
  // restore it on close.
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  // Focus management: move focus into the drawer when it opens, restore when
  // it closes.
  useEffect(() => {
    if (isOpen) {
      // Remember who had focus before we opened.
      previousFocusRef.current = document.activeElement as HTMLElement;
      // Move focus to the close button (first interactive element in the header).
      closeButtonRef.current?.focus();
    } else {
      // Return focus to the triggering element when the drawer closes.
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  const titleId = title ? 'drawer-title' : undefined;

  // Always render the panel so the slide-in animation is visible.  Visibility
  // is controlled via opacity and pointer-events on the backdrop and via
  // translate-x on the panel itself.
  return (
    <div
      className={cn(
        'fixed inset-0 z-50',
        // When closed, remove the element from the pointer/keyboard flow
        // entirely so it doesn't capture events in the background.
        isOpen ? '' : 'pointer-events-none'
      )}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        className={cn(
          'absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={!titleId ? (title || 'Drawer') : undefined}
        aria-labelledby={titleId}
        className={cn(
          'absolute top-0 bottom-0 w-[300px] max-w-[85vw] bg-white shadow-2xl',
          'flex flex-col transition-transform duration-300 ease-out',
          position === 'left' ? 'left-0' : 'right-0',
          isOpen
            ? 'translate-x-0'
            : position === 'left'
              ? '-translate-x-full'
              : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          {title && (
            <h2 id={titleId} className="text-lg font-semibold text-slate-900">
              {title}
            </h2>
          )}
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors ml-auto"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5 text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
