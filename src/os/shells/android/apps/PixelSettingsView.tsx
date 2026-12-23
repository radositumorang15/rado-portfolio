'use client';

import React from 'react';
import { usePrefsStore } from '../../../../store/prefs';
import { ACCENT_PRESETS } from '../../../../lib/colors';
import { PixelAdaptiveIcon } from '../PixelAdaptiveIcon';
import { notch } from '../../../notch';

export const PixelSettingsView: React.FC = () => {
  const theme = usePrefsStore((s) => s.theme);
  const setTheme = usePrefsStore((s) => s.setTheme);
  const language = usePrefsStore((s) => s.language);
  const setLanguage = usePrefsStore((s) => s.setLanguage);
  const accent = usePrefsStore((s) => s.accent);
  const setAccent = usePrefsStore((s) => s.setAccent);
  const themedIcons = usePrefsStore((s) => s.themedIcons);
  const setThemedIcons = usePrefsStore((s) => s.setThemedIcons);
  const setShell = usePrefsStore((s) => s.setShell);

  const handleToggleThemedIcons = () => {
    const next = !themedIcons;
    setThemedIcons(next);
    notch.show({
      title: 'Wallpaper & Style',
      subtitle: next ? 'Themed Icons enabled' : 'Default Adaptive Icons enabled',
    });
  };

  return (
    <div className="flex flex-col gap-5 p-4 pb-16 text-[var(--m3-on-surface)]">
      {/* 1. WALLPAPER & STYLE PREVIEW CARD */}
      <div className="p-4 rounded-[28px] bg-[var(--m3-surface-container)] flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--m3-primary)]">
            Wallpaper &amp; style
          </span>
          <span className="text-[11px] text-[var(--m3-on-surface-variant)]">Android 16 M3E</span>
        </div>

        {/* Live Icon Style Preview */}
        <div className="p-3.5 rounded-[20px] bg-[var(--m3-surface-container-high)] flex items-center justify-around">
          <div className="flex flex-col items-center gap-1.5">
            <PixelAdaptiveIcon id="about" themed={themedIcons} size={42} />
            <span className="text-[10px] text-[var(--m3-on-surface-variant)]">About</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <PixelAdaptiveIcon id="projects" themed={themedIcons} size={42} />
            <span className="text-[10px] text-[var(--m3-on-surface-variant)]">Chrome</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <PixelAdaptiveIcon id="skills" themed={themedIcons} size={42} />
            <span className="text-[10px] text-[var(--m3-on-surface-variant)]">Skills</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <PixelAdaptiveIcon id="contact" themed={themedIcons} size={42} />
            <span className="text-[10px] text-[var(--m3-on-surface-variant)]">Contact</span>
          </div>
        </div>

        {/* THEMED ICONS SWITCH ROW (Official Material 3 Switch with Checkmark & Outline) */}
        <button
          type="button"
          role="switch"
          aria-checked={themedIcons}
          onClick={handleToggleThemedIcons}
          className="w-full p-3.5 rounded-[20px] bg-[var(--m3-surface-container-high)] hover:bg-[var(--m3-surface-container-highest)] cursor-pointer transition-colors flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-rounded text-[22px] text-[var(--m3-primary)]">
              {themedIcons ? 'palette' : 'lens'}
            </span>
            <div>
              <p className="text-xs font-semibold">Themed icons</p>
              <p className="text-[11px] text-[var(--m3-on-surface-variant)]">
                {themedIcons ? 'Monet monochrome dynamic color' : 'Full-color adaptive icons'}
              </p>
            </div>
          </div>

          {/* Official Material 3 Expressive Switch */}
          <div
            className={`w-[52px] h-8 rounded-full px-1 flex items-center transition-all shrink-0 ${
              themedIcons
                ? 'bg-[var(--m3-primary)] justify-end'
                : 'bg-[var(--m3-surface-container-highest)] border-2 border-[var(--m3-outline)] justify-start'
            }`}
          >
            <div
              className={`rounded-full flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.42,1.67,0.21,0.90)] ${
                themedIcons
                  ? 'w-6 h-6 bg-[var(--m3-on-primary)] text-[var(--m3-primary)] shadow-xs'
                  : 'w-4 h-4 ml-0.5 bg-[var(--m3-outline)]'
              }`}
            >
              {themedIcons && (
                <span className="material-symbols-rounded text-[15px] font-bold">check</span>
              )}
            </div>
          </div>
        </button>
      </div>

      {/* 2. DYNAMIC COLOR PALETTE (REAL MONET SEED EXTRACTION) */}
      <section className="flex flex-col gap-2">
        <h3 className="px-2 text-xs font-semibold uppercase tracking-wider text-[var(--m3-primary)]">
          Wallpaper &amp; Monet colors
        </h3>
        <div className="p-4 rounded-[24px] bg-[var(--m3-surface-container)] flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {ACCENT_PRESETS.map((c) => {
              const active = accent === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setAccent(c.id)}
                  className={`flex items-center gap-1.5 px-2 py-2 rounded-full border text-[11px] font-medium transition-all cursor-pointer active:scale-95 ${
                    active
                      ? 'border-[var(--m3-primary)] bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] font-semibold'
                      : 'border-transparent bg-[var(--m3-surface-container-high)] text-[var(--m3-on-surface-variant)] hover:bg-[var(--m3-surface-container-highest)]'
                  }`}
                >
                  {/* Monet 2-tone circle preview */}
                  <span
                    className="w-4 h-4 rounded-full shrink-0 overflow-hidden flex flex-col border border-black/15"
                    style={{ backgroundColor: c.seed }}
                  >
                    <span className="h-1/2 w-full" style={{ backgroundColor: c.wallWaves[2] }} />
                    <span className="h-1/2 w-full" style={{ backgroundColor: c.wallWaves[0] }} />
                  </span>
                  <span className="whitespace-nowrap">{c.androidLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SYSTEM APPEARANCE */}
      <section className="flex flex-col gap-2">
        <h3 className="px-2 text-xs font-semibold uppercase tracking-wider text-[var(--m3-primary)]">
          System theme
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {(['system', 'light', 'dark'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs capitalize transition-all cursor-pointer active:scale-95 ${
                theme === t
                  ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)] font-bold shadow-xs'
                  : 'bg-[var(--m3-surface-container)] text-[var(--m3-on-surface-variant)] hover:bg-[var(--m3-surface-container-high)]'
              }`}
            >
              <span className="material-symbols-rounded text-[16px]">
                {t === 'light' ? 'light_mode' : t === 'dark' ? 'dark_mode' : 'settings_brightness'}
              </span>
              <span>{t}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. LANGUAGE & OS SHELL */}
      <section className="flex flex-col gap-2">
        <h3 className="px-2 text-xs font-semibold uppercase tracking-wider text-[var(--m3-primary)]">
          System operations
        </h3>
        <div className="flex flex-col gap-1">
          <div className="m3-card-stack-top p-3.5 bg-[var(--m3-surface-container)] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-rounded text-[20px] text-[var(--m3-primary)]">translate</span>
              <span className="text-xs font-semibold">Language</span>
            </div>
            <div className="flex gap-1">
              {(['en', 'id'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold uppercase transition-all cursor-pointer ${
                    language === l
                      ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                      : 'bg-[var(--m3-surface-container-high)] text-[var(--m3-on-surface-variant)]'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShell('windows')}
            className="m3-card-stack-bottom w-full p-3.5 bg-[var(--m3-surface-container)] hover:bg-[var(--m3-surface-container-high)] cursor-pointer transition-colors flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-rounded text-[20px] text-[var(--m3-primary)]">desktop_windows</span>
              <div>
                <p className="text-xs font-semibold">Switch to Windows 11</p>
                <p className="text-[11px] text-[var(--m3-on-surface-variant)]">Switch desktop shell to Fluent 2</p>
              </div>
            </div>
            <span className="material-symbols-rounded text-[18px] text-[var(--m3-on-surface-variant)]">chevron_right</span>
          </button>
        </div>
      </section>
    </div>
  );
};
