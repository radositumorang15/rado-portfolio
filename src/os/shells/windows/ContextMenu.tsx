'use client';

import React, { useEffect } from 'react';
import {
  LayoutGrid,
  ArrowUpDown,
  RotateCw,
  Settings,
  Sun,
  Moon,
  Terminal,
  Monitor,
  Search,
  ChevronRight,
} from 'lucide-react';
import { useWindowsStore } from '../../../store/windows';
import { usePrefsStore } from '../../../store/prefs';
import { playWindowsSound } from '../../../lib/audio';

interface ContextMenuProps {
  x: number;
  y: number;
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  onRefresh?: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({
  x,
  y,
  isOpen,
  onClose,
  onOpenSearch,
  onRefresh,
}) => {
  const openWindow = useWindowsStore((s) => s.openWindow);
  const resolvedTheme = usePrefsStore((s) => s.resolvedTheme);
  const setTheme = usePrefsStore((s) => s.setTheme);

  useEffect(() => {
    if (!isOpen) return;
    const handleClick = () => onClose();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const posX = typeof window !== 'undefined' ? Math.min(x, window.innerWidth - 248) : x;
  const posY = typeof window !== 'undefined' ? Math.min(y, window.innerHeight - 330) : y;

  const itemCls =
    'flex items-center justify-between gap-2.5 px-2.5 py-1.5 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] transition-colors text-left text-xs text-[var(--win-text-primary)] cursor-pointer';

  return (
    <div
      style={{ top: posY, left: posX }}
      className="win-acrylic fixed z-[1250] w-60 p-1 rounded-[8px] flex flex-col gap-0.5 select-none animate-win11-open"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => {
          playWindowsSound('click');
          onRefresh?.();
          onClose();
        }}
        className={itemCls}
      >
        <span className="flex items-center gap-2.5">
          <LayoutGrid size={14} className="text-[var(--win-text-secondary)]" />
          <span>View</span>
        </span>
        <ChevronRight size={13} className="text-[var(--win-text-tertiary)]" />
      </button>

      <button
        onClick={() => {
          playWindowsSound('click');
          onRefresh?.();
          onClose();
        }}
        className={itemCls}
      >
        <span className="flex items-center gap-2.5">
          <ArrowUpDown size={14} className="text-[var(--win-text-secondary)]" />
          <span>Sort by</span>
        </span>
        <ChevronRight size={13} className="text-[var(--win-text-tertiary)]" />
      </button>

      <button
        onClick={() => {
          playWindowsSound('click');
          onRefresh?.();
          onClose();
        }}
        className={itemCls}
      >
        <span className="flex items-center gap-2.5">
          <RotateCw size={14} className="text-[var(--win-text-secondary)]" />
          <span>Refresh</span>
        </span>
      </button>

      <div className="w-full h-[1px] bg-[var(--win-divider-stroke)] my-1" />

      <button
        onClick={() => {
          playWindowsSound('open');
          openWindow('terminal');
          onClose();
        }}
        className={itemCls}
      >
        <span className="flex items-center gap-2.5">
          <Terminal size={14} className="text-[var(--win-text-secondary)]" />
          <span>Open in Terminal</span>
        </span>
      </button>

      <button
        onClick={() => {
          playWindowsSound('click');
          onClose();
          onOpenSearch();
        }}
        className={itemCls}
      >
        <span className="flex items-center gap-2.5">
          <Search size={14} className="text-[var(--win-text-secondary)]" />
          <span>Search (Ctrl+K)</span>
        </span>
      </button>

      <div className="w-full h-[1px] bg-[var(--win-divider-stroke)] my-1" />

      <button
        onClick={() => {
          playWindowsSound('click');
          setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
          onClose();
        }}
        className={itemCls}
      >
        <span className="flex items-center gap-2.5">
          {resolvedTheme === 'dark' ? (
            <Sun size={14} className="text-[var(--win-text-secondary)]" />
          ) : (
            <Moon size={14} className="text-[var(--win-text-secondary)]" />
          )}
          <span>Switch to {resolvedTheme === 'dark' ? 'light' : 'dark'} mode</span>
        </span>
      </button>

      <button
        onClick={() => {
          playWindowsSound('open');
          openWindow('settings');
          onClose();
        }}
        className={itemCls}
      >
        <span className="flex items-center gap-2.5">
          <Settings size={14} className="text-[var(--win-text-secondary)]" />
          <span>Personalize</span>
        </span>
      </button>

      <div className="w-full h-[1px] bg-[var(--win-divider-stroke)] my-1" />

      <a href="/classic" className={itemCls}>
        <span className="flex items-center gap-2.5">
          <Monitor size={14} className="text-[var(--win-text-secondary)]" />
          <span>Open classic CV view</span>
        </span>
      </a>
    </div>
  );
};
