'use client';

import React, { useState } from 'react';
import { useWindowsStore } from '../../../store/windows';
import { PinballIcon, SnaxiaIcon } from '../../../apps/games/GameIcons';
import { profileData } from '../../../data/profile';
import { AppId } from '../../../lib/constants';
import { playWindowsSound } from '../../../lib/audio';

interface StartMenuPinnedProps {
  onClose: () => void;
  onOpenLink: (url: string, title: string) => void;
  onAntigravityClick: () => void;
}

interface StartItem {
  id: string;
  label: string;
  iconSrc?: string;
  game?: 'pinball' | 'snaxia';
  appId?: AppId;
  url?: string;
  isAntigravity?: boolean;
}

const PINNED_APPS: StartItem[] = [
  { id: 'projects', label: 'File Explorer', iconSrc: '/icons/win11/explorer.png', appId: 'projects' },
  { id: 'about', label: 'About Me', iconSrc: '/icons/win11/thispc.png', appId: 'about' },
  { id: 'terminal', label: 'Terminal', iconSrc: '/icons/win11/terminal.png', appId: 'terminal' },
  { id: 'skills', label: 'Skills', iconSrc: '/icons/win11/skills.svg', appId: 'skills' },
  { id: 'androidstudio', label: 'Android Studio', iconSrc: '/icons/win11/androidstudio.png', appId: 'androidstudio' },
  { id: 'experience', label: 'Experience', iconSrc: '/icons/win11/folder.png', appId: 'experience' },
  { id: 'resume', label: 'Resume', iconSrc: '/icons/win11/notepad.png', appId: 'resume' },
  { id: 'contact', label: 'Mail', iconSrc: '/icons/win11/mail.png', appId: 'contact' },
  { id: 'settings', label: 'Settings', iconSrc: '/icons/win11/settings.png', appId: 'settings' },
  { id: 'pinball', label: 'Pinball', game: 'pinball', appId: 'pinball' },
  { id: 'snaxia', label: 'Snaxia', game: 'snaxia', appId: 'snaxia' },
  { id: 'antigravity', label: 'Antigravity', iconSrc: '/icons/win11/antigravity.png', isAntigravity: true },
];

const EXTRA_APPS: StartItem[] = [
  { id: 'taskmanager', label: 'Task Manager', iconSrc: '/icons/win11/settings.png', appId: 'taskmanager' },
  { id: 'chrome', label: 'Google Chrome', iconSrc: '/icons/win11/chrome.png', url: 'https://www.google.com' },
  { id: 'figma', label: 'Figma', iconSrc: '/icons/win11/figma.png', url: 'https://www.figma.com' },
  { id: 'github', label: 'GitHub', iconSrc: '/icons/win11/github.png', url: profileData.github },
];

export const StartMenuPinned: React.FC<StartMenuPinnedProps> = ({
  onClose,
  onOpenLink,
  onAntigravityClick,
}) => {
  const openWindow = useWindowsStore((s) => s.openWindow);
  const [showAllApps, setShowAllApps] = useState(false);

  const handleItemClick = (item: StartItem) => {
    playWindowsSound('click');
    if (item.isAntigravity) {
      onAntigravityClick();
    } else if (item.url) {
      onOpenLink(item.url, item.label);
    } else if (item.appId) {
      openWindow(item.appId);
      onClose();
    }
  };

  const renderIcon = (item: StartItem, size = 32) => {
    if (item.game === 'pinball') return <PinballIcon size={size} className="drop-shadow-sm shrink-0" />;
    if (item.game === 'snaxia') return <SnaxiaIcon size={size} className="drop-shadow-sm shrink-0" />;
    return (
      <img
        src={item.iconSrc}
        alt={item.label}
        style={{ width: size, height: size }}
        className="object-contain drop-shadow-sm shrink-0"
      />
    );
  };

  const allSorted = [...PINNED_APPS, ...EXTRA_APPS].sort((a, b) => a.label.localeCompare(b.label));

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-semibold text-[var(--win-text-primary)]">
          {showAllApps ? 'All apps' : 'Pinned'}
        </span>
        <button
          onClick={() => {
            playWindowsSound('click');
            setShowAllApps((prev) => !prev);
          }}
          className="px-2.5 py-1 rounded-[4px] text-[11px] bg-[var(--win-control-fill-rest)] hover:bg-[var(--win-control-fill-hover)] border border-[var(--win-control-stroke-default)] text-[var(--win-text-primary)] transition-colors cursor-pointer"
        >
          {showAllApps ? '‹ Back' : 'All apps ›'}
        </button>
      </div>

      {showAllApps ? (
        <div className="flex flex-col gap-0.5 max-h-[240px] overflow-y-auto pr-1">
          {allSorted.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className="flex items-center gap-3 px-2.5 py-2 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] transition-colors text-left cursor-pointer"
            >
              {renderIcon(item, 22)}
              <span className="text-xs font-normal text-[var(--win-text-primary)] truncate">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 py-0.5">
          {PINNED_APPS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className="flex flex-col items-center gap-1.5 p-2 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] active:scale-95 transition-all group cursor-pointer"
            >
              <div className="group-hover:scale-105 transition-transform">
                {renderIcon(item, 32)}
              </div>
              <span className="text-[11px] font-normal text-[var(--win-text-primary)] truncate max-w-[78px]">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
