import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, Eye, EyeOff } from 'lucide-react';
import { LONG_NUMERICALS } from '../data/syllabusData';
import { MathProse } from '../components/Math';
import { Callout, SectionHeader } from '../components/ModuleHelpers';

interface Props {
  isMastered: boolean;
  onToggleMastered: () => void;
}

export const LongNumericalsSection: React.FC<Props> = ({ isMastered, onToggleMastered }) => {
  const [filter, setFilter] = useState<'All' | 'Post-Midsem' | 'Pre-Midsem' | 'Hybrid'>('All');
  const [revealedSteps, setRevealedSteps] = useState<Record<number, number>>({ 1: 1 });
  const [solvedIds, setSolvedIds] = useState<Record<number, boolean>>({});

  const visible = LONG_NUMERICALS.filter((n) => filter === 'All' || n.category === filter);

  const revealNextStep = (id: number, maxSteps: number) => {
    setRevealedSteps((prev) => ({
      ...prev,
      [id]: Math.min(maxSteps, (prev[id] ?? 0) + 1),
    }));
  };

  const revealAllFor = (id: number, maxSteps: number) => {
    setRevealedSteps((prev) => ({ ...prev, [id]: maxSteps }));
  };

  const hideAllFor = (id: number) => {
    setRevealedSteps((prev) => ({ ...prev, [id]: 0 }));
  };

  return (
    <div>
      <SectionHeader
        badge="Exam Numericals • Full Step-by-Step Bank"
        badgeTone="amber"
        title="10 Most Important Long-Type Numericals"
        subtitle="Drawn directly from Dec 2025, Dec 2024, Tutorial Sheets, and Lecture Notes—showing every intermediate calculation and matrix step."
        isMastered={isMastered}
        onToggleMastered={onToggleMastered}
      />

      <Callout kind="rule" title="How to Practice for 50/50">
        Work each step on paper first, then click <strong>Reveal Next Step</strong> to verify your exact intermediate numbers (especially <MathProse text="$S$, $S^{-1}$, $IG$, and $1/d$ weights" />).
      </Callout>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, margin: '18px 0' }}>
        <div className="tab-group">
          {(['All', 'Post-Midsem', 'Pre-Midsem', 'Hybrid'] as const).map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className="btn btn-sm"
            onClick={() => {
              const next: Record<number, number> = {};
              LONG_NUMERICALS.forEach((n) => (next[n.id] = n.steps.length));
              setRevealedSteps(next);
            }}
          >
            <Eye size={14} /> Expand All 10
          </button>
          <button className="btn btn-sm" onClick={() => setRevealedSteps({})}>
            <EyeOff size={14} /> Collapse All
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {visible.map((num) => {
          const shownCount = revealedSteps[num.id] ?? 0;
          const isSolved = !!solvedIds[num.id];
          return (
            <div key={num.id} className="card" style={{ borderColor: isSolved ? 'var(--teal-border)' : 'var(--border-strong)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  <span className="badge badge-accent">Numerical #{num.id}</span>
                  <span className="badge badge-coral">{num.source}</span>
                  <span className="badge badge-amber">{num.marks}</span>
                </div>
                <button
                  className={`btn btn-sm ${isSolved ? 'btn-teal' : ''}`}
                  onClick={() => setSolvedIds((p) => ({ ...p, [num.id]: !p[num.id] }))}
                >
                  <CheckCircle2 size={14} />
                  {isSolved ? 'Solved ✓' : 'Mark Practiced'}
                </button>
              </div>

              <h2 style={{ fontSize: 19.5, fontWeight: 700, marginBottom: 8 }}>{num.title}</h2>
              <div style={{ fontSize: 15, color: 'var(--text)', marginBottom: 14 }}>
                <MathProse text={num.problem} />
              </div>

              {num.tableData && (
                <div className="table-wrap" style={{ marginBottom: 14 }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        {num.tableData.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {num.tableData.rows.map((row, idx) => (
                        <tr
                          key={idx}
                          style={
                            idx === num.tableData!.rows.length - 1
                              ? { background: 'var(--amber-soft)', fontWeight: 600 }
                              : undefined
                          }
                        >
                          {row.map((cell, ci) => (
                            <td key={ci} className={ci >= 4 ? 'mono' : undefined}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Step Controls */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: shownCount > 0 ? 14 : 0 }}>
                {shownCount < num.steps.length && (
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => revealNextStep(num.id, num.steps.length)}
                  >
                    <ChevronRight size={14} />
                    Reveal Step {shownCount + 1} of {num.steps.length}
                  </button>
                )}
                {shownCount < num.steps.length ? (
                  <button
                    className="btn btn-sm"
                    onClick={() => revealAllFor(num.id, num.steps.length)}
                  >
                    Show Complete Solution
                  </button>
                ) : (
                  <button className="btn btn-sm" onClick={() => hideAllFor(num.id)}>
                    <ChevronDown size={14} /> Hide Steps
                  </button>
                )}
              </div>

              {/* Revealed Steps */}
              {shownCount > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {num.steps.slice(0, shownCount).map((step, idx) => (
                    <div
                      key={idx}
                      className="card-subtle"
                      style={{
                        borderLeft: '4px solid var(--accent)',
                        whiteSpace: 'pre-line',
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--accent)', marginBottom: 4 }}>
                        {step.title}
                      </div>
                      <div style={{ fontSize: 14.5 }}>
                        <MathProse text={step.body} />
                      </div>
                    </div>
                  ))}

                  {shownCount === num.steps.length && (
                    <div
                      style={{
                        padding: '10px 14px',
                        borderRadius: 8,
                        background: 'var(--teal-soft)',
                        border: '1px solid var(--teal-border)',
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      Final Exam Check: {num.finalSummary}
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
