'use client';

import React from 'react';
import {
  Moon,
  Sun,
  Globe,
  Monitor,
  Zap,
  Wifi,
  Bluetooth,
  Flashlight,
  Settings,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { AppId } from '../../../lib/constants';

export type TileKey =
  | 'wifi'
  | 'bt'
  | 'dark'
  | 'torch'
  | 'lang'
  | 'saver'
  | 'settings'
  | 'windows';

interface QuickShadeTilesProps {
  isWifi: boolean;
  onToggleWifi: () => void;
  isBt: boolean;
  onToggleBt: () => void;
  isTorch: boolean;
  onToggleTorch: () => void;
  isDark: boolean;
  onToggleDark: () => void;
  language: string;
  onToggleLanguage: () => void;
  isSaver: boolean;
  onToggleSaver: () => void;
  onOpenSettings: (id: AppId) => void;
  onSwitchShell: () => void;
  editMode: boolean;
  tileSizes: Record<TileKey, '1x1' | '2x1'>;
  onToggleTileSize: (key: TileKey) => void;
}

export const QuickShadeTiles: React.FC<QuickShadeTilesProps> = ({
  isWifi,
  onToggleWifi,
  isBt,
  onToggleBt,
  isTorch,
  onToggleTorch,
  isDark,
  onToggleDark,
  language,
  onToggleLanguage,
  isSaver,
  onToggleSaver,
  onOpenSettings,
  onSwitchShell,
  editMode,
  tileSizes,
  onToggleTileSize,
}) => {
  const tiles: {
    key: TileKey;
    title: string;
    subtitle: string;
    active: boolean;
    icon: React.ReactNode;
    onClick: () => void;
  }[] = [
    {
      key: 'wifi',
      title: 'Internet',
      subtitle: isWifi ? 'Rado-WiFi 5G' : 'Off',
      active: isWifi,
      icon: <Wifi size={18} />,
      onClick: onToggleWifi,
    },
    {
      key: 'bt',
      title: 'Bluetooth',
      subtitle: isBt ? 'Pixel Buds' : 'Off',
      active: isBt,
      icon: <Bluetooth size={18} />,
      onClick: onToggleBt,
    },
    {
      key: 'torch',
      title: language === 'id' ? 'Senter' : 'Flashlight',
      subtitle: isTorch ? 'On' : 'Off',
      active: isTorch,
      icon: <Flashlight size={18} />,
      onClick: onToggleTorch,
    },
    {
      key: 'dark',
      title: language === 'id' ? 'Tema Gelap' : 'Dark theme',
      subtitle: isDark ? 'On' : 'Off',
      active: isDark,
      icon: isDark ? <Moon size={18} /> : <Sun size={18} />,
      onClick: onToggleDark,
    },
    {
      key: 'lang',
      title: language === 'id' ? 'Bahasa' : 'Language',
      subtitle: language === 'id' ? 'Indonesia' : 'English',
      active: language === 'id',
      icon: <Globe size={18} />,
      onClick: onToggleLanguage,
    },
    {
      key: 'saver',
      title: language === 'id' ? 'Hemat Daya' : 'Battery Saver',
      subtitle: isSaver ? 'Active' : 'Off',
      active: isSaver,
      icon: <Zap size={18} />,
      onClick: onToggleSaver,
    },
    {
      key: 'windows',
      title: 'Windows 11',
      subtitle: 'Desktop Shell',
      active: false,
      icon: <Monitor size={18} />,
      onClick: onSwitchShell,
    },
    {
      key: 'settings',
      title: 'Style',
      subtitle: 'Wallpaper',
      active: false,
      icon: <Settings size={18} />,
      onClick: () => onOpenSettings('settings'),
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-2.5">
      {tiles.map((tile) => {
        const size = tileSizes[tile.key] || '2x1';
        const isCompact = size === '1x1';

        return (
          <button
            key={tile.key}
            data-active={tile.active}
            onClick={() => {
              if (editMode) {
                onToggleTileSize(tile.key);
              } else {
                tile.onClick();
              }
            }}
            className={`m3-expressive-tile relative h-16 flex items-center cursor-pointer select-none ${
              isCompact
                ? 'col-span-1 justify-center px-0'
                : 'col-span-2 justify-start gap-3 px-4 text-left'
            } ${editMode ? 'ring-2 ring-[var(--m3-primary)] ring-offset-1 ring-offset-transparent' : ''}`}
            title={editMode ? `Tap to resize ${tile.title} (${size})` : tile.title}
            aria-label={tile.title}
          >
            <span className="shrink-0">{tile.icon}</span>
            {!isCompact && (
              <div className="leading-tight min-w-0">
                <p className="text-xs font-semibold truncate">{tile.title}</p>
                <p className="text-[10.5px] opacity-80 truncate">{tile.subtitle}</p>
              </div>
            )}

            {editMode && (
              <span
                className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center shadow-sm"
                style={{
                  backgroundColor: 'var(--m3-tertiary)',
                  color: 'var(--m3-on-tertiary)',
                }}
              >
                {isCompact ? <Maximize2 size={10} /> : <Minimize2 size={10} />}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
