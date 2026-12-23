'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Wifi,
  WifiOff,
  Bluetooth,
  BatteryCharging,
  Volume2,
  VolumeX,
  Moon,
  Sun,
  Smartphone,
  Globe,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Settings,
  Bell,
  Sparkles,
} from 'lucide-react';
import { usePrefsStore } from '../../../store/prefs';
import { useWindowsStore } from '../../../store/windows';
import { useNotchStore } from '../../notch/notchStore';
import { playWindowsSound } from '../../../lib/audio';
import type { WindowsFlyout } from './Dock';

interface TrayPillProps {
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

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export const TrayPill: React.FC<TrayPillProps> = ({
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
  const language = usePrefsStore((s) => s.language);
  const setLanguage = usePrefsStore((s) => s.setLanguage);
  const resolvedTheme = usePrefsStore((s) => s.resolvedTheme);
  const setTheme = usePrefsStore((s) => s.setTheme);
  const setShell = usePrefsStore((s) => s.setShell);
  const openWindow = useWindowsStore((s) => s.openWindow);
  const minimizeAllWindows = useWindowsStore((s) => s.minimizeAllWindows);
  const currentNotchEvent = useNotchStore((s) => s.currentEvent);

  const [timeStr, setTimeStr] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');
  const [wifiOn, setWifiOn] = useState(true);
  const [btOn, setBtOn] = useState(true);
  const [calMonth, setCalMonth] = useState(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const [notifications, setNotifications] = useState([
    {
      id: 'welcome-sys',
      app: 'RadoOS Portfolio',
      title: 'Welcome to Windows 11 Desktop',
      body: 'Explore projects in File Explorer, hover Maximize for Snap Layouts, or switch to Light Mode.',
      time: 'Just now',
    },
  ]);

  useEffect(() => {
    if (!currentNotchEvent) return;
    setNotifications((prev) => {
      if (prev.some((n) => n.id === currentNotchEvent.id)) return prev;
      return [
        {
          id: currentNotchEvent.id,
          app: 'System',
          title: currentNotchEvent.title,
          body: currentNotchEvent.subtitle || '',
          time: 'Just now',
        },
        ...prev.slice(0, 4),
      ];
    });
  }, [currentNotchEvent]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
      setDateStr(
        now.toLocaleDateString('id-ID', {
          timeZone: 'Asia/Jakarta',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const calendarDays = useMemo(() => {
    const first = new Date(calMonth.year, calMonth.month, 1);
    const startDay = first.getDay();
    const daysInMonth = new Date(calMonth.year, calMonth.month + 1, 0).getDate();
    const prevMonthDays = new Date(calMonth.year, calMonth.month, 0).getDate();
    const cells: { day: number; current: boolean; isToday: boolean }[] = [];
    const today = new Date();

    for (let i = startDay - 1; i >= 0; i--) {
      cells.push({ day: prevMonthDays - i, current: false, isToday: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({
        day: d,
        current: true,
        isToday:
          today.getFullYear() === calMonth.year &&
          today.getMonth() === calMonth.month &&
          today.getDate() === d,
      });
    }
    while (cells.length < 42) {
      cells.push({ day: cells.length - (startDay + daysInMonth) + 1, current: false, isToday: false });
    }
    return cells;
  }, [calMonth]);

  const monthLabel = new Date(calMonth.year, calMonth.month, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const shiftMonth = (delta: number) => {
    setCalMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const showSettingsFlyout = activeFlyout === 'quicksettings';
  const showCalendarFlyout = activeFlyout === 'calendar';

  return (
    <div className="relative flex items-center h-full select-none">
      {/* 1. Windows 11 Quick Settings Flyout (3x2 Tiles + Brightness & Volume Sliders + Footer) */}
      {showSettingsFlyout && typeof document !== 'undefined' && createPortal(
        <div
          className="win-acrylic fixed bottom-[56px] right-3 w-[344px] max-h-[calc(100vh-72px)] rounded-[8px] overflow-hidden z-[1250] animate-win11-flyout select-none"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-4 flex flex-col gap-4">
            {/* 3x2 Quick Action Grid */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                {
                  key: 'wifi',
                  label: wifiOn ? 'Rado-WiFi' : 'Wi-Fi',
                  active: wifiOn,
                  icon: wifiOn ? <Wifi size={16} /> : <WifiOff size={16} />,
                  onClick: () => setWifiOn((v) => !v),
                },
                {
                  key: 'bt',
                  label: 'Bluetooth',
                  active: btOn,
                  icon: <Bluetooth size={16} />,
                  onClick: () => setBtOn((v) => !v),
                },
                {
                  key: 'theme',
                  label: resolvedTheme === 'dark' ? 'Dark mode' : 'Light mode',
                  active: resolvedTheme === 'dark',
                  icon: resolvedTheme === 'dark' ? <Moon size={16} /> : <Sun size={16} />,
                  onClick: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
                },
                {
                  key: 'night',
                  label: 'Night light',
                  active: nightLight,
                  icon: <Sparkles size={16} />,
                  onClick: onToggleNightLight,
                },
                {
                  key: 'lang',
                  label: `Lang: ${language.toUpperCase()}`,
                  active: language === 'id',
                  icon: <Globe size={16} />,
                  onClick: () => setLanguage(language === 'en' ? 'id' : 'en'),
                },
                {
                  key: 'android',
                  label: 'Android 16',
                  active: false,
                  icon: <Smartphone size={16} />,
                  onClick: () => {
                    onCloseFlyouts();
                    setShell('android');
                  },
                },
              ].map((tile) => (
                <div key={tile.key} className="flex flex-col items-center gap-1.5">
                  <button
                    onClick={() => {
                      playWindowsSound('click');
                      tile.onClick();
                    }}
                    className={`w-full h-11 rounded-[4px] border flex items-center justify-center transition-colors cursor-pointer ${
                      tile.active
                        ? 'border-transparent'
                        : 'bg-[var(--win-control-fill-rest)] hover:bg-[var(--win-control-fill-hover)] border-[var(--win-control-stroke-default)] text-[var(--win-text-primary)]'
                    }`}
                    style={
                      tile.active
                        ? {
                            backgroundColor: 'var(--win-accent-default)',
                            color: 'var(--win-text-on-accent)',
                          }
                        : undefined
                    }
                  >
                    {tile.icon}
                  </button>
                  <span className="text-[11px] text-[var(--win-text-primary)] truncate max-w-full">
                    {tile.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Sliders: Brightness & Volume */}
            <div className="flex flex-col gap-3 pt-1">
              <div className="flex items-center gap-3">
                <Sun size={16} className="text-[var(--win-text-primary)] shrink-0" />
                <input
                  type="range"
                  min={0.5}
                  max={1}
                  step={0.01}
                  value={brightness}
                  onChange={(e) => onBrightnessChange(parseFloat(e.target.value))}
                  aria-label="Brightness"
                  className="flex-1 h-1 rounded-full cursor-pointer accent-[var(--win-accent-default)]"
                />
                <span className="text-[11px] text-[var(--win-text-secondary)] w-8 text-right tabular-nums">
                  {Math.round(brightness * 100)}%
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onVolumeChange(volume > 0 ? 0 : 75)}
                  className="text-[var(--win-text-primary)] shrink-0 cursor-pointer"
                  aria-label="Mute or unmute"
                >
                  {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={volume}
                  onChange={(e) => onVolumeChange(parseInt(e.target.value, 10))}
                  aria-label="Volume"
                  className="flex-1 h-1 rounded-full cursor-pointer accent-[var(--win-accent-default)]"
                />
                <span className="text-[11px] text-[var(--win-text-secondary)] w-8 text-right tabular-nums">
                  {volume}%
                </span>
              </div>
            </div>
          </div>

          {/* Official Windows 11 Quick Settings Footer */}
          <div
            className="h-11 px-4 flex items-center justify-between border-t border-[var(--win-divider-stroke)]"
            style={{ backgroundColor: 'var(--win-start-footer-bg)' }}
          >
            <div className="flex items-center gap-1.5 text-xs text-[var(--win-text-primary)]">
              <BatteryCharging size={15} />
              <span>88%</span>
            </div>
            <button
              onClick={() => {
                playWindowsSound('click');
                openWindow('settings');
                onCloseFlyouts();
              }}
              className="w-8 h-8 rounded-[4px] flex items-center justify-center text-[var(--win-text-primary)] hover:bg-[var(--win-subtle-fill-hover)] transition-colors cursor-pointer"
              title="All Settings"
              aria-label="All Settings"
            >
              <Settings size={15} />
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* 2. Windows 11 Notification Center + Interactive Monthly Calendar */}
      {showCalendarFlyout && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed bottom-[56px] right-3 w-[336px] max-h-[calc(100vh-72px)] flex flex-col gap-3 z-[1250] animate-win11-flyout select-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Notifications Panel */}
          <div className="win-acrylic rounded-[8px] p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--win-text-primary)]">Notifications</span>
              {notifications.length > 0 && (
                <button
                  onClick={() => setNotifications([])}
                  className="px-2 py-0.5 rounded-[4px] text-[11px] bg-[var(--win-control-fill-rest)] hover:bg-[var(--win-control-fill-hover)] border border-[var(--win-control-stroke-default)] text-[var(--win-text-primary)] cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {notifications.length === 0 ? (
              <div className="py-5 flex flex-col items-center justify-center gap-1 text-[var(--win-text-tertiary)]">
                <Bell size={18} className="opacity-50" />
                <span className="text-xs">No new notifications</span>
              </div>
            ) : (
              <div className="flex flex-col gap-2 max-h-40 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-2.5 rounded-[6px] bg-[var(--win-card-bg-default)] border border-[var(--win-card-stroke-default)] flex flex-col gap-0.5"
                  >
                    <div className="flex items-center justify-between text-[10px] text-[var(--win-text-tertiary)]">
                      <span>{n.app}</span>
                      <span>{n.time}</span>
                    </div>
                    <p className="text-xs font-semibold text-[var(--win-text-primary)]">{n.title}</p>
                    {n.body && <p className="text-[11px] text-[var(--win-text-secondary)] leading-snug">{n.body}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Interactive Monthly Calendar Panel */}
          <div className="win-acrylic rounded-[8px] overflow-hidden">
            <div
              className="px-4 py-2.5 flex items-center justify-between border-b border-[var(--win-divider-stroke)]"
              style={{ backgroundColor: 'var(--win-start-footer-bg)' }}
            >
              <span className="text-xs font-semibold text-[var(--win-text-primary)]">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span className="text-[11px] text-[var(--win-text-secondary)] tabular-nums">
                {timeStr} WIB
              </span>
            </div>

            <div className="p-3.5">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold text-[var(--win-text-primary)]">{monthLabel}</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => shiftMonth(-1)}
                    className="w-7 h-7 rounded-[4px] flex items-center justify-center hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-primary)] cursor-pointer"
                    aria-label="Previous month"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    onClick={() => shiftMonth(1)}
                    className="w-7 h-7 rounded-[4px] flex items-center justify-center hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-primary)] cursor-pointer"
                    aria-label="Next month"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-1">
                {WEEKDAYS.map((w) => (
                  <span key={w} className="text-[11px] font-semibold text-[var(--win-text-secondary)] py-1">
                    {w}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {calendarDays.map((cell, idx) => (
                  <div
                    key={idx}
                    className={`h-7 w-7 mx-auto rounded-full flex items-center justify-center text-[11px] transition-colors ${
                      cell.isToday
                        ? 'font-semibold'
                        : cell.current
                        ? 'text-[var(--win-text-primary)] hover:bg-[var(--win-subtle-fill-hover)]'
                        : 'text-[var(--win-text-disabled)]'
                    }`}
                    style={
                      cell.isToday
                        ? {
                            backgroundColor: 'var(--win-accent-default)',
                            color: 'var(--win-text-on-accent)',
                          }
                        : undefined
                    }
                  >
                    {cell.day}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 3. System Tray Bar */}
      <div className="flex items-center h-full gap-0.5">
        {/* Subtle Smartphone Tray Icon (Switch to Android 16) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShell('android');
          }}
          title="Switch to Android 16 (Material 3 Expressive)"
          aria-label="Switch to Android 16"
          className="w-8 h-9 flex items-center justify-center rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-secondary)] hover:text-[var(--win-text-primary)] transition-colors cursor-pointer"
        >
          <Smartphone size={14} />
        </button>

        {/* Chevron overflow */}
        <button
          className="w-7 h-9 flex items-center justify-center rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-secondary)] hover:text-[var(--win-text-primary)] cursor-pointer"
          title="Show hidden icons"
          aria-label="Show hidden icons"
        >
          <ChevronUp size={14} />
        </button>

        {/* Status Cluster (Wi-Fi + Volume + Battery) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFlyout('quicksettings');
          }}
          className={`flex items-center gap-2 px-2 h-9 rounded-[4px] transition-colors cursor-pointer ${
            showSettingsFlyout
              ? 'bg-[var(--win-control-fill-hover)] text-[var(--win-text-primary)]'
              : 'hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-primary)]'
          }`}
          title="Quick Settings (Wi-Fi, Sound, Battery)"
        >
          {wifiOn ? <Wifi size={14} /> : <WifiOff size={14} className="opacity-60" />}
          {volume === 0 ? <VolumeX size={14} className="opacity-60" /> : <Volume2 size={14} />}
          <BatteryCharging size={15} />
        </button>

        {/* Clock & Date (2-line layout + Notification indicator) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFlyout('calendar');
          }}
          className={`flex items-center gap-1.5 px-2 h-9 rounded-[4px] transition-colors cursor-pointer ${
            showCalendarFlyout
              ? 'bg-[var(--win-control-fill-hover)]'
              : 'hover:bg-[var(--win-subtle-fill-hover)]'
          }`}
          title="Notifications and Calendar"
        >
          <div className="flex flex-col items-end justify-center leading-tight">
            <span className="text-[11px] font-normal text-[var(--win-text-primary)] tabular-nums">
              {timeStr || '12:00'}
            </span>
            <span className="text-[11px] text-[var(--win-text-secondary)] tabular-nums">
              {dateStr || '23/12/2026'}
            </span>
          </div>
          {notifications.length > 0 && (
            <span
              className="w-4 h-4 rounded-full text-[9px] font-semibold flex items-center justify-center"
              style={{
                backgroundColor: 'var(--win-accent-default)',
                color: 'var(--win-text-on-accent)',
              }}
            >
              {notifications.length}
            </span>
          )}
        </button>

        {/* Working Show Desktop Strip */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            playWindowsSound('minimize');
            onCloseFlyouts();
            minimizeAllWindows();
          }}
          title="Show desktop"
          aria-label="Show desktop"
          className="w-2 h-full hover:bg-[var(--win-subtle-fill-hover)] border-l border-[var(--win-divider-stroke)] cursor-pointer ml-0.5"
        />
      </div>
    </div>
  );
};
