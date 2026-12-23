import React from 'react';

interface ProjectReadmeViewerProps {
  content: string;
  className?: string;
}

/**
 * Parses inline formatting like **bold** and `code` safely into React nodes.
 */
function parseInline(text: string): React.ReactNode {
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[var(--win-text-primary)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded-[4px] bg-[var(--win-control-fill-rest)] font-mono text-[10px] border border-[var(--win-control-stroke-default)]"
          style={{ color: 'var(--win-accent-text-primary)' }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export const ProjectReadmeViewer: React.FC<ProjectReadmeViewerProps> = ({ content, className = '' }) => {
  const lines = content.split('\n');

  return (
    <div className={`flex flex-col gap-1 text-[11px] text-[var(--win-text-secondary)] ${className}`}>
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (line.startsWith('## ')) {
          return (
            <h3
              key={idx}
              className="text-xs font-semibold mt-2 mb-1 pb-1 border-b border-[var(--win-divider-stroke)] flex items-center gap-1.5"
              style={{ color: 'var(--win-accent-text-primary)' }}
            >
              <span
                className="w-1 h-3 rounded-full"
                style={{ backgroundColor: 'var(--win-accent-default)' }}
              />
              {parseInline(line.slice(3))}
            </h3>
          );
        }

        if (line.startsWith('### ')) {
          return (
            <h4
              key={idx}
              className="text-[11px] font-semibold text-[var(--win-text-primary)] mt-2 mb-0.5 uppercase tracking-wider"
            >
              {parseInline(line.slice(4))}
            </h4>
          );
        }

        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1 leading-relaxed">
              <span
                className="font-semibold text-[10px] select-none shrink-0 mt-0.5"
                style={{ color: 'var(--win-accent-default)' }}
              >
                •
              </span>
              <span className="flex-1">{parseInline(line.slice(2))}</span>
            </div>
          );
        }

        const orderedMatch = line.match(/^(\d+)\.\s+(.*)$/);
        if (orderedMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1 leading-relaxed">
              <span
                className="font-mono text-[10px] font-semibold shrink-0 mt-0.5"
                style={{ color: 'var(--win-accent-text-primary)' }}
              >
                {orderedMatch[1]}.
              </span>
              <span className="flex-1">{parseInline(orderedMatch[2])}</span>
            </div>
          );
        }

        return (
          <p key={idx} className="leading-relaxed text-[var(--win-text-secondary)] m-0">
            {parseInline(line)}
          </p>
        );
      })}
    </div>
  );
};
