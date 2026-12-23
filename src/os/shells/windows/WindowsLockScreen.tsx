'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Wifi, BatteryCharging, Volume2, Power, Accessibility } from 'lucide-react';
import { playWindowsSound } from '../../../lib/audio';
import { profileData } from '../../../data/profile';

interface WindowsLockScreenProps {
  onUnlock: () => void;
}

export const WindowsLockScreen: React.FC<WindowsLockScreenProps> = ({ onUnlock }) => {
  const [timeStr, setTimeStr] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');
  const [stage, setStage] = useState<'lock' | 'signin'>('lock');
  const [isExiting, setIsExiting] = useState<boolean>(false);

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
        now.toLocaleDateString('en-US', {
          timeZone: 'Asia/Jakarta',
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCompleteUnlock = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    playWindowsSound('open');
    setTimeout(() => {
      onUnlock();
    }, 320);
  }, [isExiting, onUnlock]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (stage === 'lock') {
        playWindowsSound('click');
        setStage('signin');
      } else if (e.key === 'Enter' || e.key === ' ') {
        handleCompleteUnlock();
      } else if (e.key === 'Escape') {
        setStage('lock');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stage, handleCompleteUnlock]);

  return (
    <div
      onClick={() => {
        if (stage === 'lock') {
          playWindowsSound('click');
          setStage('signin');
        }
      }}
      className={`fixed inset-0 z-[1900] select-none flex flex-col justify-between p-10 text-white bg-cover bg-center transition-opacity duration-300 ${
        stage === 'lock' ? 'cursor-pointer' : 'cursor-default'
      } ${isExiting ? 'opacity-0' : 'opacity-100'}`}
      style={{
        backgroundImage: "url('/windowswall.png')",
        backgroundColor: '#0c0f17',
      }}
    >
      {/* Dynamic Blur Layer on Stage 2 (Sign-in Screen) */}
      <div
        className={`absolute inset-0 pointer-events-none transition-all duration-500 ${
          stage === 'signin'
            ? 'bg-black/45 backdrop-blur-2xl'
            : 'bg-gradient-to-t from-black/45 via-transparent to-black/25'
        }`}
      />

      {stage === 'lock' ? (
        /* Stage 1: Official Windows 11 Lock Screen (Semibold Top-Center Clock Only) */
        <>
          <div className="relative z-10 flex flex-col items-center mt-14 animate-win11-open">
            <h1 className="text-[84px] leading-none font-semibold tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] tabular-nums">
              {timeStr || '12:00'}
            </h1>
            <p className="text-xl font-semibold text-white/95 mt-3 drop-shadow-md">
              {dateStr || 'Wednesday, December 23'}
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs text-white/75 drop-shadow">
              Click or press any key to sign in
            </span>
            <div className="flex items-center gap-4 text-white/90">
              <Wifi size={17} />
              <Volume2 size={17} />
              <BatteryCharging size={18} />
            </div>
          </div>
        </>
      ) : (
        /* Stage 2: Official Windows 11 Sign-in Screen */
        <>
          <div />
          <div
            className="relative z-10 flex flex-col items-center gap-4 animate-win11-open"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/profile.jpeg"
              alt={profileData.name}
              className="w-32 h-32 rounded-full object-cover border-2 border-white/25 shadow-2xl"
            />
            <div className="text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                {profileData.name}
              </h2>
              <p className="text-xs text-white/70 mt-1">Mobile Developer</p>
            </div>
            <button
              onClick={handleCompleteUnlock}
              autoFocus
              className="mt-2 px-8 py-2 rounded-[4px] bg-white/15 hover:bg-white/25 active:bg-white/10 border border-white/20 backdrop-blur-md text-sm font-normal text-white transition-colors cursor-pointer"
            >
              Sign in
            </button>
          </div>

          <div className="relative z-10 flex items-center justify-end gap-5 text-white/85">
            <Wifi size={18} />
            <Accessibility size={18} />
            <button
              onClick={(e) => {
                e.stopPropagation();
                setStage('lock');
              }}
              className="p-1.5 rounded-[4px] hover:bg-white/10 cursor-pointer"
              title="Back to lock screen"
              aria-label="Back to lock screen"
            >
              <Power size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
