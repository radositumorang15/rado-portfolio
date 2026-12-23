'use client';

import React from 'react';
import { X, Sparkles, MapPin, Briefcase, ChevronRight } from 'lucide-react';
import { profileData } from '../../../data/profile';
import { projectsData } from '../../../data/projects';
import { useWindowsStore } from '../../../store/windows';

interface WidgetBoardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WidgetBoard: React.FC<WidgetBoardProps> = ({ isOpen, onClose }) => {
  const openWindow = useWindowsStore((s) => s.openWindow);

  if (!isOpen) return null;

  const latestProject = projectsData[0];

  return (
    <div
      className="fixed inset-0 bottom-12 z-[1050] win-smoke-backdrop flex"
      onClick={onClose}
    >
      <div
        className="win-acrylic w-[440px] max-w-[90vw] h-[calc(100%-24px)] m-3 p-5 rounded-[8px] flex flex-col gap-4 overflow-y-auto animate-win11-open"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-2.5 border-b border-[var(--win-divider-stroke)]">
          <div className="flex items-center gap-2">
            <Sparkles size={16} style={{ color: 'var(--win-accent-default)' }} />
            <h2 className="text-sm font-semibold text-[var(--win-text-primary)]">Widgets</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-[4px] text-[var(--win-text-secondary)] hover:text-[var(--win-text-primary)] hover:bg-[var(--win-subtle-fill-hover)] cursor-pointer"
            aria-label="Close widgets"
          >
            <X size={15} />
          </button>
        </div>

        {/* Profile Card */}
        <div className="win-card p-4 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/profile.jpeg"
              alt={profileData.name}
              className="w-12 h-12 rounded-full object-cover border border-[var(--win-control-stroke-secondary)] shrink-0"
            />
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-[var(--win-text-primary)] truncate">
                {profileData.name}
              </h3>
              <p className="text-xs font-medium truncate" style={{ color: 'var(--win-accent-text-primary)' }}>
                {profileData.tagline.en}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[var(--win-text-secondary)]">
            <MapPin size={12} />
            <span>{profileData.location.en}</span>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-[var(--win-divider-stroke)]">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-emerald-500 font-medium">Open to fulltime & freelance</span>
          </div>
        </div>

        {/* Latest Project Widget */}
        <div className="win-card p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--win-text-secondary)]">Featured project</span>
            <button
              onClick={() => {
                openWindow('projects');
                onClose();
              }}
              className="text-xs flex items-center gap-1 hover:underline cursor-pointer"
              style={{ color: 'var(--win-accent-text-primary)' }}
            >
              <span>Explore</span>
              <ChevronRight size={12} />
            </button>
          </div>
          <h4 className="text-sm font-semibold text-[var(--win-text-primary)]">{latestProject.title}</h4>
          <p className="text-xs text-[var(--win-text-secondary)] line-clamp-2">{latestProject.summary.en}</p>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {latestProject.stack.slice(0, 3).map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 rounded-[4px] text-[11px] bg-[var(--win-control-fill-rest)] border border-[var(--win-control-stroke-default)] text-[var(--win-text-primary)]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Experience Summary Widget */}
        <div className="win-card p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--win-text-secondary)]">Active role</span>
            <button
              onClick={() => {
                openWindow('experience');
                onClose();
              }}
              className="text-xs flex items-center gap-1 hover:underline cursor-pointer"
              style={{ color: 'var(--win-accent-text-primary)' }}
            >
              <span>Timeline</span>
              <ChevronRight size={12} />
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--win-text-primary)]">
            <Briefcase size={14} style={{ color: 'var(--win-accent-default)' }} className="shrink-0" />
            <div>
              <span className="font-semibold">Programmer</span> at CV Mariban Indonesia
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
