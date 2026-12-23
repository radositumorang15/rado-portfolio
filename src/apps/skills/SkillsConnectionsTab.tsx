'use client';

import React, { useState } from 'react';
import { GITHUB_PROJECTS, INSTALLED_SKILLS } from './data';

export const SkillsConnectionsTab: React.FC = () => {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [hoveredCol, setHoveredCol] = useState<string | null>(null);

  const projectKeys = Object.keys(GITHUB_PROJECTS);

  const getCaption = () => {
    if (hoveredRow !== null && hoveredCol !== null) {
      const skill = INSTALLED_SKILLS[hoveredRow];
      const project = GITHUB_PROJECTS[hoveredCol];
      if (skill && project) {
        const isUsed = skill.projects.includes(hoveredCol);
        return isUsed
          ? `${skill.name} is shipped and verified in the ${project.name} GitHub repository.`
          : `${skill.name} is not utilized in ${project.name}.`;
      }
    }
    if (hoveredRow !== null) {
      const skill = INSTALLED_SKILLS[hoveredRow];
      if (skill) {
        const names = skill.projects.map((k) => GITHUB_PROJECTS[k]?.name).filter(Boolean);
        return `${skill.name} is shipped across ${names.join(', ')}.`;
      }
    }
    return 'Hover over any cell or technology to inspect cross-project relationships on GitHub.';
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-x-auto scrollbar-thin border border-[var(--win-card-stroke-default)] rounded-[8px] bg-[var(--win-card-bg-default)]">
        <table className="w-full text-xs text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-[var(--win-divider-stroke)] bg-[var(--win-card-bg-secondary)]">
              <th className="p-3 font-semibold text-[var(--win-text-primary)] w-44 sticky left-0 bg-[var(--win-layer-bg)] z-10">
                Technology / Skill
              </th>
              {projectKeys.map((key) => {
                const meta = GITHUB_PROJECTS[key];
                const isColHl = hoveredCol === key;
                return (
                  <th
                    key={key}
                    onMouseEnter={() => setHoveredCol(key)}
                    onMouseLeave={() => setHoveredCol(null)}
                    className={`p-2.5 text-center font-medium transition-colors ${
                      isColHl
                        ? 'text-[var(--win-text-primary)] bg-[var(--win-subtle-fill-hover)]'
                        : 'text-[var(--win-text-secondary)]'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1">
                      <span
                        style={{ backgroundColor: meta.color }}
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                      />
                      <span className="truncate">{meta.name}</span>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {INSTALLED_SKILLS.map((skill, r) => {
              const isRowHl = hoveredRow === r;
              return (
                <tr
                  key={skill.name}
                  onMouseEnter={() => setHoveredRow(r)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className={`border-b border-[var(--win-divider-stroke)] transition-colors ${
                    isRowHl ? 'bg-[var(--win-subtle-fill-hover)]' : 'hover:bg-[var(--win-subtle-fill-hover)]'
                  }`}
                >
                  <td className="p-2.5 font-medium text-[var(--win-text-primary)] sticky left-0 bg-[var(--win-layer-bg)] z-10 whitespace-nowrap">
                    {skill.name}
                  </td>
                  {projectKeys.map((colKey) => {
                    const isUsed = skill.projects.includes(colKey);
                    const isCellHl = hoveredRow === r && hoveredCol === colKey;
                    const meta = GITHUB_PROJECTS[colKey];
                    return (
                      <td
                        key={colKey}
                        onMouseEnter={() => {
                          setHoveredRow(r);
                          setHoveredCol(colKey);
                        }}
                        onMouseLeave={() => {
                          setHoveredCol(null);
                        }}
                        className={`p-2.5 text-center transition-all ${
                          isCellHl ? 'bg-[var(--win-control-fill-hover)]' : ''
                        }`}
                      >
                        <div className="flex items-center justify-center">
                          {isUsed ? (
                            <span
                              style={{
                                backgroundColor: meta.color,
                                boxShadow: `0 0 8px ${meta.color}66`,
                              }}
                              className="w-3.5 h-3.5 rounded-full inline-block transition-transform hover:scale-125"
                            />
                          ) : (
                            <span className="w-2 h-2 rounded-full border border-[var(--win-control-stroke-secondary)] inline-block opacity-45" />
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Dynamic Caption */}
      <div className="win-card p-3 text-xs text-[var(--win-text-secondary)] flex items-center gap-2">
        <span
          className="w-2 h-2 rounded-full animate-pulse shrink-0"
          style={{ backgroundColor: 'var(--win-accent-default)' }}
        />
        <span className="leading-snug">{getCaption()}</span>
      </div>
    </div>
  );
};
