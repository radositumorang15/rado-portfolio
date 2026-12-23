'use client';

import React, { useState, useMemo } from 'react';
import { AppId } from '../../../lib/constants';
import { PixelAdaptiveIcon } from './PixelAdaptiveIcon';
import { usePrefsStore } from '../../../store/prefs';
import { projectsData } from '../../../data/projects';

interface AppDrawerProps {
  isOpen: boolean;
  initialFocusSearch?: boolean;
  onClose: () => void;
  onOpenApp: (id: AppId, rect?: DOMRect) => void;
}

const ALL_PIXEL_APPS: { id: AppId; label: string; keywords: string }[] = [
  { id: 'about', label: 'About', keywords: 'profile bio me info' },
  { id: 'projects', label: 'Chrome', keywords: 'projects web browser portfolio' },
  { id: 'contact', label: 'Contact', keywords: 'mail message email hire' },
  { id: 'experience', label: 'Experience', keywords: 'work career job internship' },
  { id: 'terminal', label: 'Linux', keywords: 'terminal shell cli console' },
  { id: 'pinball', label: 'Pinball', keywords: 'game arcade' },
  { id: 'androidstudio', label: 'Play Store', keywords: 'mobile android apps apk' },
  { id: 'resume', label: 'Resume', keywords: 'cv pdf download' },
  { id: 'settings', label: 'Settings', keywords: 'theme wallpaper style dark light' },
  { id: 'skills', label: 'Skills', keywords: 'tech stack kotlin flutter react' },
  { id: 'snaxia', label: 'Snaxia', keywords: 'game snake arcade' },
  { id: 'taskmanager', label: 'System', keywords: 'monitor cpu memory tasks' },
];

const SUGGESTED_IDS: AppId[] = ['projects', 'androidstudio', 'about', 'settings'];

