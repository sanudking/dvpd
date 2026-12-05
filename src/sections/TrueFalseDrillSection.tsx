import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, ShieldAlert, XCircle } from 'lucide-react';
import { TRUE_FALSE_QUESTIONS } from '../data/syllabusData';
import { MathProse } from '../components/Math';
import { Callout, SectionHeader } from '../components/ModuleHelpers';

interface Props {
  tfResults: Record<string, { choice: boolean | null; selfGrade: 'full' | 'miss' | null; userReason: string }>;
  onUpdateTf: (id: string, val: { choice: boolean | null; selfGrade: 'full' | 'miss' | null; userReason: string }) => void;
  onResetTf: () => void;
}

export const TrueFalseDrillSection: React.FC<Props> = ({ tfResults, onUpdateTf, onResetTf }) => {
  const [topicFilter, setTopicFilter] = useState<string>('All');

  const topics = useMemo(
    () => ['All', ...Array.from(new Set(TRUE_FALSE_QUESTIONS.map((q) => q.topic)))],
    []
  );

  const visible = TRUE_FALSE_QUESTIONS.filter(
    (q) => topicFilter === 'All' || q.topic === topicFilter
  );

  const stats = useMemo(() => {
    let attempted = 0;
    let full = 0;
    let choiceCorrect = 0;
    TRUE_FALSE_QUESTIONS.forEach((q) => {
      const r = tfResults[q.id];
      if (r && r.choice !== null) {
        attempted++;
        if (r.choice === q.answer) choiceCorrect++;
        if (r.selfGrade === 'full') full++;
      }
    });
    return { attempted, full, choiceCorrect };
  }, [tfResults]);

  return (
    <div>
      <SectionHeader
        badge="Exam Drill • 18 Trick Questions"
        badgeTone="coral"
        title="True / False + Justification Exam Simulator"
        subtitle="Remember Exam Rule #1: single-word True/False gets ZERO marks. Pick your answer, write your proof/counterexample, then verify!"
      />

      <Callout kind="trap" title="No Justification = 0 Marks">
        In both Dec 2024 and Dec 2025 End-Sem papers, True/False without a clear mathematical reason or
        counterexample receives zero credit. Practice typing a 1-sentence reason before revealing the key!
      </Callout>

      {/* Scoreboard & Controls */}
      <div className="card" style={{ marginBottom: 20, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Attempted</div>
            <div className="mono" style={{ fontSize: 20, fontWeight: 700 }}>
              {stats.attempted} / {TRUE_FALSE_QUESTIONS.length}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>T/F Selection Right</div>
            <div className="mono" style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>
              {stats.choiceCorrect}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Full Marks (Choice + Proof)</div>
            <div className="mono" style={{ fontSize: 20, fontWeight: 700, color: 'var(--teal)' }}>
              {stats.full}
            </div>
          </div>
        </div>
        <button className="btn btn-sm" onClick={onResetTf}>
          <RotateCcw size={14} /> Reset Drill
        </button>
      </div>

      {/* Topic Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
        {topics.map((t) => (
          <button
            key={t}
            className={`btn btn-sm btn-pill ${topicFilter === t ? 'btn-primary' : ''}`}
            onClick={() => setTopicFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Question Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {visible.map((q, idx) => {
          const state = tfResults[q.id] ?? { choice: null, selfGrade: null, userReason: '' };
          const answered = state.choice !== null;
          const isRight = state.choice === q.answer;

          return (
            <div
              key={q.id}
              className="card"
              style={{
                borderColor: answered
                  ? isRight
                    ? 'var(--teal-border)'
                    : 'var(--crimson-border)'
                  : 'var(--border)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span className="badge badge-accent">{q.topic}</span>
                  <span className="badge badge-amber">{q.source}</span>
                </div>
                <span className="mono" style={{ fontSize: 12, color: 'var(--text-soft)' }}>
                  Drill #{idx + 1}
                </span>
              </div>

              <div style={{ fontSize: 15.5, fontWeight: 600, marginBottom: 12 }}>
                <MathProse text={q.statement} />
              </div>

              <textarea
                placeholder="Type your 1-sentence justification or counterexample here before clicking True/False..."
                value={state.userReason}
                onChange={(e) =>
                  onUpdateTf(q.id, { ...state, userReason: e.target.value })
                }
                rows={2}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg)',
                  fontSize: 13.5,
                  marginBottom: 12,
                  resize: 'vertical',
                }}
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <button
                  className={`btn btn-sm ${state.choice === true ? 'btn-primary' : ''}`}
                  onClick={() => onUpdateTf(q.id, { ...state, choice: true })}
                >
                  True
                </button>
                <button
                  className={`btn btn-sm ${state.choice === false ? 'btn-primary' : ''}`}
                  onClick={() => onUpdateTf(q.id, { ...state, choice: false })}
                >
                  False
                </button>
                {answered && (
                  <span
                    className={`badge ${isRight ? 'badge-teal' : 'badge-crimson'}`}
                    style={{ marginLeft: 6 }}
                  >
                    {isRight ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                    Answer is {q.answer ? 'TRUE' : 'FALSE'}
                  </span>
                )}
              </div>

              {answered && (
                <div
                  className="card-subtle"
                  style={{
                    marginTop: 14,
                    borderLeft: `4px solid ${isRight ? 'var(--teal)' : 'var(--crimson)'}`,
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--teal)', marginBottom: 4 }}>
                    50/50 Model Justification
                  </div>
                  <div style={{ fontSize: 14.5, marginBottom: 8 }}>
                    <MathProse text={q.justification} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--amber)' }}>
                    <ShieldAlert size={14} />
                    <strong>Trap Note:</strong> <MathProse text={q.trapNote} />
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 12.5, color: 'var(--text-muted)', alignSelf: 'center' }}>
                      Did your justification match the key?
                    </span>
                    <button
                      className={`btn btn-sm ${state.selfGrade === 'full' ? 'btn-teal' : ''}`}
                      onClick={() => onUpdateTf(q.id, { ...state, selfGrade: 'full' })}
                    >
                      Yes — Claim Full Marks
                    </button>
                    <button
                      className={`btn btn-sm ${state.selfGrade === 'miss' ? 'btn-primary' : ''}`}
                      onClick={() => onUpdateTf(q.id, { ...state, selfGrade: 'miss' })}
                    >
                      Need to Review Proof
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
