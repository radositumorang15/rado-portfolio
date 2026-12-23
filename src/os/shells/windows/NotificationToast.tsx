'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, X, ArrowRight } from 'lucide-react';
import { useWindowsStore } from '../../../store/windows';
import { useNotchStore } from '../../notch/notchStore';
import { playWindowsSound } from '../../../lib/audio';

export const NotificationToast: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(false);
  const openWindow = useWindowsStore((s) => s.openWindow);
  const currentEvent = useNotchStore((s) => s.currentEvent);
  const dismissNotch = useNotchStore((s) => s.dismiss);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('rn_toast_dismissed');
    if (dismissed) return;

    const timer = setTimeout(() => {
      setShowWelcome(true);
      playWindowsSound('notify');
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  // Auto-dismiss dynamic system toast events on Windows 11
  useEffect(() => {
    if (!currentEvent) return;
    const timer = setTimeout(() => {
      dismissNotch();
    }, currentEvent.duration || 4000);
    return () => clearTimeout(timer);
  }, [currentEvent, dismissNotch]);

  const handleDismissWelcome = () => {
    setShowWelcome(false);
    sessionStorage.setItem('rn_toast_dismissed', 'true');
  };

  const handleOpenProjects = () => {
    handleDismissWelcome();
    playWindowsSound('open');
    openWindow('projects');
  };

  if (!showWelcome && !currentEvent) return null;

  return (
    <div className="fixed bottom-14 right-4 z-[1350] flex flex-col gap-2.5 w-[340px] max-w-[calc(100vw-2rem)] select-none pointer-events-auto">
      {/* Live System Toast (Replaces macOS Notch on Windows 11) */}
      {currentEvent && (
        <aside
          role="status"
          aria-live="polite"
          className="win-acrylic p-3.5 rounded-[8px] animate-win11-open"
        >
          <div className="flex items-center justify-between pb-1.5 text-[11px] text-[var(--win-text-tertiary)]">
            <span className="font-normal">Windows System</span>
            <button
              onClick={dismissNotch}
              className="p-1 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-secondary)] cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X size={12} />
            </button>
          </div>
          <p className="text-xs font-semibold text-[var(--win-text-primary)] leading-snug">
            {currentEvent.title}
          </p>
          {currentEvent.subtitle && (
            <p className="text-[11px] text-[var(--win-text-secondary)] mt-0.5 truncate">
              {currentEvent.subtitle}
            </p>
          )}
        </aside>
      )}

      {/* Welcome Portfolio Toast */}
      {showWelcome && (
        <aside
          role="status"
          aria-live="polite"
          className="win-acrylic p-3.5 rounded-[8px] animate-win11-open"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[var(--win-divider-stroke)] text-[11px] text-[var(--win-text-secondary)]">
            <div className="flex items-center gap-1.5">
              <div
                className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-semibold"
                style={{
                  backgroundColor: 'var(--win-accent-default)',
                  color: 'var(--win-text-on-accent)',
                }}
              >
                RN
              </div>
              <span>RadoOS Portfolio</span>
              <span>•</span>
              <span>Just now</span>
            </div>
            <button
              onClick={handleDismissWelcome}
              className="p-1 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-secondary)] transition-colors cursor-pointer"
              title="Close notification"
              aria-label="Close notification"
            >
              <X size={12} />
            </button>
          </div>

          <div className="mt-2.5 flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-[4px] flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--win-accent-default)',
                color: 'var(--win-text-on-accent)',
              }}
            >
              <Sparkles size={17} />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[var(--win-text-primary)] leading-tight">
                Welcome to my Windows 11 portfolio
              </h4>
              <p className="text-[11px] text-[var(--win-text-secondary)] mt-1 leading-relaxed">
                Explore projects in File Explorer, try Snap Layouts, or switch themes in Quick Settings.
              </p>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[var(--win-divider-stroke)] flex items-center justify-end gap-2">
            <button
              onClick={handleDismissWelcome}
              className="win-control px-3 py-1.5 text-[11px] cursor-pointer"
            >
              Dismiss
            </button>
            <button
              onClick={handleOpenProjects}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[11px] font-semibold transition-opacity hover:opacity-90 cursor-pointer"
              style={{
                backgroundColor: 'var(--win-accent-default)',
                color: 'var(--win-text-on-accent)',
              }}
            >
              <span>Open Projects</span>
              <ArrowRight size={12} />
            </button>
          </div>
        </aside>
      )}
    </div>
  );
};
