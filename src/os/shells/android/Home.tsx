'use client';

import React from 'react';
import { AppId } from '../../../lib/constants';
import { PixelAdaptiveIcon } from './PixelAdaptiveIcon';
import { usePrefsStore } from '../../../store/prefs';

interface HomeProps {
  onOpenApp: (id: AppId, originRect?: DOMRect) => void;
  onOpenSearch: () => void;
  onOpenDrawer: () => void;
  onOpenRecents?: () => void;
}

interface AppItem {
  id: AppId;
  label: string;
}

/* Deduplicated Home Grid: none of the Dock apps are repeated here */
const MAIN_APPS: AppItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
  { id: 'terminal', label: 'Linux' },
  { id: 'pinball', label: 'Pinball' },
  { id: 'snaxia', label: 'Snaxia' },
  { id: 'taskmanager', label: 'System' },
];

const DOCK_APPS: AppItem[] = [
  { id: 'contact', label: 'Contact' },
  { id: 'androidstudio', label: 'Play Store' },
  { id: 'projects', label: 'Chrome' },
  { id: 'settings', label: 'Settings' },
];

const GoogleGLogo: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.615 24 12.255 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.64 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

export const Home: React.FC<HomeProps> = ({
  onOpenApp,
  onOpenSearch,
  onOpenDrawer,
  onOpenRecents,
}) => {
  const themedIcons = usePrefsStore((s) => s.themedIcons);
  const language = usePrefsStore((s) => s.language);

  const handleLaunch = (id: AppId, e?: React.MouseEvent) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate?.(8);
    }
    const rect = e?.currentTarget?.getBoundingClientRect();
    onOpenApp(id, rect);
  };

  const now = new Date();
  const dateStr = now.toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  return (
    <div className="relative z-10 flex-1 flex flex-col justify-between w-full px-5 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none overflow-y-auto scrollbar-none text-[var(--m3-on-surface)]">
      {/* 1. Pixel At a Glance & M3 Expressive Profile Widget */}
      <div className="flex flex-col gap-3.5 mt-1">
        <div className="px-1">
          <p className="text-[24px] font-medium tracking-tight leading-snug">
            {dateStr}
          </p>
          <div className="flex items-center gap-2 mt-0.5 text-xs text-[var(--m3-on-surface-variant)]">
            <span className="material-symbols-rounded text-[17px] text-[#FDD663]">
              partly_cloudy_day
            </span>
            <span>29°C · Surakarta</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--m3-tertiary-container)] text-[var(--m3-on-tertiary-container)] text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              {language === 'id' ? 'Tersedia bekerja' : 'Open to work'}
            </span>
          </div>
        </div>

        {/* M3 Expressive Profile Widget with Official Cookie/Scallop Avatar */}
        <div className="p-4 rounded-[28px] bg-[var(--m3-surface-container)]/88 backdrop-blur-md shadow-xs">
          <div className="flex items-center gap-3.5">
            <div className="relative w-13 h-13 shrink-0 flex items-center justify-center">
              <img
                src="/profile.jpeg"
                alt="Rado Situmorang"
                className="w-13 h-13 object-cover m3-shape-cookie"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-semibold truncate leading-tight text-[var(--m3-on-surface)]">
                Rado Nelson Dela Sadrak S.
              </h1>
              <p className="text-xs text-[var(--m3-primary)] font-medium mt-0.5 truncate">
                Mobile Developer
              </p>
              <p className="text-[11px] text-[var(--m3-on-surface-variant)] mt-0.5 truncate">
                Informatics — UNS
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3.5">
            <button
              onClick={(e) => handleLaunch('contact', e)}
              className="flex items-center justify-center gap-2 h-9 rounded-full bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-xs font-semibold active:scale-95 transition-transform cursor-pointer"
            >
              <span className="material-symbols-rounded text-[17px]">send</span>
              {language === 'id' ? 'Hubungi Saya' : 'Contact Me'}
            </button>
            <button
              onClick={(e) => handleLaunch('resume', e)}
              className="flex items-center justify-center gap-2 h-9 rounded-full bg-[var(--m3-surface-container-high)] text-[var(--m3-on-surface)] text-xs font-semibold active:scale-95 transition-transform cursor-pointer"
            >
              <span className="material-symbols-rounded text-[17px]">description</span>
              {language === 'id' ? 'Lihat CV' : 'View CV'}
            </button>
          </div>
        </div>
      </div>

      {/* 2. App Icons Grid + Page Indicator + Dock + Pixel Search Bar */}
      <div className="flex flex-col gap-3 mt-auto pt-2">
        <div className="grid grid-cols-4 gap-y-3.5 gap-x-2 justify-items-center">
          {MAIN_APPS.map((app, idx) => (
            <button
              key={app.id}
              onClick={(e) => handleLaunch(app.id, e)}
              className="pixel-app-item group flex flex-col items-center gap-1 focus:outline-none cursor-pointer"
              style={{ '--i': idx } as React.CSSProperties}
            >
              <div className="pixel-icon-target transition-transform duration-150">
                <PixelAdaptiveIcon id={app.id} themed={themedIcons} size={54} />
              </div>
              <span className="text-[11px] font-medium text-[var(--m3-on-surface)] tracking-tight truncate max-w-[68px]">
                {app.label}
              </span>
            </button>
          ))}
        </div>

        {/* Page Indicator Dots + Tap to open App Drawer */}
        <button
          onClick={onOpenDrawer}
          className="flex items-center justify-center gap-1.5 py-1 mx-auto cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
          title="Open App Drawer (or swipe up)"
          aria-label="Open App Drawer"
        >
          <span className="w-4 h-1.5 rounded-full bg-[var(--m3-on-surface)]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--m3-on-surface)]/40" />
        </button>

        {/* Dock Apps (Hotseat — zero duplicates from grid above) */}
        <div className="grid grid-cols-4 gap-2 justify-items-center">
          {DOCK_APPS.map((app, idx) => (
            <button
              key={`dock-${app.id}`}
              onClick={(e) => handleLaunch(app.id, e)}
              className="pixel-app-item group focus:outline-none cursor-pointer"
              style={{ '--i': idx + 8 } as React.CSSProperties}
              aria-label={app.label}
            >
              <div className="pixel-icon-target transition-transform duration-150">
                <PixelAdaptiveIcon id={app.id} themed={themedIcons} size={54} />
              </div>
            </button>
          ))}
        </div>

        {/* Official Pixel Bottom Search Bar with SVG Google G */}
        <div
          onClick={onOpenSearch}
          className="flex items-center justify-between h-[48px] px-4 rounded-full bg-[var(--m3-surface-container-high)]/95 backdrop-blur-md shadow-xs cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <GoogleGLogo />
            <span className="text-xs text-[var(--m3-on-surface-variant)] truncate">
              {language === 'id' ? 'Cari aplikasi, game & project...' : 'Search apps, projects & more'}
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-[var(--m3-on-surface-variant)] shrink-0">
            <span className="material-symbols-rounded text-[20px]">mic</span>
            <span className="material-symbols-rounded text-[20px]">center_focus_strong</span>
          </div>
        </div>

        {/* Bottom Gesture Pill */}
        <div
          className="flex justify-center pb-0.5 cursor-pointer"
          onClick={onOpenRecents}
          title="Recents App Switcher"
        >
          <div className="w-28 h-1 rounded-full bg-[var(--m3-on-surface)]/55 hover:bg-[var(--m3-on-surface)]/85 transition-colors" />
        </div>
      </div>
    </div>
  );
};
