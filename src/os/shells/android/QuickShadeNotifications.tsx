'use client';

import React, { useState } from 'react';
import { AppId } from '../../../lib/constants';

interface NotificationItem {
  id: string;
  badge: string;
  sender: string;
  title: string;
  body: string;
  time: string;
  actionApp?: AppId;
  actionLabel?: string;
}

interface QuickShadeNotificationsProps {
  language: string;
  onOpenApp?: (appId: AppId) => void;
}

export const QuickShadeNotifications: React.FC<QuickShadeNotificationsProps> = ({
  language,
  onOpenApp,
}) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'n1',
      badge: 'RN',
      sender: 'Rado Situmorang',
      title: language === 'id' ? 'Selamat datang di portofolio saya!' : 'Welcome to my portfolio!',
      body: language === 'id' ? 'Jelajahi karya web & mobile Android 16.' : 'Explore my web & mobile projects.',
      time: 'Now',
      actionApp: 'projects',
      actionLabel: language === 'id' ? 'Buka Chrome' : 'Open Chrome',
    },
    {
      id: 'n2',
      badge: 'PS',
      sender: 'Google Play',
      title: 'siGizi & Kotoba Apps',
      body: language === 'id' ? 'Aplikasi siap dicoba di Play Store.' : 'Ready to inspect on Play Store.',
      time: '5m',
      actionApp: 'androidstudio',
      actionLabel: language === 'id' ? 'Buka Store' : 'Open Store',
    },
    {
      id: 'n3',
      badge: '@',
      sender: 'Messages',
      title: language === 'id' ? 'Mari berkolaborasi' : "Let's connect",
      body: language === 'id' ? 'Terbuka untuk kerja full-time & freelance.' : 'Open for full-time & freelance roles.',
      time: '12m',
      actionApp: 'contact',
      actionLabel: language === 'id' ? 'Kirim Pesan' : 'Reply',
    },
  ]);

  const dismiss = (id: string) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate?.(6);
    }
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate?.(10);
    }
    setNotifications([]);
  };

  const getStackClass = (idx: number, total: number) => {
    if (total === 1) return 'm3-card-single';
    if (idx === 0) return 'm3-card-stack-top';
    if (idx === total - 1) return 'm3-card-stack-bottom';
    return 'm3-card-stack-mid';
  };

  return (
    <div className="flex flex-col gap-2.5 mt-1">
      {/* Android 16 QPR1 Live Update Progress Notification */}
      <div
        onClick={() => onOpenApp?.('contact')}
        className="p-3.5 rounded-[24px] bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] flex flex-col gap-2 cursor-pointer active:scale-[0.98] transition-transform"
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
            <span>Live Update · Career Status</span>
          </span>
          <span className="opacity-75">Active</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-bold truncate">
              {language === 'id' ? 'Siap untuk peluang Mobile & Frontend' : 'Available for Mobile & Frontend Roles'}
            </p>
            <p className="text-[11px] opacity-80 truncate">Surakarta / Remote · Kotlin, Flutter, React</p>
          </div>
          <span className="material-symbols-rounded text-[20px] shrink-0">rocket_launch</span>
        </div>
        {/* Expressive Progress Track */}
        <div className="flex items-center gap-1.5 pt-0.5">
          <div className="h-1.5 flex-[3] rounded-full bg-current" />
          <div className="h-1.5 flex-1 rounded-full bg-current opacity-25" />
        </div>
      </div>

      {/* Grouped Notification Stack (Official M3 Expressive 24px / 6px Stack Geometry) */}
      {notifications.length === 0 ? (
        <div className="py-5 text-center text-xs text-[var(--m3-on-surface-variant)]">
          {language === 'id' ? 'Tidak ada notifikasi' : 'No notifications'}
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          {notifications.map((nt, idx) => (
            <div
              key={nt.id}
              className={`${getStackClass(idx, notifications.length)} p-3.5 bg-[var(--m3-surface-container-high)]/92 text-[var(--m3-on-surface)] flex gap-3 transition-all active:scale-[0.985] select-none`}
            >
              <div
                className="w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--m3-primary)',
                  color: 'var(--m3-on-primary)',
                }}
              >
                {nt.badge}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-[11px] text-[var(--m3-on-surface-variant)]">
                  <span className="truncate font-medium">{nt.sender}</span>
                  <span>{nt.time}</span>
                </div>
                <h4 className="text-xs font-semibold text-[var(--m3-on-surface)] mt-0.5 truncate">
                  {nt.title}
                </h4>
                <p className="text-[11px] text-[var(--m3-on-surface-variant)] mt-0.5 leading-snug">
                  {nt.body}
                </p>
                {nt.actionApp && (
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => onOpenApp?.(nt.actionApp!)}
                      className="px-3 py-1 rounded-full bg-[var(--m3-secondary-container)] text-[var(--m3-on-secondary-container)] text-[11px] font-semibold cursor-pointer active:scale-95 transition-transform"
                    >
                      {nt.actionLabel}
                    </button>
                    <button
                      onClick={() => dismiss(nt.id)}
                      className="px-2.5 py-1 rounded-full bg-[var(--m3-surface-container-highest)] text-[var(--m3-on-surface-variant)] text-[11px] cursor-pointer active:scale-95 transition-transform"
                    >
                      {language === 'id' ? 'Tutup' : 'Dismiss'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Android 16 QPR1 Bottom Pill Actions: History & Clear all */}
      {notifications.length > 0 && (
        <div className="flex items-center justify-between pt-1">
          <span className="px-3.5 py-1.5 rounded-full bg-[var(--m3-surface-container-high)]/90 text-[11px] font-medium text-[var(--m3-on-surface-variant)]">
            {language === 'id' ? 'Riwayat' : 'History'}
          </span>
          <button
            onClick={clearAll}
            className="px-3.5 py-1.5 rounded-full bg-[var(--m3-surface-container-high)]/90 hover:bg-[var(--m3-surface-container-highest)] text-[11px] font-semibold text-[var(--m3-on-surface)] transition-colors cursor-pointer"
          >
            {language === 'id' ? 'Hapus semua' : 'Clear all'}
          </button>
        </div>
      )}
    </div>
  );
};
