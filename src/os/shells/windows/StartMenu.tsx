'use client';

import React, { useState } from 'react';
import { Search, Power, Lock, Smartphone, Monitor, ExternalLink } from 'lucide-react';
import { useWindowsStore } from '../../../store/windows';
import { usePrefsStore } from '../../../store/prefs';
import { profileData } from '../../../data/profile';
import { notch } from '../../notch';
import { playWindowsSound } from '../../../lib/audio';
import { StartMenuPinned } from './StartMenuPinned';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  onLock?: () => void;
}

export const StartMenu: React.FC<StartMenuProps> = ({
  isOpen,
  onClose,
  onOpenSearch,
  onLock,
}) => {
  const openWindow = useWindowsStore((s) => s.openWindow);
  const focusWindow = useWindowsStore((s) => s.focusWindow);
  const windows = useWindowsStore((s) => s.windows);
  const setShell = usePrefsStore((s) => s.setShell);
  const [showPowerMenu, setShowPowerMenu] = useState(false);

  if (!isOpen) return null;

  const handleOpenLink = (url: string, title: string) => {
    playWindowsSound('click');
    notch.show({ title: `Opening ${title}`, subtitle: url });
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleAntigravityClick = () => {
    playWindowsSound('click');
    notch.show({ title: 'Antigravity IDE', subtitle: 'Agentic Workspace Active' });
    if (!windows.terminal.isOpen) openWindow('terminal');
    else focusWindow('terminal');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex justify-center items-end pb-14 select-none"
      onClick={() => {
        setShowPowerMenu(false);
        onClose();
      }}
    >
      <div
        className="win-acrylic w-[640px] max-h-[84vh] max-w-[95vw] rounded-[8px] flex flex-col justify-between overflow-hidden animate-win11-flyout"
        onClick={(e) => {
          e.stopPropagation();
          if (showPowerMenu) setShowPowerMenu(false);
        }}
      >
        {/* Main Scrollable Start Body */}
        <div className="p-6 pb-4 flex flex-col gap-5 overflow-y-auto">
          {/* Official Windows 11 Search Pill */}
          <button
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex items-center gap-2.5 px-4 h-9 w-full rounded-full bg-[var(--win-input-bg)] hover:bg-[var(--win-control-fill-hover)] border border-[var(--win-control-stroke-default)] cursor-pointer text-xs text-[var(--win-text-secondary)] transition-colors text-left"
          >
            <Search size={14} className="text-[var(--win-text-secondary)] shrink-0" />
            <span>Search for apps, settings, and documents (Ctrl+K)</span>
          </button>

          {/* Pinned & Working All Apps Toggle */}
          <StartMenuPinned
            onClose={onClose}
            onOpenLink={handleOpenLink}
            onAntigravityClick={handleAntigravityClick}
          />

          {/* Recommended Section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-[var(--win-text-primary)]">Recommended</span>
              <button
                onClick={() => {
                  openWindow('projects');
                  onClose();
                }}
                className="px-2 py-0.5 rounded-[4px] text-[11px] bg-[var(--win-control-fill-rest)] hover:bg-[var(--win-control-fill-hover)] border border-[var(--win-control-stroke-default)] text-[var(--win-text-primary)] cursor-pointer"
              >
                More ›
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-left">
              <button
                onClick={() => handleOpenLink('https://github.dev/radositumorang15/rado-portfolio', 'VS Code Web')}
                className="flex items-center gap-2.5 p-2 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] cursor-pointer transition-colors group text-left"
              >
                <img src="/icons/win11/vscode.png" alt="VS Code" className="w-8 h-8 object-contain shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-normal text-[var(--win-text-primary)] truncate">Visual Studio Code</p>
                  <p className="text-[11px] text-[var(--win-text-secondary)] truncate">Recently opened</p>
                </div>
                <ExternalLink size={12} className="text-[var(--win-text-tertiary)] group-hover:text-[var(--win-text-primary)] shrink-0" />
              </button>

              <button
                onClick={() => handleOpenLink(profileData.github, 'GitHub')}
                className="flex items-center gap-2.5 p-2 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] cursor-pointer transition-colors group text-left"
              >
                <img src="/icons/win11/github.png" alt="GitHub" className="w-8 h-8 object-contain shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-normal text-[var(--win-text-primary)] truncate">GitHub Repositories</p>
                  <p className="text-[11px] text-[var(--win-text-secondary)] truncate">radositumorang15</p>
                </div>
                <ExternalLink size={12} className="text-[var(--win-text-tertiary)] group-hover:text-[var(--win-text-primary)] shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Official Windows 11 Separated Footer Bar (Profile Left + Power Menu Right) */}
        <div
          className="relative px-7 h-15 flex items-center justify-between border-t border-[var(--win-divider-stroke)] shrink-0"
          style={{ backgroundColor: 'var(--win-start-footer-bg)' }}
        >
          <button
            onClick={() => {
              openWindow('about');
              onClose();
            }}
            className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] transition-colors cursor-pointer"
          >
            <img
              src="/profile.jpeg"
              alt={profileData.name}
              className="w-8 h-8 rounded-full object-cover border border-[var(--win-control-stroke-secondary)] shrink-0"
            />
            <span className="text-xs font-normal text-[var(--win-text-primary)]">
              {profileData.name}
            </span>
          </button>

          <div className="relative">
            {showPowerMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="win-acrylic absolute bottom-11 right-0 w-48 p-1 rounded-[8px] flex flex-col gap-0.5 z-50 animate-win11-open"
              >
                <button
                  onClick={() => {
                    playWindowsSound('click');
                    setShowPowerMenu(false);
                    onLock?.();
                  }}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-[4px] text-xs text-[var(--win-text-primary)] hover:bg-[var(--win-subtle-fill-hover)] cursor-pointer text-left"
                >
                  <Lock size={13} />
                  <span>Lock screen</span>
                </button>
                <button
                  onClick={() => {
                    playWindowsSound('click');
                    setShowPowerMenu(false);
                    onClose();
                    setShell('android');
                  }}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-[4px] text-xs text-[var(--win-text-primary)] hover:bg-[var(--win-subtle-fill-hover)] cursor-pointer text-left"
                >
                  <Smartphone size={13} />
                  <span>Switch to Android 16</span>
                </button>
                <a
                  href="/classic"
                  className="flex items-center gap-2.5 px-3 py-2 rounded-[4px] text-xs text-[var(--win-text-primary)] hover:bg-[var(--win-subtle-fill-hover)] cursor-pointer text-left"
                >
                  <Monitor size={13} />
                  <span>Classic CV view</span>
                </a>
              </div>
            )}

            <button
              onClick={(e) => {
                e.stopPropagation();
                playWindowsSound('click');
                setShowPowerMenu((p) => !p);
              }}
              className="w-9 h-9 rounded-[4px] flex items-center justify-center text-[var(--win-text-primary)] hover:bg-[var(--win-subtle-fill-hover)] active:bg-[var(--win-subtle-fill-pressed)] transition-colors cursor-pointer"
              title="Power"
              aria-label="Power menu"
            >
              <Power size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
