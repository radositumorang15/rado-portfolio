'use client';

import React, { useState, useRef } from 'react';
import { Rnd } from 'react-rnd';
import { LucideIcon } from 'lucide-react';
import { useWindowsStore, WindowState, SnapPosition } from '../../../store/windows';
import { playWindowsSound } from '../../../lib/audio';

interface WindowProps {
  win: WindowState;
  icon: LucideIcon;
  children: React.ReactNode;
}

const SNAP_STYLES: Record<Exclude<SnapPosition, 'none'>, React.CSSProperties> = {
  left: { top: 0, left: 0, width: '50%', height: 'calc(100vh - 48px)' },
  right: { top: 0, left: '50%', width: '50%', height: 'calc(100vh - 48px)' },
  'left-wide': { top: 0, left: 0, width: '65%', height: 'calc(100vh - 48px)' },
  'right-narrow': { top: 0, left: '65%', width: '35%', height: 'calc(100vh - 48px)' },
  'top-left': { top: 0, left: 0, width: '50%', height: 'calc((100vh - 48px) / 2)' },
  'top-right': { top: 0, left: '50%', width: '50%', height: 'calc((100vh - 48px) / 2)' },
  'bottom-left': { top: 'calc((100vh - 48px) / 2)', left: 0, width: '50%', height: 'calc((100vh - 48px) / 2)' },
  'bottom-right': { top: 'calc((100vh - 48px) / 2)', left: '50%', width: '50%', height: 'calc((100vh - 48px) / 2)' },
};

