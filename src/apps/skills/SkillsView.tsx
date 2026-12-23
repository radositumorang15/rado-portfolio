'use client';

import React, { useState } from 'react';
import { INSTALLED_SKILLS, INSTALLING_SKILLS } from './data';
import { SkillsInstalledTab } from './SkillsInstalledTab';
import { SkillsConnectionsTab } from './SkillsConnectionsTab';
import { SkillsQueueTab } from './SkillsQueueTab';
import { Layers, Network, DownloadCloud } from 'lucide-react';
import { Skill } from '../../data/types';

interface SkillsViewProps {
  skills?: Skill[];
  onOpenProject?: (url: string, name: string) => void;
}

type TabType = 'installed' | 'connections' | 'queue';

export const SkillsView: React.FC<SkillsViewProps> = ({ onOpenProject }) => {
  const [activeTab, setActiveTab] = useState<TabType>('installed');

  return (
    <div className="flex flex-col h-full w-full select-none text-[var(--win-text-primary)] bg-transparent">
      {/* 1. Header (Windows 11 Settings > Apps > Installed apps style) */}
      <div className="px-6 pt-5 pb-0 border-b border-[var(--win-divider-stroke)] shrink-0 bg-[var(--win-card-bg-secondary)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-[var(--win-text-primary)] m-0">
              Skills: Installed apps
            </h1>
            <p className="text-xs text-[var(--win-text-secondary)] mt-1 m-0">
              What I&apos;ve actually shipped with on GitHub, and what&apos;s still installing.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--win-control-fill-rest)] border border-[var(--win-control-stroke-default)] text-xs text-[var(--win-text-secondary)]">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-mono">{INSTALLED_SKILLS.length} Installed</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-1.5 mt-4">
          {[
            {
              id: 'installed' as const,
              label: 'Installed',
              count: INSTALLED_SKILLS.length,
              icon: <Layers size={14} />,
            },
            {
              id: 'connections' as const,
              label: 'Connections',
              icon: <Network size={14} />,
            },
            {
              id: 'queue' as const,
              label: 'Installing',
              count: INSTALLING_SKILLS.length,
              icon: <DownloadCloud size={14} />,
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-t-[6px] text-xs font-semibold transition-colors relative cursor-pointer ${
                  active
                    ? 'text-[var(--win-text-primary)] bg-[var(--win-layer-bg)] border-t-2 border-x border-x-[var(--win-card-stroke-default)]'
                    : 'text-[var(--win-text-secondary)] hover:text-[var(--win-text-primary)] hover:bg-[var(--win-subtle-fill-hover)]'
                }`}
                style={active ? { borderTopColor: 'var(--win-accent-default)' } : undefined}
              >
                <span style={active ? { color: 'var(--win-accent-default)' } : undefined}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-mono"
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--win-accent-soft)',
                            color: 'var(--win-accent-text-primary)',
                          }
                        : {
                            backgroundColor: 'var(--win-control-fill-rest)',
                            color: 'var(--win-text-secondary)',
                          }
                    }
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Scrollable Tab Pane */}
      <div className="flex-1 overflow-y-auto p-6 bg-[var(--win-layer-bg)] scrollbar-thin">
        {activeTab === 'installed' && (
          <SkillsInstalledTab onOpenProject={onOpenProject} />
        )}
        {activeTab === 'connections' && <SkillsConnectionsTab />}
        {activeTab === 'queue' && <SkillsQueueTab />}
      </div>
    </div>
  );
};
