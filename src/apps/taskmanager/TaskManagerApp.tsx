'use client';

import React, { useState, useEffect } from 'react';
import { Activity, Cpu, HardDrive, Wifi, CheckCircle2 } from 'lucide-react';

interface ProcessItem {
  name: string;
  type: string;
  cpu: number;
  memory: number;
  status: string;
}

const PROCESSES: ProcessItem[] = [
  { name: 'React DOM 19', type: 'Core Renderer', cpu: 3.8, memory: 74.2, status: 'Running' },
  { name: 'Next.js 16 App Router', type: 'Server Engine', cpu: 2.9, memory: 88.5, status: 'Running' },
  { name: 'Tailwind CSS 4', type: 'JIT Compiler', cpu: 0.6, memory: 42.1, status: 'Running' },
  { name: 'Web Audio API Synth', type: 'Sound Engine', cpu: 0.3, memory: 18.4, status: 'Running' },
  { name: 'Framer Motion Engine', type: 'Physics Core', cpu: 1.2, memory: 31.8, status: 'Running' },
  { name: 'Material Color Utilities', type: 'Monet Engine', cpu: 0.4, memory: 14.2, status: 'Running' },
];

export const TaskManagerApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'processes' | 'performance'>('processes');
  const [cpuHistory, setCpuHistory] = useState<number[]>([12, 14, 11, 16, 13, 15, 12, 18, 14, 13]);
  const [currentCpu, setCurrentCpu] = useState<number>(14);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = Math.floor(10 + Math.random() * 12);
      setCurrentCpu(next);
      setCpuHistory((prev) => [...prev.slice(1), next]);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full bg-[var(--rn-surface)] text-[var(--rn-text)] text-xs select-none">
      {/* Top Command / Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-[var(--rn-border)] bg-[var(--rn-surface-alt)]">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTab('processes')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--rn-radius-control)] transition-colors cursor-pointer ${
              activeTab === 'processes'
                ? 'bg-[var(--rn-accent-soft)] text-[var(--rn-text)] font-semibold'
                : 'text-[var(--rn-text-muted)] hover:bg-[var(--rn-accent-soft)]/50'
            }`}
          >
            <Activity size={14} style={{ color: 'var(--rn-accent)' }} />
            <span>Processes</span>
          </button>
          <button
            onClick={() => setActiveTab('performance')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--rn-radius-control)] transition-colors cursor-pointer ${
              activeTab === 'performance'
                ? 'bg-[var(--rn-accent-soft)] text-[var(--rn-text)] font-semibold'
                : 'text-[var(--rn-text-muted)] hover:bg-[var(--rn-accent-soft)]/50'
            }`}
          >
            <Cpu size={14} className="text-emerald-500" />
            <span>Performance</span>
          </button>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-[var(--rn-text-muted)]">
          <span>
            CPU: <strong style={{ color: 'var(--rn-accent)' }}>{currentCpu}%</strong>
          </span>
          <span>•</span>
          <span>
            RAM: <strong className="text-emerald-500">269 MB</strong> / 16 GB
          </span>
        </div>
      </div>

      {/* Main Tab Content */}
      {activeTab === 'processes' ? (
        <div className="flex-1 overflow-auto p-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--rn-border)] text-[11px] text-[var(--rn-text-muted)]">
                <th className="pb-2 font-medium pl-3">Name</th>
                <th className="pb-2 font-medium">Type</th>
                <th className="pb-2 font-medium text-right pr-4">CPU</th>
                <th className="pb-2 font-medium text-right pr-4">Memory</th>
                <th className="pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--rn-border)]">
              {PROCESSES.map((proc) => (
                <tr key={proc.name} className="hover:bg-[var(--rn-accent-soft)]/40 transition-colors">
                  <td className="py-2.5 pl-3 font-medium text-[var(--rn-text)] flex items-center gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--rn-accent)' }}
                    />
                    <span className="truncate">{proc.name}</span>
                  </td>
                  <td className="py-2.5 text-[var(--rn-text-muted)]">{proc.type}</td>
                  <td className="py-2.5 text-right pr-4 font-mono text-[var(--rn-text)]">
                    {proc.cpu.toFixed(1)}%
                  </td>
                  <td className="py-2.5 text-right pr-4 font-mono text-[var(--rn-text)]">
                    {proc.memory.toFixed(1)} MB
                  </td>
                  <td className="py-2.5 text-emerald-500 flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    <span>{proc.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex-1 p-4 flex flex-col gap-3.5 overflow-auto">
          {/* CPU Metric Card */}
          <div className="p-3.5 rounded-[var(--rn-radius-card)] bg-[var(--rn-surface-alt)] border border-[var(--rn-border)] flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu size={16} style={{ color: 'var(--rn-accent)' }} />
                <span className="font-semibold text-[var(--rn-text)]">CPU utilization</span>
              </div>
              <span className="text-lg font-semibold font-mono" style={{ color: 'var(--rn-accent)' }}>
                {currentCpu}%
              </span>
            </div>
            {/* Realtime SVG Chart */}
            <div className="h-20 w-full bg-[var(--rn-surface)] rounded-[4px] border border-[var(--rn-border)] relative overflow-hidden flex items-end px-1 pt-2">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
                <polyline
                  fill="var(--rn-accent-soft)"
                  stroke="var(--rn-accent)"
                  strokeWidth="2"
                  points={cpuHistory
                    .map((val, idx) => `${(idx / (cpuHistory.length - 1)) * 100},${40 - (val / 30) * 40}`)
                    .join(' ')}
                />
              </svg>
            </div>
            <div className="flex justify-between text-[11px] text-[var(--rn-text-muted)]">
              <span>Speed: 3.20 GHz</span>
              <span>Processes: 6</span>
              <span>Uptime: 0:14:22</span>
            </div>
          </div>

          {/* Quick Hardware Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-[var(--rn-radius-card)] bg-[var(--rn-surface-alt)] border border-[var(--rn-border)] flex items-center gap-3">
              <HardDrive size={20} className="text-amber-500 shrink-0" />
              <div>
                <p className="text-[var(--rn-text-muted)] text-[10px]">Disk activity</p>
                <p className="font-semibold text-[var(--rn-text)]">0.1 MB/s (Optimal)</p>
              </div>
            </div>
            <div className="p-3 rounded-[var(--rn-radius-card)] bg-[var(--rn-surface-alt)] border border-[var(--rn-border)] flex items-center gap-3">
              <Wifi size={20} className="text-emerald-500 shrink-0" />
              <div>
                <p className="text-[var(--rn-text-muted)] text-[10px]">Network throughput</p>
                <p className="font-semibold text-[var(--rn-text)]">1.4 Mbps (Broadband)</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="px-4 py-2 bg-[var(--rn-surface-alt)] border-t border-[var(--rn-border)] flex items-center justify-between text-[11px] text-[var(--rn-text-muted)]">
        <span>
          Press{' '}
          <kbd className="px-1.5 py-0.5 rounded-[4px] bg-[var(--rn-surface)] border border-[var(--rn-border)] text-[var(--rn-text)] font-mono text-[10px]">
            Ctrl + Shift + Esc
          </kbd>{' '}
          anytime
        </span>
        <span>Task Manager</span>
      </div>
    </div>
  );
};
