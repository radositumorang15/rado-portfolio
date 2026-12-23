'use client';

import React from 'react';
import { ExternalLink, Smartphone, Layers, Monitor, Search } from 'lucide-react';
import { Profile } from '../../data/types';

interface AboutViewProps {
  profile: Profile;
  lang?: 'en' | 'id';
  onCopySpecs?: () => void;
  onOpenSocial?: (url: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  profile,
  lang = 'en',
  onOpenSocial,
}) => {
  return (
    <div className="flex h-full w-full select-none text-[var(--win-text-primary)] bg-transparent">
      {/* 1. WINUI 3 LEFT NAVIGATION PANE (Mica Base Layer) */}
      <aside className="w-56 p-3 flex-col gap-1 shrink-0 hidden sm:flex">
        {/* User Account Mini Banner */}
        <div className="flex items-center gap-2.5 p-2 mb-2 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] cursor-pointer transition-colors">
          <img
            src="/profile.jpeg"
            alt={profile.name}
            className="w-9 h-9 rounded-full object-cover border border-[var(--win-control-stroke-secondary)] shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[var(--win-text-primary)] truncate leading-tight">
              {profile.name}
            </p>
            <p className="text-[11px] text-[var(--win-text-secondary)] truncate">
              radositumorang15@gmail.com
            </p>
          </div>
        </div>

        {/* WinUI 3 Search Box */}
        <div className="relative mb-2 px-1">
          <input
            type="text"
            placeholder="Find a setting"
            className="w-full h-8 pl-2.5 pr-7 rounded-[4px] bg-[var(--win-input-bg)] border border-[var(--win-control-stroke-default)] border-b-2 text-xs text-[var(--win-text-primary)] placeholder:text-[var(--win-text-tertiary)] focus:outline-none"
            style={{ borderBottomColor: 'var(--win-accent-default)' }}
          />
          <Search size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--win-text-tertiary)]" />
        </div>

        {/* Active NavigationView Item with 3px Accent Pill */}
        <button className="relative flex items-center gap-2.5 h-9 px-3 rounded-[4px] text-xs bg-[var(--win-subtle-fill-hover)] font-semibold text-[var(--win-text-primary)] text-left cursor-pointer">
          <span
            className="absolute left-0 w-[3px] h-4 rounded-full"
            style={{ backgroundColor: 'var(--win-accent-default)' }}
          />
          <Monitor size={15} style={{ color: 'var(--win-accent-default)' }} />
          <span className="truncate">System &gt; About</span>
        </button>
      </aside>

      {/* 2. RIGHT CONTENT LAYER (Official 8px Top-Left Corner Radius at Sidebar Junction) */}
      <main className="flex-1 bg-[var(--win-layer-bg)] sm:rounded-tl-[8px] border-t sm:border-l border-[var(--win-card-stroke-default)] p-6 overflow-y-auto select-text">
        <h1 className="text-xl font-semibold tracking-tight text-[var(--win-text-primary)] mb-4">
          System &gt; About
        </h1>

        {/* Hero Header Card */}
        <div className="win-card flex items-center justify-between p-4 mb-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src="/profile.jpeg"
              alt={profile.name}
              className="w-14 h-14 rounded-full object-cover border border-[var(--win-control-stroke-secondary)] shrink-0"
            />
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-[var(--win-text-primary)] truncate">
                {profile.name}
              </h2>
              <p className="text-xs font-semibold" style={{ color: 'var(--win-accent-text-primary)' }}>
                {profile.tagline[lang]}
              </p>
              <p className="text-xs text-[var(--win-text-secondary)] mt-0.5 truncate">
                {profile.education.institution} • GPA {profile.education.gpa}
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenSocial?.(profile.linkedin)}
            className="win-control px-3.5 py-1.5 text-xs shrink-0 hidden sm:block cursor-pointer"
          >
            LinkedIn profile
          </button>
        </div>

        {/* Bio Summary Card */}
        <div className="win-card p-4 text-xs leading-relaxed text-[var(--win-text-primary)] mb-3">
          <p
            className="text-xs font-semibold mb-2 flex items-center gap-1.5"
            style={{ color: 'var(--win-accent-text-primary)' }}
          >
            <Smartphone size={14} />
            Professional overview
          </p>
          <p className="leading-relaxed text-[var(--win-text-secondary)] max-w-[65ch]">
            {profile.about[lang]}
          </p>
        </div>

        {/* Core Expertise Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <div className="win-card p-3.5 flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-[4px] flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--win-accent-soft)',
                color: 'var(--win-accent-default)',
              }}
            >
              <Smartphone size={16} />
            </div>
            <div>
              <p className="text-xs font-semibold text-[var(--win-text-primary)]">
                Native Android &amp; Cross-Platform
              </p>
              <p className="text-[11px] text-[var(--win-text-secondary)] mt-0.5">
                Kotlin, Jetpack Compose, Flutter, Dart, MVVM &amp; Clean Architecture
              </p>
            </div>
          </div>

          <div className="win-card p-3.5 flex items-start gap-3">
            <div className="w-8 h-8 rounded-[4px] bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
              <Layers size={16} />
            </div>
            <div>
              <p className="text-xs font-semibold text-[var(--win-text-primary)]">
                Modern Frontend Architecture
              </p>
              <p className="text-[11px] text-[var(--win-text-secondary)] mt-0.5">
                React, Next.js, TypeScript, Tailwind CSS, Responsive &amp; Accessible UI
              </p>
            </div>
          </div>
        </div>

        {/* Official Fluent Buttons */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => onOpenSocial?.(profile.linkedin)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-[4px] text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
            style={{
              backgroundColor: 'var(--win-accent-default)',
              color: 'var(--win-text-on-accent)',
            }}
          >
            <ExternalLink size={12} />
            <span>LinkedIn profile</span>
          </button>
          <button
            onClick={() => onOpenSocial?.(profile.github)}
            className="win-control flex items-center gap-1.5 px-3.5 py-1.5 text-xs cursor-pointer"
          >
            <ExternalLink size={12} />
            <span>GitHub repositories</span>
          </button>
        </div>
      </main>
    </div>
  );
};
