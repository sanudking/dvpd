import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronRight, Lightbulb, ShieldAlert, Sparkles } from 'lucide-react';
import { MathProse } from './Math';

interface SectionHeaderProps {
  badge: string;
  badgeTone?: 'accent' | 'teal' | 'coral' | 'amber';
  title: string;
  subtitle: string;
  isMastered?: boolean;
  onToggleMastered?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  badgeTone = 'accent',
  title,
  subtitle,
  isMastered,
  onToggleMastered,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 16,
        paddingBottom: 20,
        marginBottom: 24,
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: 720 }}>
        <span className={`badge badge-${badgeTone}`} style={{ marginBottom: 10 }}>
          {badge}
        </span>
        <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 700, marginBottom: 8 }}>
          {title}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 15.5 }}>{subtitle}</p>
      </div>
      {onToggleMastered && (
        <button
          className={`btn ${isMastered ? 'btn-teal' : ''}`}
          onClick={onToggleMastered}
          style={{ flexShrink: 0 }}
        >
          <CheckCircle2 size={16} />
          {isMastered ? 'Mastered ✓' : 'Mark as Mastered'}
        </button>
      )}
    </div>
  );
};

export const Callout: React.FC<{
  kind: 'rule' | 'trap' | 'tip' | 'info';
  title: string;
  children: React.ReactNode;
}> = ({ kind, title, children }) => {
  const Icon =
    kind === 'rule'
      ? AlertTriangle
      : kind === 'trap'
      ? ShieldAlert
      : kind === 'tip'
      ? Lightbulb
      : Sparkles;
  const colorVar =
    kind === 'rule'
      ? 'var(--amber)'
      : kind === 'trap'
      ? 'var(--crimson)'
      : kind === 'tip'
      ? 'var(--teal)'
      : 'var(--accent)';

  return (
    <div className={`callout callout-${kind}`} style={{ margin: '16px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: colorVar, marginBottom: 4 }}>
        <Icon size={16} />
        <span>{title}</span>
      </div>
      <div style={{ fontSize: 14.5, color: 'var(--text)' }}>{children}</div>
    </div>
  );
};

export interface PracticeQuestionItem {
  id: string;
  source: string;
  question: string;
  answerSteps: string[];
  examTip?: string;
}

export const PracticeQABlock: React.FC<{
  title?: string;
  questions: PracticeQuestionItem[];
}> = ({ title = 'Exam & Tutorial Practice Questions (With Step-by-Step Answers)', questions }) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    questions.forEach((q) => (next[q.id] = true));
    setOpenIds(next);
  };

  const collapseAll = () => setOpenIds({});

  return (
    <div className="card" style={{ marginTop: 28 }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div>
          <span className="badge badge-amber" style={{ marginBottom: 6 }}>
            Topic Practice Bank
          </span>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>{title}</h2>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-sm" onClick={expandAll}>
            Reveal All Solutions
          </button>
          <button className="btn btn-sm" onClick={collapseAll}>
            Hide All
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {questions.map((q, idx) => {
          const isOpen = !!openIds[q.id];
          return (
            <div
              key={q.id}
              style={{
                border: '1px solid var(--border)',
                borderRadius: 10,
                background: 'var(--bg)',
                overflow: 'hidden',
              }}
            >
              <div style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 6 }}>
                  <span className="badge badge-accent">{q.source}</span>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--text-soft)' }}>
                    Q{idx + 1}
                  </span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 12 }}>
                  <MathProse text={q.question} />
                </div>
                <button
                  className={`btn btn-sm ${isOpen ? 'btn-primary' : ''}`}
                  onClick={() => toggle(q.id)}
                >
                  {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  {isOpen ? 'Hide Step-by-Step Solution' : 'Show Exam-Ready Solution'}
                </button>
              </div>

              {isOpen && (
                <div
                  style={{
                    borderTop: '1px solid var(--border)',
                    background: 'var(--bg-muted)',
                    padding: '14px 18px',
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--teal)', marginBottom: 8 }}>
                    Full Step-by-Step Answer (50/50 Standard)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {q.answerSteps.map((step, i) => (
                      <li key={i} style={{ fontSize: 14.5 }}>
                        <MathProse text={step} />
                      </li>
                    ))}
                  </ul>
                  {q.examTip && (
                    <div
                      style={{
                        marginTop: 10,
                        padding: '8px 12px',
                        borderRadius: 6,
                        background: 'var(--amber-soft)',
                        border: '1px solid var(--amber-border)',
                        fontSize: 13.5,
                      }}
                    >
                      <strong>Exam Mark Saver:</strong> <MathProse text={q.examTip} />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