export const AppDrawer: React.FC<AppDrawerProps> = ({
  isOpen,
  initialFocusSearch = false,
  onClose,
  onOpenApp,
}) => {
  const themedIcons = usePrefsStore((s) => s.themedIcons);
  const language = usePrefsStore((s) => s.language);
  const resolvedTheme = usePrefsStore((s) => s.resolvedTheme);
  const setTheme = usePrefsStore((s) => s.setTheme);
  const setShell = usePrefsStore((s) => s.setShell);

  const [query, setQuery] = useState('');

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_PIXEL_APPS;
    return ALL_PIXEL_APPS.filter(
      (a) => a.label.toLowerCase().includes(q) || a.keywords.includes(q)
    );
  }, [query]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return projectsData.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isOpen) return null;

  const launch = (id: AppId, e?: React.MouseEvent) => {
    const rect = e?.currentTarget?.getBoundingClientRect();
    setQuery('');
    onClose();
    onOpenApp(id, rect);
  };

  return (
    <div
      className="m3-live-blur absolute inset-0 z-40 flex flex-col pt-10 pb-[max(0.9rem,env(safe-area-inset-bottom))] px-4 animate-m3-drawer select-none overflow-hidden"
      onClick={onClose}
    >
      <div
        className="flex flex-col gap-4 flex-1 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Grab Handle */}
        <div
          onClick={onClose}
          className="flex justify-center -mt-1 pb-0.5 cursor-pointer"
          title="Close App Drawer"
        >
          <div className="w-10 h-1 rounded-full bg-[var(--m3-on-surface-variant)]/45" />
        </div>

        {/* Pixel Universal Search Bar */}
        <div className="flex items-center gap-2.5 h-12 px-4 rounded-full bg-[var(--m3-surface-container-highest)] text-[var(--m3-on-surface)] shadow-xs shrink-0">
          <span className="material-symbols-rounded text-[20px] text-[var(--m3-on-surface-variant)]">
            search
          </span>
          <input
            type="text"
            autoFocus={initialFocusSearch}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === 'id' ? 'Cari aplikasi, project & lainnya' : 'Search your phone and more'
            }
            className="flex-1 bg-transparent border-none outline-none text-sm text-[var(--m3-on-surface)] placeholder:text-[var(--m3-on-surface-variant)]"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[var(--m3-surface-container-high)] cursor-pointer"
              aria-label="Clear search"
            >
              <span className="material-symbols-rounded text-[18px]">close</span>
            </button>
          ) : (
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[var(--m3-surface-container-high)] cursor-pointer"
              aria-label="Close drawer"
            >
              <span className="material-symbols-rounded text-[18px]">keyboard_arrow_down</span>
            </button>
          )}
        </div>

        {/* Scrollable Drawer Content */}
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-4 pr-0.5">
          {/* Suggested Apps Row (when not searching) */}
          {!query && (
            <div className="p-3.5 rounded-[24px] bg-[var(--m3-surface-container)]/85">
              <p className="text-[11px] font-semibold text-[var(--m3-on-surface-variant)] px-1 mb-2.5">
                {language === 'id' ? 'Disarankan' : 'Suggested'}
              </p>
              <div className="grid grid-cols-4 gap-2 justify-items-center">
                {SUGGESTED_IDS.map((id) => {
                  const item = ALL_PIXEL_APPS.find((a) => a.id === id)!;
                  return (
                    <button
                      key={`sug-${id}`}
                      onClick={(e) => launch(id, e)}
                      className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
                    >
                      <PixelAdaptiveIcon id={id} themed={themedIcons} size={48} />
                      <span className="text-[11px] font-medium text-[var(--m3-on-surface)] truncate max-w-[66px]">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* All Apps Grid */}
          <div>
            {!query && (
              <p className="text-[11px] font-semibold text-[var(--m3-on-surface-variant)] px-2 mb-2.5">
                {language === 'id' ? 'Semua aplikasi' : 'All apps'}
              </p>
            )}
            {filteredApps.length > 0 ? (
              <div className="grid grid-cols-4 gap-y-4 gap-x-2 justify-items-center">
                {filteredApps.map((app) => (
                  <button
                    key={app.id}
                    onClick={(e) => launch(app.id, e)}
                    className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
                  >
                    <PixelAdaptiveIcon id={app.id} themed={themedIcons} size={50} />
                    <span className="text-[11px] font-medium text-[var(--m3-on-surface)] truncate max-w-[68px]">
                      {app.label}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-center text-[var(--m3-on-surface-variant)] py-4">
                {language === 'id' ? 'Tidak ada aplikasi cocok' : 'No matching apps'}
              </p>
            )}
          </div>

          {/* Matching Projects (Universal Search Results) */}
          {filteredProjects.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <p className="text-[11px] font-semibold text-[var(--m3-primary)] px-2">
                {language === 'id' ? 'Hasil Project' : 'Projects'}
              </p>
              <div className="flex flex-col gap-1">
                {filteredProjects.map((p, idx) => (
                  <button
                    key={p.slug}
                    onClick={() => launch('projects')}
                    className={`p-3 bg-[var(--m3-surface-container)] hover:bg-[var(--m3-surface-container-high)] text-left flex items-center justify-between cursor-pointer transition-colors ${
                      filteredProjects.length === 1
                        ? 'm3-card-single'
                        : idx === 0
                        ? 'm3-card-stack-top'
                        : idx === filteredProjects.length - 1
                        ? 'm3-card-stack-bottom'
                        : 'm3-card-stack-mid'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--m3-on-surface)] truncate">
                        {p.title}
                      </p>
                      <p className="text-[11px] text-[var(--m3-on-surface-variant)] truncate">
                        {p.stack.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <span className="material-symbols-rounded text-[18px] text-[var(--m3-primary)] shrink-0">
                      open_in_new
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions Chips */}
          <div className="flex flex-wrap gap-2 px-1 pb-2">
            <button
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--m3-surface-container-high)] text-xs font-medium text-[var(--m3-on-surface)] cursor-pointer active:scale-95 transition-transform"
            >
              <span className="material-symbols-rounded text-[16px]">
                {resolvedTheme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
              <span>{resolvedTheme === 'dark' ? 'Light theme' : 'Dark theme'}</span>
            </button>
            <button
              onClick={() => {
                onClose();
                setShell('windows');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--m3-secondary-container)] text-xs font-medium text-[var(--m3-on-secondary-container)] cursor-pointer active:scale-95 transition-transform"
            >
              <span className="material-symbols-rounded text-[16px]">desktop_windows</span>
              <span>Windows 11</span>
            </button>
          </div>
        </div>

        {/* Gesture Pill */}
        <div
          className="flex justify-center pt-1 cursor-pointer shrink-0"
          onClick={onClose}
          title="Back to Home"
        >
          <div className="w-28 h-1 rounded-full bg-[var(--m3-on-surface)]/50" />
        </div>
      </div>
    </div>
  );
};
