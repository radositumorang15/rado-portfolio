'use client';

import React from 'react';
import { Moon, Sun, Monitor, Smartphone, Globe, Layout, Palette as PaletteIcon, Sliders } from 'lucide-react';
import { ACCENT_PRESETS } from '../../lib/colors';

interface SettingsViewProps {
  theme: 'system' | 'light' | 'dark';
  shell: 'auto' | 'windows' | 'android';
  language: 'en' | 'id';
  accent?: string;
  reduceMotion: boolean;
  dockAutoHide: boolean;
  onThemeChange?: (t: 'system' | 'light' | 'dark') => void;
  onShellChange?: (s: 'auto' | 'windows' | 'android') => void;
  onLanguageChange?: (l: 'en' | 'id') => void;
  onAccentChange?: (a: string) => void;
  onReduceMotionChange?: (rm: boolean) => void;
  onDockAutoHideChange?: (ah: boolean) => void;
}

const WinToggleSwitch: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}> = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`relative w-10 h-5 rounded-full border transition-colors flex items-center px-[3px] cursor-pointer shrink-0 ${
      checked
        ? 'border-transparent justify-end'
        : 'bg-transparent border-[var(--win-text-secondary)] hover:bg-[var(--win-subtle-fill-hover)] justify-start'
    }`}
    style={checked ? { backgroundColor: 'var(--win-accent-default)' } : undefined}
  >
    <span
      className="w-3 h-3 rounded-full transition-transform"
      style={{
        backgroundColor: checked ? 'var(--win-text-on-accent)' : 'var(--win-text-secondary)',
      }}
    />
  </button>
);