export const Window: React.FC<WindowProps> = ({ win, icon: Icon, children }) => {
  const activeId = useWindowsStore((s) => s.activeId);
  const focusWindow = useWindowsStore((s) => s.focusWindow);
  const closeWindow = useWindowsStore((s) => s.closeWindow);
  const minimizeWindow = useWindowsStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useWindowsStore((s) => s.toggleMaximizeWindow);
  const snapWindow = useWindowsStore((s) => s.snapWindow);
  const updatePosition = useWindowsStore((s) => s.updatePosition);

  const [showSnapFlyout, setShowSnapFlyout] = useState(false);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (!win.isOpen || win.isMinimized) return null;

  const isActive = activeId === win.id;
  const isSnapped = win.snapPosition !== 'none';

  const openSnapDelayed = () => {
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    snapTimerRef.current = setTimeout(() => setShowSnapFlyout(true), 240);
  };

  const closeSnapDelayed = () => {
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    snapTimerRef.current = setTimeout(() => setShowSnapFlyout(false), 180);
  };

  const handleSnapPick = (pos: SnapPosition) => {
    playWindowsSound('click');
    setShowSnapFlyout(false);
    if (pos === 'none') {
      if (win.isMaximized) toggleMaximizeWindow(win.id);
      else snapWindow(win.id, 'none');
    } else {
      snapWindow(win.id, pos);
    }
  };

  const renderTitleBar = () => (
    <header
      className="window-titlebar relative h-8 flex items-center justify-between pl-3 pr-0 select-none shrink-0 cursor-grab active:cursor-grabbing"
      onDoubleClick={() => toggleMaximizeWindow(win.id)}
    >
      <div className="flex items-center gap-2 pointer-events-none min-w-0">
        <Icon
          size={14}
          className={
            isActive
              ? 'text-[var(--win-accent-default)] shrink-0'
              : 'text-[var(--win-text-tertiary)] shrink-0'
          }
        />
        <span
          className={`text-xs truncate ${
            isActive
              ? 'font-normal text-[var(--win-text-primary)]'
              : 'font-normal text-[var(--win-text-tertiary)]'
          }`}
        >
          {win.title}
        </span>
      </div>

      {/* Windows 11 Official Caption Controls (46px x 32px) */}
      <div className="flex items-center h-full relative">
        <button
          onClick={(e) => {
            e.stopPropagation();
            playWindowsSound('minimize');
            minimizeWindow(win.id);
          }}
          className="w-[46px] h-full flex items-center justify-center hover:bg-[var(--win-subtle-fill-hover)] active:bg-[var(--win-subtle-fill-pressed)] text-[var(--win-text-primary)] transition-colors cursor-pointer"
          aria-label="Minimize"
          title="Minimize"
        >
          <svg width="10" height="1" viewBox="0 0 10 1" fill="currentColor">
            <rect width="10" height="1" />
          </svg>
        </button>

        {/* Maximize / Restore + Windows 11 Snap Layouts Flyout */}
        <div
          className="relative h-full"
          onMouseEnter={openSnapDelayed}
          onMouseLeave={closeSnapDelayed}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              playWindowsSound('click');
              setShowSnapFlyout(false);
              if (isSnapped) snapWindow(win.id, 'none');
              else toggleMaximizeWindow(win.id);
            }}
            className="w-[46px] h-full flex items-center justify-center hover:bg-[var(--win-subtle-fill-hover)] active:bg-[var(--win-subtle-fill-pressed)] text-[var(--win-text-primary)] transition-colors cursor-pointer"
            aria-label={win.isMaximized || isSnapped ? 'Restore' : 'Maximize'}
            title={win.isMaximized || isSnapped ? 'Restore' : 'Maximize (Hover for Snap Layouts)'}
          >
            {win.isMaximized || isSnapped ? (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="2.5" y="0.5" width="7" height="7" />
                <polyline points="0.5,2.5 0.5,9.5 7.5,9.5 7.5,7.5" />
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="0.5" y="0.5" width="9" height="9" />
              </svg>
            )}
          </button>

          {showSnapFlyout && (
            <div
              onMouseEnter={() => {
                if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
              }}
              onMouseLeave={closeSnapDelayed}
              onClick={(e) => e.stopPropagation()}
              className="win-acrylic absolute top-9 right-0 z-[1300] w-[236px] p-3 rounded-[8px] grid grid-cols-2 gap-2.5 animate-win11-open"
            >
              {/* Layout 1: 50 / 50 */}
              <div className="grid grid-cols-2 gap-1 h-11 p-1 rounded-[4px] bg-[var(--win-control-fill-rest)] border border-[var(--win-control-stroke-default)]">
                <button
                  onClick={() => handleSnapPick('left')}
                  title="Snap Left (50%)"
                  className={`rounded-[3px] border transition-colors cursor-pointer ${
                    win.snapPosition === 'left'
                      ? 'bg-[var(--win-accent-default)] border-[var(--win-accent-default)]'
                      : 'bg-[var(--win-control-fill-hover)] border-[var(--win-control-stroke-secondary)] hover:bg-[var(--win-accent-default)]'
                  }`}
                />
                <button
                  onClick={() => handleSnapPick('right')}
                  title="Snap Right (50%)"
                  className={`rounded-[3px] border transition-colors cursor-pointer ${
                    win.snapPosition === 'right'
                      ? 'bg-[var(--win-accent-default)] border-[var(--win-accent-default)]'
                      : 'bg-[var(--win-control-fill-hover)] border-[var(--win-control-stroke-secondary)] hover:bg-[var(--win-accent-default)]'
                  }`}
                />
              </div>

              {/* Layout 2: 65 / 35 */}
              <div className="grid grid-cols-[2fr_1fr] gap-1 h-11 p-1 rounded-[4px] bg-[var(--win-control-fill-rest)] border border-[var(--win-control-stroke-default)]">
                <button
                  onClick={() => handleSnapPick('left-wide')}
                  title="Snap Left Wide (65%)"
                  className={`rounded-[3px] border transition-colors cursor-pointer ${
                    win.snapPosition === 'left-wide'
                      ? 'bg-[var(--win-accent-default)] border-[var(--win-accent-default)]'
                      : 'bg-[var(--win-control-fill-hover)] border-[var(--win-control-stroke-secondary)] hover:bg-[var(--win-accent-default)]'
                  }`}
                />
                <button
                  onClick={() => handleSnapPick('right-narrow')}
                  title="Snap Right Narrow (35%)"
                  className={`rounded-[3px] border transition-colors cursor-pointer ${
                    win.snapPosition === 'right-narrow'
                      ? 'bg-[var(--win-accent-default)] border-[var(--win-accent-default)]'
                      : 'bg-[var(--win-control-fill-hover)] border-[var(--win-control-stroke-secondary)] hover:bg-[var(--win-accent-default)]'
                  }`}
                />
              </div>

              {/* Layout 3: 4 Quadrants */}
              <div className="grid grid-cols-2 grid-rows-2 gap-1 h-11 p-1 rounded-[4px] bg-[var(--win-control-fill-rest)] border border-[var(--win-control-stroke-default)]">
                {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const).map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSnapPick(q)}
                    title={`Snap ${q}`}
                    className={`rounded-[2px] border transition-colors cursor-pointer ${
                      win.snapPosition === q
                        ? 'bg-[var(--win-accent-default)] border-[var(--win-accent-default)]'
                        : 'bg-[var(--win-control-fill-hover)] border-[var(--win-control-stroke-secondary)] hover:bg-[var(--win-accent-default)]'
                    }`}
                  />
                ))}
              </div>

              {/* Layout 4: Full / Floating Restore */}
              <div className="grid grid-cols-1 gap-1 h-11 p-1 rounded-[4px] bg-[var(--win-control-fill-rest)] border border-[var(--win-control-stroke-default)]">
                <button
                  onClick={() => {
                    playWindowsSound('click');
                    setShowSnapFlyout(false);
                    if (!win.isMaximized) toggleMaximizeWindow(win.id);
                    else handleSnapPick('none');
                  }}
                  title={win.isMaximized ? 'Restore Floating Window' : 'Maximize Full Screen'}
                  className={`rounded-[3px] border text-[10px] font-medium transition-colors cursor-pointer flex items-center justify-center ${
                    win.isMaximized
                      ? 'bg-[var(--win-accent-default)] text-[var(--win-text-on-accent)] border-[var(--win-accent-default)]'
                      : 'bg-[var(--win-control-fill-hover)] border-[var(--win-control-stroke-secondary)] hover:bg-[var(--win-accent-default)] hover:text-[var(--win-text-on-accent)]'
                  }`}
                >
                  {win.isMaximized ? 'Restore' : 'Full'}
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            playWindowsSound('click');
            closeWindow(win.id);
          }}
          className="w-[46px] h-full flex items-center justify-center hover:bg-[#C42B1C] hover:text-white text-[var(--win-text-primary)] transition-colors cursor-pointer"
          aria-label="Close"
          title="Close"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1">
            <line x1="0" y1="0" x2="10" y2="10" />
            <line x1="10" y1="0" x2="0" y2="10" />
          </svg>
        </button>
      </div>
    </header>
  );

  // Maximized or Snapped State: Official 0px Corner Radius Rule
  if (win.isMaximized || isSnapped) {
    const posStyle: React.CSSProperties = win.isMaximized
      ? { top: 0, left: 0, right: 0, bottom: 48 }
      : SNAP_STYLES[win.snapPosition as Exclude<SnapPosition, 'none'>];

    return (
      <div
        className="window-frame win-two-layer-window fixed flex flex-col overflow-hidden select-text animate-win11-open"
        data-active={isActive}
        data-maximized={win.isMaximized}
        data-snapped={isSnapped}
        style={{ ...posStyle, zIndex: win.isMaximized ? Math.max(win.z, 500) : win.z }}
        onMouseDown={() => focusWindow(win.id)}
        role="dialog"
        aria-label={win.title}
      >
        {renderTitleBar()}
        <div className="win-content-layer flex-1 min-h-0 overflow-auto">
          {children}
        </div>
      </div>
    );
  }

  // Floating Restored State: 8px Overlay Corner Radius & WinUI 3 Two-Layer System
  return (
    <Rnd
      size={{ width: win.w, height: win.h }}
      position={{ x: win.x, y: win.y }}
      onDragStop={(e, d) => {
        // Edge-snap detection when dragging near left/right screen borders
        if (typeof window !== 'undefined') {
          if (d.x <= 6) {
            snapWindow(win.id, 'left');
            return;
          }
          if (d.x + win.w >= window.innerWidth - 6) {
            snapWindow(win.id, 'right');
            return;
          }
        }
        updatePosition(win.id, d.x, d.y, win.w, win.h);
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        updatePosition(win.id, position.x, position.y, ref.offsetWidth, ref.offsetHeight);
      }}
      minWidth={380}
      minHeight={290}
      bounds="window"
      dragHandleClassName="window-titlebar"
      style={{ zIndex: win.z }}
      onMouseDown={() => focusWindow(win.id)}
      className="flex flex-col"
    >
      <div
        className="window-frame win-two-layer-window flex-1 flex flex-col overflow-hidden select-text animate-win11-open"
        data-active={isActive}
        role="dialog"
        aria-label={win.title}
      >
        {renderTitleBar()}
        <div className="win-content-layer flex-1 min-h-0 overflow-auto">
          {children}
        </div>
      </div>
    </Rnd>
  );
};
