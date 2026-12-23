'use client';

import React, { useEffect } from 'react';
import { Command } from 'cmdk';
import { Search, Monitor, Sun, Moon, Download } from 'lucide-react';
import { useWindowsStore } from '../../../store/windows';
import { usePrefsStore } from '../../../store/prefs';
import { projectsData } from '../../../data/projects';
import { AppId } from '../../../lib/constants';

interface PaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Palette: React.FC<PaletteProps> = ({ isOpen, onClose }) => {
  const openWindow = useWindowsStore((s) => s.openWindow);
  const setTheme = usePrefsStore((s) => s.setTheme);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelectApp = (id: AppId) => {
    openWindow(id);
    onClose();
  };

  const itemCls =
    'flex items-center gap-2 p-2 rounded-[4px] text-[var(--win-text-primary)] hover:bg-[var(--win-subtle-fill-hover)] data-[selected=true]:bg-[var(--win-subtle-fill-hover)] cursor-pointer transition-colors';

  return (
    <div
      className="fixed inset-0 z-[1150] flex justify-center items-start pt-[12vh] win-smoke-backdrop"
      onClick={onClose}
    >
      <div
        className="win-acrylic w-[560px] max-w-[92vw] rounded-[8px] overflow-hidden animate-win11-open"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="w-full flex flex-col">
          <div className="flex items-center gap-2.5 px-4 h-12 border-b border-[var(--win-divider-stroke)]">
            <Search size={16} className="text-[var(--win-text-secondary)]" />
            <Command.Input
              autoFocus
              placeholder="Search apps, projects, settings, or commands..."
              className="w-full bg-transparent border-none outline-none text-sm text-[var(--win-text-primary)] placeholder:text-[var(--win-text-tertiary)]"
            />
          </div>

          <Command.List className="max-h-[360px] overflow-y-auto p-2 flex flex-col gap-1 text-xs">
            <Command.Empty className="p-4 text-center text-[var(--win-text-secondary)]">
              No results found.
            </Command.Empty>

            <Command.Group heading="Applications & Games" className="px-2 py-1 text-[11px] font-semibold text-[var(--win-text-secondary)]">
              <Command.Item onSelect={() => handleSelectApp('about')} className={itemCls}>
                <span>About Me</span>
              </Command.Item>
              <Command.Item onSelect={() => handleSelectApp('projects')} className={itemCls}>
                <span>File Explorer — Projects</span>
              </Command.Item>
              <Command.Item onSelect={() => handleSelectApp('experience')} className={itemCls}>
                <span>Work Experience</span>
              </Command.Item>
              <Command.Item onSelect={() => handleSelectApp('skills')} className={itemCls}>
                <span>Technical Skills</span>
              </Command.Item>
              <Command.Item onSelect={() => handleSelectApp('terminal')} className={itemCls}>
                <span>Windows Terminal</span>
              </Command.Item>
              <Command.Item onSelect={() => handleSelectApp('androidstudio')} className={itemCls}>
                <span>Android Studio (Mobile Projects)</span>
              </Command.Item>
              <Command.Item onSelect={() => handleSelectApp('settings')} className={itemCls}>
                <span>Settings</span>
              </Command.Item>
              <Command.Item onSelect={() => handleSelectApp('pinball')} className={itemCls}>
                <span>Cyber Cadet Pinball</span>
              </Command.Item>
              <Command.Item onSelect={() => handleSelectApp('snaxia')} className={itemCls}>
                <span>Snaxia</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Projects" className="px-2 py-1 text-[11px] font-semibold text-[var(--win-text-secondary)] mt-1">
              {projectsData.map((p) => (
                <Command.Item
                  key={p.slug}
                  onSelect={() => {
                    openWindow('projects');
                    onClose();
                  }}
                  className={`${itemCls} justify-between`}
                >
                  <span>{p.title}</span>
                  <span className="text-[10px] text-[var(--win-text-tertiary)]">{p.stack[0]}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Quick Actions" className="px-2 py-1 text-[11px] font-semibold text-[var(--win-text-secondary)] mt-1">
              <Command.Item onSelect={() => handleSelectApp('resume')} className={itemCls}>
                <Download size={13} />
                <span>Download Resume (CV PDF)</span>
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  setTheme('light');
                  onClose();
                }}
                className={itemCls}
              >
                <Sun size={13} />
                <span>Switch to Light theme</span>
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  setTheme('dark');
                  onClose();
                }}
                className={itemCls}
              >
                <Moon size={13} />
                <span>Switch to Dark theme</span>
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  window.location.href = '/classic';
                }}
                className={itemCls}
              >
                <Monitor size={13} />
                <span>Switch to Classic view</span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
};