export const SettingsView: React.FC<SettingsViewProps> = ({
  theme,
  shell,
  language,
  accent = 'blue',
  reduceMotion,
  dockAutoHide,
  onThemeChange,
  onShellChange,
  onLanguageChange,
  onAccentChange,
  onReduceMotionChange,
  onDockAutoHideChange,
}) => {
  return (
    <div className="flex h-full w-full text-[var(--win-text-primary)]">
      {/* WinUI 3 Settings Left Navigation Pane */}
      <aside className="w-52 p-3 hidden md:flex flex-col gap-1 shrink-0">
        <div className="px-2.5 py-2 text-xs font-semibold text-[var(--win-text-secondary)]">
          Settings
        </div>
        <button className="relative flex items-center gap-2.5 h-9 px-3 rounded-[4px] text-xs bg-[var(--win-subtle-fill-hover)] font-semibold text-[var(--win-text-primary)] text-left cursor-pointer">
          <span
            className="absolute left-0 w-[3px] h-4 rounded-full"
            style={{ backgroundColor: 'var(--win-accent-default)' }}
          />
          <PaletteIcon size={14} style={{ color: 'var(--win-accent-default)' }} />
          <span>Personalization</span>
        </button>
        <div className="flex items-center gap-2.5 h-9 px-3 rounded-[4px] text-xs text-[var(--win-text-secondary)]">
          <Sliders size={14} />
          <span>System &amp; Shell</span>
        </div>
      </aside>

      {/* Main Content Layer */}
      <main className="flex-1 bg-[var(--win-layer-bg)] md:rounded-tl-[8px] border-t md:border-l border-[var(--win-card-stroke-default)] p-6 overflow-y-auto">
        <div className="max-w-2xl flex flex-col gap-3">
          <div className="mb-2">
            <h1 className="text-xl font-semibold text-[var(--win-text-primary)]">Personalization</h1>
            <p className="text-xs text-[var(--win-text-secondary)] mt-0.5">
              Configure Windows 11 &amp; Android 16 theme, accent color, and accessibility preferences
            </p>
          </div>

          {/* Theme */}
          <div className="win-card p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xs font-semibold text-[var(--win-text-primary)]">Choose your mode</h2>
                <p className="text-[11px] text-[var(--win-text-secondary)]">Switch between Light, Dark, or System default</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['system', 'light', 'dark'] as const).map((t) => {
                const active = theme === t;
                return (
                  <button
                    key={t}
                    onClick={() => onThemeChange?.(t)}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-[4px] text-xs capitalize border transition-colors cursor-pointer ${
                      active
                        ? 'border-transparent font-semibold'
                        : 'win-control'
                    }`}
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--win-accent-default)',
                            color: 'var(--win-text-on-accent)',
                          }
                        : undefined
                    }
                  >
                    {t === 'light' ? <Sun size={14} /> : t === 'dark' ? <Moon size={14} /> : <Monitor size={14} />}
                    <span>{t}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accent Color Palette */}
          <div className="win-card p-4 flex flex-col gap-3">
            <div>
              <h2 className="text-xs font-semibold text-[var(--win-text-primary)]">Accent color</h2>
              <p className="text-[11px] text-[var(--win-text-secondary)]">
                Updates Windows 11 Fluent accent &amp; Android 16 Material You Monet palette
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {ACCENT_PRESETS.map((c) => {
                const active = accent === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => onAccentChange?.(c.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-[4px] text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--win-accent-default)] bg-[var(--win-accent-soft)] font-semibold text-[var(--win-text-primary)]'
                        : 'win-control'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: c.seed }} />
                    <span>{c.androidLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* OS Shell Metaphor */}
          <div className="win-card p-4 flex flex-col gap-3">
            <div>
              <h2 className="text-xs font-semibold text-[var(--win-text-primary)]">Operating system shell</h2>
              <p className="text-[11px] text-[var(--win-text-secondary)]">
                Auto adapts by viewport width (&gt;= 1024px Windows 11, &lt; 1024px Android 16)
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['auto', 'windows', 'android'] as const).map((s) => {
                const active = shell === s;
                return (
                  <button
                    key={s}
                    onClick={() => onShellChange?.(s)}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-[4px] text-xs border transition-colors cursor-pointer ${
                      active ? 'border-transparent font-semibold' : 'win-control'
                    }`}
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--win-accent-default)',
                            color: 'var(--win-text-on-accent)',
                          }
                        : undefined
                    }
                  >
                    {s === 'android' ? <Smartphone size={14} /> : <Layout size={14} />}
                    <span>{s === 'auto' ? 'Auto' : s === 'windows' ? 'Windows 11' : 'Android 16'}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language */}
          <div className="win-card p-4 flex flex-col gap-3">
            <h2 className="text-xs font-semibold text-[var(--win-text-primary)]">Display language</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'en' as const, label: 'English (United States)' },
                { id: 'id' as const, label: 'Bahasa Indonesia' },
              ].map((l) => {
                const active = language === l.id;
                return (
                  <button
                    key={l.id}
                    onClick={() => onLanguageChange?.(l.id)}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-[4px] text-xs border transition-colors cursor-pointer ${
                      active ? 'border-transparent font-semibold' : 'win-control'
                    }`}
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--win-accent-default)',
                            color: 'var(--win-text-on-accent)',
                          }
                        : undefined
                    }
                  >
                    <Globe size={14} />
                    <span>{l.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* WinUI 3 ToggleSwitch Rows */}
          <div className="win-card p-4 flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-semibold text-[var(--win-text-primary)]">Animation effects</h3>
                <p className="text-[11px] text-[var(--win-text-secondary)]">Reduce motion for instant transitions</p>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-xs text-[var(--win-text-secondary)]">{reduceMotion ? 'Reduced' : 'On'}</span>
                <WinToggleSwitch
                  checked={reduceMotion}
                  onChange={(v) => onReduceMotionChange?.(v)}
                  label="Reduce motion"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-3 border-t border-[var(--win-divider-stroke)]">
              <div>
                <h3 className="text-xs font-semibold text-[var(--win-text-primary)]">Automatically hide the taskbar</h3>
                <p className="text-[11px] text-[var(--win-text-secondary)]">Hide taskbar when a window is maximized</p>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-xs text-[var(--win-text-secondary)]">{dockAutoHide ? 'On' : 'Off'}</span>
                <WinToggleSwitch
                  checked={dockAutoHide}
                  onChange={(v) => onDockAutoHideChange?.(v)}
                  label="Auto hide taskbar"
                />
              </div>
            </div>
          </div>

          {/* Classic View link */}
          <div className="win-card p-4 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xs font-semibold text-[var(--win-text-primary)]">Standard portfolio view</h3>
              <p className="text-[11px] text-[var(--win-text-secondary)]">
                Access all CV information in a classic single-page layout
              </p>
            </div>
            <a href="/classic" className="win-control px-4 py-1.5 text-xs shrink-0">
              Open classic view
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};
