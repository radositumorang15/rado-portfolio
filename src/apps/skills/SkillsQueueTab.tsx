'use client';

import React from 'react';
import { INSTALLING_SKILLS, CATEGORY_HUES } from './data';
import { DownloadCloud, Sparkles } from 'lucide-react';

export const SkillsQueueTab: React.FC = () => {
  const getMonogram = (name: string) =>
    name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        {INSTALLING_SKILLS.map((item, i) => {
          const hue = CATEGORY_HUES[item.category];
          const isDownloading = item.done > 0;
          const progressPercent = Math.round((item.done / item.steps.length) * 100);

          return (
            <div
              key={item.name}
              className="win-card p-4 transition-colors grid grid-cols-[44px_1fr] gap-3.5 items-start"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {/* 44x44 Monogram Icon */}
              <div
                style={{
                  background: `linear-gradient(135deg, hsl(${hue.h} 75% 50%), hsl(${hue.h + 35} 70% 35%))`,
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3)',
                }}
                className="w-11 h-11 rounded-[8px] flex items-center justify-center font-mono font-bold text-sm text-white shrink-0 shadow-sm"
              >
                {getMonogram(item.name)}
              </div>

              {/* Body */}
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--win-text-primary)] truncate m-0">
                      {item.name}
                    </p>
                    <p className="text-xs text-[var(--win-text-secondary)] m-0">
                      {item.category} &bull; Pipeline In-Progress
                    </p>
                  </div>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1 shrink-0 border border-[var(--win-control-stroke-default)]"
                    style={
                      isDownloading
                        ? {
                            backgroundColor: 'var(--win-accent-soft)',
                            color: 'var(--win-accent-text-primary)',
                            borderColor: 'var(--win-accent-default)',
                          }
                        : {
                            backgroundColor: 'var(--win-control-fill-rest)',
                            color: 'var(--win-text-secondary)',
                          }
                    }
                  >
                    <DownloadCloud size={12} className={isDownloading ? 'animate-bounce' : ''} />
                    <span>{isDownloading ? `Installing (${progressPercent}%)` : 'Pending'}</span>
                  </span>
                </div>

                {/* Windows 11 Progress Bar */}
                <div className="h-1.5 rounded-full bg-[var(--win-divider-stroke)] overflow-hidden relative my-2.5">
                  <div
                    style={{
                      width: `${progressPercent}%`,
                      backgroundColor: 'var(--win-accent-default)',
                    }}
                    className="h-full rounded-full transition-all duration-500 relative"
                  />
                </div>

                {/* Milestones / Steps */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {item.steps.map((step, stepIndex) => {
                    const isCompleted = stepIndex < item.done;
                    return (
                      <span
                        key={step}
                        className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                          isCompleted
                            ? 'font-medium'
                            : 'border-[var(--win-control-stroke-default)] text-[var(--win-text-tertiary)] border-dashed'
                        }`}
                        style={
                          isCompleted
                            ? {
                                backgroundColor: 'var(--win-accent-soft)',
                                borderColor: 'var(--win-accent-default)',
                                color: 'var(--win-accent-text-primary)',
                              }
                            : undefined
                        }
                      >
                        {isCompleted ? '✓ ' : '○ '}
                        {step}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Caption */}
      <div className="win-card p-3.5 flex items-center gap-2.5 text-xs text-[var(--win-text-secondary)]">
        <Sparkles size={14} className="text-amber-500 shrink-0" />
        <span>
          &ldquo;Progress is measured in shipped milestones, not in how skilled I feel.&rdquo;
        </span>
      </div>
    </div>
  );
};
