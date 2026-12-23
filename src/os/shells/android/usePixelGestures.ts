'use client';

import { useEffect, useState } from 'react';

interface UsePixelGesturesOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
  hasActiveApp: boolean;
  isShadeOpen: boolean;
  isDrawerOpen: boolean;
  onGoHome: () => void;
  onOpenRecents: () => void;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
  onOpenShade: () => void;
  onCloseShade: () => void;
}

export interface GestureTransform {
  x: number;
  y: number;
  scale: number;
  radius: number;
}

export interface BackIndicator {
  edge: 'left' | 'right';
  progress: number;
  y: number;
}

export function usePixelGestures({
  containerRef,
  hasActiveApp,
  isShadeOpen,
  isDrawerOpen,
  onGoHome,
  onOpenRecents,
  onOpenDrawer,
  onCloseDrawer,
  onOpenShade,
  onCloseShade,
}: UsePixelGesturesOptions) {
  const [gestureTransform, setGestureTransform] = useState<GestureTransform | null>(null);
  const [shadeProgress, setShadeProgress] = useState<number | null>(null);
  const [backIndicator, setBackIndicator] = useState<BackIndicator | null>(null);

  // Material 3 Touch Ripple Effect
  useEffect(() => {
    const dev = containerRef.current;
    if (!dev) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = (e.target as HTMLElement)?.closest(
        'button, .pixel-icon-target, .m3-expressive-tile, [data-ripple]'
      ) as HTMLElement | null;
      if (!target || target.hasAttribute('data-no-ripple')) return;

      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const ripple = document.createElement('span');
      ripple.className = 'pixel-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      if (getComputedStyle(target).position === 'static') {
        target.style.position = 'relative';
      }
      target.style.overflow = 'hidden';
      target.appendChild(ripple);

      setTimeout(() => ripple.remove(), 560);
    };

    dev.addEventListener('pointerdown', handlePointerDown);
    return () => dev.removeEventListener('pointerdown', handlePointerDown);
  }, [containerRef]);

  // Gestures: Nav, Left/Right Predictive Back, App Drawer Swipe-Up, Shade Pull-Down
  useEffect(() => {
    const dev = containerRef.current;
    if (!dev) return;

    let gestureType:
      | 'nav'
      | 'backLeft'
      | 'backRight'
      | 'openDrawer'
      | 'openShade'
      | 'closeShade'
      | null = null;
    let startX = 0;
    let startY = 0;
    let localY = 0;
    let devHeight = 0;

    const onPointerDown = (e: PointerEvent) => {
      const r = dev.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      devHeight = r.height;
      localY = y;

      const isInteractive = (e.target as HTMLElement).closest('button, input, textarea, a');

      if (isShadeOpen) {
        if ((e.target as HTMLElement).closest('[data-shade-handle]') || y > devHeight - 120) {
          gestureType = 'closeShade';
        } else if (x < 24 && !isInteractive) {
          gestureType = 'backLeft';
        } else if (x > r.width - 24 && !isInteractive) {
          gestureType = 'backRight';
        } else {
          gestureType = null;
          return;
        }
      } else if (y > devHeight - 38) {
        gestureType = 'nav';
      } else if (y < 48) {
        gestureType = 'openShade';
      } else if (x < 24 && (hasActiveApp || isDrawerOpen) && !isInteractive) {
        gestureType = 'backLeft';
      } else if (x > r.width - 24 && (hasActiveApp || isDrawerOpen) && !isInteractive) {
        gestureType = 'backRight';
      } else if (!hasActiveApp && !isDrawerOpen && !isInteractive && y > devHeight * 0.45) {
        gestureType = 'openDrawer';
      } else {
        gestureType = null;
        return;
      }

      startX = e.clientX;
      startY = e.clientY;

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp, { once: true });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!gestureType) return;
      const dx = e.clientX - startX;
      const dy = startY - e.clientY;

      if (gestureType === 'nav' && hasActiveApp) {
        const d = Math.max(0, dy);
        setGestureTransform({
          x: 0,
          y: -d * 0.35,
          scale: Math.max(0.65, 1 - d / 650),
          radius: 32,
        });
      } else if (gestureType === 'backLeft' && dx > 0) {
        const progress = Math.min(1, dx / 90);
        setBackIndicator({ edge: 'left', progress, y: localY });
        if (hasActiveApp && !isShadeOpen) {
          setGestureTransform({
            x: dx * 0.34,
            y: 0,
            scale: Math.max(0.88, 1 - dx / 950),
            radius: 28,
          });
        }
      } else if (gestureType === 'backRight' && dx < 0) {
        const absDx = -dx;
        const progress = Math.min(1, absDx / 90);
        setBackIndicator({ edge: 'right', progress, y: localY });
        if (hasActiveApp && !isShadeOpen) {
          setGestureTransform({
            x: -absDx * 0.34,
            y: 0,
            scale: Math.max(0.88, 1 - absDx / 950),
            radius: 28,
          });
        }
      } else if (gestureType === 'openShade') {
        const pullDown = Math.max(0, -dy);
        setShadeProgress(Math.min(1, pullDown / (devHeight * 0.4)));
      } else if (gestureType === 'closeShade') {
        const pushUp = Math.max(0, dy);
        setShadeProgress(Math.max(0, 1 - pushUp / (devHeight * 0.3)));
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      window.removeEventListener('pointermove', onPointerMove);
      if (!gestureType) return;

      const dx = e.clientX - startX;
      const dy = startY - e.clientY;
      const type = gestureType;
      gestureType = null;

      setGestureTransform(null);
      setShadeProgress(null);
      setBackIndicator(null);

      if (type === 'nav') {
        if (dy > 140) {
          onOpenRecents();
        } else if (dy > 42) {
          if (hasActiveApp) onGoHome();
          else if (isDrawerOpen) onCloseDrawer();
          else onOpenDrawer();
        }
      } else if (type === 'openDrawer') {
        if (dy > 55) onOpenDrawer();
      } else if (type === 'backLeft' && dx > 64) {
        if (isShadeOpen) onCloseShade();
        else if (isDrawerOpen) onCloseDrawer();
        else onGoHome();
      } else if (type === 'backRight' && -dx > 64) {
        if (isShadeOpen) onCloseShade();
        else if (isDrawerOpen) onCloseDrawer();
        else onGoHome();
      } else if (type === 'openShade') {
        if (-dy > devHeight * 0.12 || -dy > 50) onOpenShade();
      } else if (type === 'closeShade') {
        if (dy > devHeight * 0.08 || dy > 40) onCloseShade();
      }
    };

    dev.addEventListener('pointerdown', onPointerDown);
    return () => dev.removeEventListener('pointerdown', onPointerDown);
  }, [
    containerRef,
    hasActiveApp,
    isShadeOpen,
    isDrawerOpen,
    onGoHome,
    onOpenRecents,
    onOpenDrawer,
    onCloseDrawer,
    onOpenShade,
    onCloseShade,
  ]);

  return { gestureTransform, shadeProgress, backIndicator };
}
