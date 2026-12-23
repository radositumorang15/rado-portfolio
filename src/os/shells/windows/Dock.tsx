'use client';

import React from 'react';
import { CloudSun, Search, Sparkles } from 'lucide-react';
import { useWindowsStore } from '../../../store/windows';
import { AppId } from '../../../lib/constants';
import { DockItem } from './DockItem';
import { TrayPill } from './TrayPill';
import { StartLogo } from './StartLogo';
import { profileData } from '../../../data/profile';
import { notch } from '../../notch';
import { playWindowsSound } from '../../../lib/audio';

export type WindowsFlyout = 'none' | 'start' | 'search' | 'widgets' | 'quicksettings' | 'calendar';

interface DockProps {
  activeFlyout: WindowsFlyout;
  onToggleFlyout: (flyout: WindowsFlyout) => void;
  onCloseFlyouts: () => void;
  brightness: number;
  onBrightnessChange: (v: number) => void;
  volume: number;
  onVolumeChange: (v: number) => void;
  nightLight: boolean;
  onToggleNightLight: () => void;
}

export const Dock: React.FC<DockProps> = ({
  activeFlyout,
  onToggleFlyout,
  onCloseFlyouts,
  brightness,
  onBrightnessChange,
  volume,
  onVolumeChange,
  nightLight,
  onToggleNightLight,
}) => {
  const windows = useWindowsStore((s) => s.windows);
  const activeId = useWindowsStore((s) => s.activeId);
  const openWindow = useWindowsStore((s) => s.openWindow);
  const focusWindow = useWindowsStore((s) => s.focusWindow);
  const minimizeWindow = useWindowsStore((s) => s.minimizeWindow);

  const handleAppClick = (id: AppId) => {
    onCloseFlyouts();
    const win = windows[id];
    if (!win.isOpen) openWindow(id);
    else if (win.isMinimized) focusWindow(id);
    else if (activeId === id) minimizeWindow(id);
    else focusWindow(id);
  };

  const handleOpenLink = (url: string, title: string) => {
    onCloseFlyouts();
    playWindowsSound('click');
    notch.show({ title: `Opening ${title}`, subtitle: url });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="glass-dock fixed bottom-0 left-0 right-0 h-12 z-[1200] flex items-center justify-between px-2 sm:px-3 select-none pointer-events-auto">
      {/* Left: Weather & Widgets Entry */}
      <div className="flex items-center min-w-[50px] sm:min-w-[140px] shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFlyout('widgets');
          }}
          className={`flex items-center gap-2 px-2.5 py-1 rounded-[var(--win-control-corner-radius)] transition-colors cursor-pointer group ${
            activeFlyout === 'widgets'
              ? 'bg-[var(--win-control-fill-hover)]'
              : 'hover:bg-[var(--win-subtle-fill-hover)]'
          }`}
          title="Widgets & Weather"
        >
          <CloudSun size={18} className="text-amber-500 group-hover:scale-105 transition-transform shrink-0" />
          <div className="hidden sm:flex flex-col text-left leading-tight">
            <span className="text-[11px] font-semibold text-[var(--win-text-primary)]">29°C</span>
            <span className="text-[10px] text-[var(--win-text-secondary)]">Partly sunny</span>
          </div>
        </button>
      </div>

      {/* Center: Official Windows 11 Taskbar Group (Zero macOS dividers) */}
      <div className="flex items-center gap-1 py-1 px-1 justify-center min-w-0 max-w-full pointer-events-auto">
        <DockItem
          id="start"
          label="Start"
          isActive={activeFlyout === 'start'}
          onClick={() => onToggleFlyout('start')}
        >
          <StartLogo size={22} />
        </DockItem>

        {/* Official Windows 11 Taskbar Search Pill with Search Highlights */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFlyout('search');
          }}
          className="flex items-center justify-between gap-2 h-8 px-3 xl:w-44 rounded-full bg-[var(--win-control-fill-rest)] hover:bg-[var(--win-control-fill-hover)] border border-[var(--win-control-stroke-default)] cursor-pointer text-xs text-[var(--win-text-secondary)] transition-colors select-none shrink-0 pointer-events-auto"
          title="Search (Ctrl+K)"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Search size={14} className="text-[var(--win-text-primary)] shrink-0" />
            <span className="hidden xl:inline text-[12px] text-[var(--win-text-secondary)] truncate">
              Search
            </span>
          </div>
          <Sparkles size={13} className="hidden xl:inline text-[var(--win-accent-default)] shrink-0 opacity-85" />
        </button>

        <DockItem
          id="projects"
          appId="projects"
          label="File Explorer"
          iconSrc="/icons/win11/explorer.png"
          isOpen={windows.projects.isOpen}
          isActive={activeId === 'projects' && !windows.projects.isMinimized}
          onClick={() => handleAppClick('projects')}
        />
        <DockItem
          id="about"
          appId="about"
          label="About Me"
          iconSrc="/icons/win11/thispc.png"
          isOpen={windows.about.isOpen}
          isActive={activeId === 'about' && !windows.about.isMinimized}
          onClick={() => handleAppClick('about')}
        />
        <DockItem
          id="terminal"
          appId="terminal"
          label="Windows Terminal"
          iconSrc="/icons/win11/terminal.png"
          isOpen={windows.terminal.isOpen}
          isActive={activeId === 'terminal' && !windows.terminal.isMinimized}
          onClick={() => handleAppClick('terminal')}
        />
        <DockItem
          id="skills"
          appId="skills"
          label="Skills & Stack"
          iconSrc="/icons/win11/skills.svg"
          isOpen={windows.skills.isOpen}
          isActive={activeId === 'skills' && !windows.skills.isMinimized}
          onClick={() => handleAppClick('skills')}
        />
        <DockItem
          id="androidstudio"
          appId="androidstudio"
          label="Android Studio"
          iconSrc="/icons/win11/androidstudio.png"
          isOpen={windows.androidstudio?.isOpen}
          isActive={activeId === 'androidstudio' && !windows.androidstudio?.isMinimized}
          onClick={() => handleAppClick('androidstudio')}
        />
        <DockItem
          id="experience"
          appId="experience"
          label="Experience"
          iconSrc="/icons/win11/folder.png"
          isOpen={windows.experience.isOpen}
          isActive={activeId === 'experience' && !windows.experience.isMinimized}
          onClick={() => handleAppClick('experience')}
        />
        <DockItem
          id="contact"
          appId="contact"
          label="Mail"
          iconSrc="/icons/win11/mail.png"
          isOpen={windows.contact.isOpen}
          isActive={activeId === 'contact' && !windows.contact.isMinimized}
          onClick={() => handleAppClick('contact')}
        />
        <DockItem
          id="settings"
          appId="settings"
          label="Settings"
          iconSrc="/icons/win11/settings.png"
          isOpen={windows.settings.isOpen}
          isActive={activeId === 'settings' && !windows.settings.isMinimized}
          onClick={() => handleAppClick('settings')}
        />
        <DockItem
          id="github"
          label="GitHub"
          iconSrc="/icons/win11/github.png"
          onClick={() => handleOpenLink(profileData.github, 'GitHub')}
        />
      </div>

      {/* Right: Windows 11 System Tray */}
      <div className="flex items-center justify-end min-w-[50px] sm:min-w-[140px] shrink-0 h-full">
        <TrayPill
          activeFlyout={activeFlyout}
          onToggleFlyout={onToggleFlyout}
          onCloseFlyouts={onCloseFlyouts}
          brightness={brightness}
          onBrightnessChange={onBrightnessChange}
          volume={volume}
          onVolumeChange={onVolumeChange}
          nightLight={nightLight}
          onToggleNightLight={onToggleNightLight}
        />
      </div>
    </footer>
  );
};
