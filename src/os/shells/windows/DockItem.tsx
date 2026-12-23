'use client';

import React, { useState } from 'react';
import { LucideIcon, X } from 'lucide-react';
import { AppId } from '../../../lib/constants';
import { useWindowsStore } from '../../../store/windows';
import { playWindowsSound } from '../../../lib/audio';

interface DockItemProps {
  id: AppId | 'start' | 'search' | 'widgets' | 'github' | 'linkedin' | 'threads' | string;
  label: string;
  icon?: LucideIcon | React.ComponentType<{ size?: number; className?: string }>;
  iconSrc?: string;
  children?: React.ReactNode;
  isOpen?: boolean;
  isActive?: boolean;
  appId?: AppId;
  onClick: () => void;
}

export const DockItem: React.FC<DockItemProps> = ({
  label,
  icon: Icon,
  iconSrc,
  children,
  isOpen = false,
  isActive = false,
  appId,
  onClick,
}) => {
  const closeWindow = useWindowsStore((s) => s.closeWindow);
  const [showHover, setShowHover] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBouncing(true);
    setShowHover(false);
    setTimeout(() => setIsBouncing(false), 667);
    onClick();
  };

  return (
    <div
      className={`relative flex items-center justify-center w-10 h-10 shrink-0 rounded-[var(--win-control-corner-radius)] transition-colors cursor-pointer select-none group pointer-events-auto ${
        isActive
          ? 'bg-[var(--win-control-fill-hover)] border border-[var(--win-control-stroke-default)]'
          : 'hover:bg-[var(--win-subtle-fill-hover)] active:bg-[var(--win-subtle-fill-pressed)]'
      }`}
      onClick={handleClick}
      onMouseEnter={() => setShowHover(true)}
      onMouseLeave={() => setShowHover(false)}
      role="button"
      tabIndex={0}
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick(e as unknown as React.MouseEvent);
        }
      }}
    >
      {/* Windows 11 Hover Thumbnail Preview (when running) OR 4px Official Tooltip */}
      {showHover && isOpen && appId ? (
        <div
          onClick={(e) => {
            e.stopPropagation();
            onClick();
            setShowHover(false);
          }}
          className="win-acrylic absolute bottom-12 left-1/2 -translate-x-1/2 w-44 p-2 rounded-[8px] z-[1280] animate-win11-open"
        >
          <div className="flex items-center justify-between gap-1.5 pb-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              {iconSrc && <img src={iconSrc} alt="" className="w-3.5 h-3.5 object-contain shrink-0" />}
              <span className="text-[11px] font-normal text-[var(--win-text-primary)] truncate">
                {label}
              </span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                playWindowsSound('click');
                closeWindow(appId);
                setShowHover(false);
              }}
              className="w-5 h-5 rounded-[4px] flex items-center justify-center text-[var(--win-text-secondary)] hover:bg-[#C42B1C] hover:text-white transition-colors shrink-0 cursor-pointer"
              aria-label={`Close ${label}`}
              title="Close window"
            >
              <X size={11} />
            </button>
          </div>
          <div className="h-20 rounded-[4px] bg-[var(--win-layer-bg)] border border-[var(--win-card-stroke-default)] flex flex-col overflow-hidden">
            <div className="h-3.5 px-1.5 flex items-center justify-between bg-[var(--win-card-bg-secondary)] border-b border-[var(--win-card-stroke-default)]">
              <div className="w-8 h-1 rounded-full bg-[var(--win-text-tertiary)]/40" />
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--win-text-tertiary)]/30" />
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--win-text-tertiary)]/30" />
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center gap-1 p-2">
              {iconSrc && <img src={iconSrc} alt="" className="w-7 h-7 object-contain opacity-90" />}
              <span className="text-[9px] text-[var(--win-text-tertiary)]">
                {isActive ? 'Active window' : 'Click to focus'}
              </span>
            </div>
          </div>
        </div>
      ) : showHover ? (
        <div className="win-tooltip absolute -top-9 px-2.5 py-1 text-[11px] font-normal pointer-events-none z-[1280] animate-win11-open whitespace-nowrap">
          {label}
        </div>
      ) : null}

      {/* App Icon */}
      <div
        className={`flex items-center justify-center transition-transform duration-150 group-active:scale-75 pointer-events-none ${
          isBouncing ? 'animate-taskbar-bounce' : ''
        }`}
      >
        {children ? (
          children
        ) : iconSrc ? (
          <img
            src={iconSrc}
            alt={label}
            className="w-6 h-6 object-contain pointer-events-none drop-shadow-sm"
          />
        ) : Icon ? (
          <Icon size={20} className="text-[var(--win-text-primary)] pointer-events-none" />
        ) : null}
      </div>

      {/* Windows 11 Running / Active Indicator Pill */}
      {isOpen && (
        <span
          className={`absolute bottom-[2px] h-[3px] rounded-full transition-all duration-200 pointer-events-none ${
            isActive ? 'w-4' : 'w-1.5 opacity-60'
          }`}
          style={{
            backgroundColor: isActive ? 'var(--win-accent-default)' : 'var(--win-text-secondary)',
          }}
        />
      )}
    </div>
  );
};
