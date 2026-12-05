import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  FileWarning,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { NAV_SECTIONS, type SectionId } from '../data/syllabusData';
import { MathTex } from '../components/Math';
import { Callout } from '../components/ModuleHelpers';

interface OverviewSectionProps {
  onNavigate: (id: SectionId) => void;
  mastered: Record<string, boolean>;
  tfScore: { correct: number; attempted: number };
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  onNavigate,
  mastered,
  tfScore,
}) => {
  const coreModules = NAV_SECTIONS.filter(
    (s) => s.group === 'post-midsem' || s.group === 'pre-midsem'
  );
  const masteredCount = coreModules.filter((m) => mastered[m.id]).length;

  return (
    <div>
      {/* Hero Banner */}
      <div
        className="card"
        style={{
          background:
            'linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-elevated) 55%, var(--teal-soft) 100%)',
          borderColor: 'var(--border-strong)',
          marginBottom: 24,
          padding: '28px 28px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <span className="badge badge-accent">CSDC0207 • End-Sem Masterclass</span>
          <span className="badge badge-teal">Target: 50 / 50 Full Marks</span>
          <span className="badge badge-coral">PCA / Dimensionality Reduction Excluded</span>
        </div>
        <h1 style={{ fontSize: 'clamp(1.45rem, 3.2vw, 2.6rem)', fontWeight: 700, marginBottom: 10, overflowWrap: 'break-word' }}>
          Data Visualization for Product Design
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 16, maxWidth: 780, marginBottom: 20 }}>
          An interactive visual textbook and exam simulator covering 100% of your 39+ course sources:
          post-midsem algorithms & visualization theory, pre-midsem statistical & plotting foundations,
          all 10 long-type past-paper numericals, and a rapid-fire True/False + Justification drill.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button className="btn btn-primary" onClick={() => onNavigate('m1-distances')}>
            Start Part 1: Post-Midsem Core
            <ArrowRight size={16} />
          </button>
          <button className="btn" onClick={() => onNavigate('numericals')}>
            <Calculator size={16} />
            10 Long Numericals (Step-by-Step)
          </button>
          <button className="btn" onClick={() => onNavigate('tf-drill')}>
            <ShieldCheck size={16} />
            True / False Justification Drill
          </button>
        </div>
      </div>

      {/* Exam Rule #1 */}
      <Callout kind="rule" title="Exam Rule #1 (From Dec 2024 & Dec 2025 End-Sem Question Papers)">
        <strong>Single-word answers will NOT be evaluated.</strong> Credit is awarded strictly for
        answers showing <strong>intermediate steps, explicit formulas, mathematical proofs, and written
        justifications</strong>. Never write just &ldquo;True&rdquo;, &ldquo;False&rdquo;, or &ldquo;No&rdquo;
        without proving why!
      </Callout>

      {/* Live Study Progress Metrics */}
      <div className="grid-3" style={{ margin: '22px 0' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>
              Modules Mastered
            </span>
            <BookOpen size={17} color="var(--accent)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'var(--serif)' }}>
            {masteredCount} / {coreModules.length}
          </div>
          <div style={{ height: 6, borderRadius: 99, background: 'var(--bg-muted)', marginTop: 10, overflow: 'hidden' }}>
            <div
              style={{
                width: `${(masteredCount / coreModules.length) * 100}%`,
                height: '100%',
                background: 'var(--teal)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>
              Long Numericals Bank
            </span>
            <Award size={17} color="var(--coral)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'var(--serif)' }}>
            10 Solved
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
            Dec 2025, Dec 2024, T2/T3 &amp; Lecture Keys
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>
              T/F Justification Drill
            </span>
            <Sparkles size={17} color="var(--teal)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'var(--serif)' }}>
            {tfScore.correct} / {tfScore.attempted || 18}
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
            {tfScore.attempted === 0
              ? '18 trick questions waiting to drill'
              : `${tfScore.attempted} of 18 attempted with justifications`}
          </p>
        </div>
      </div>

      {/* Syllabus Map */}
      <div className="grid-2" style={{ marginTop: 24 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span className="badge badge-coral">Part 1 • Highest Weightage</span>
            <Compass size={18} color="var(--coral)" />
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Post-Midsem Core Modules</h2>
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 16 }}>
            Carries the bulk of numericals, proofs, and visual critique marks in the End-Sem paper.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {NAV_SECTIONS.filter((s) => s.group === 'post-midsem').map((m) => (
              <button
                key={m.id}
                onClick={() => onNavigate(m.id)}
                className="card-subtle"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  textAlign: 'left',
                  border: '1px solid var(--border)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14.5 }}>{m.shortLabel}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{m.title}</div>
                </div>
                {mastered[m.id] ? (
                  <CheckCircle2 size={18} color="var(--teal)" />
                ) : (
                  <ArrowRight size={16} color="var(--text-soft)" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span className="badge badge-accent">Part 2 • Analytical &amp; Plots</span>
            <Layers size={18} color="var(--accent)" />
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Pre-Midsem Essentials</h2>
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 16 }}>
            Heavily tested in boxplot interpretation, proofs{' '}
            <span style={{ whiteSpace: 'nowrap' }}>(<MathTex math="Y=-5X+2" />)</span>, preprocessing, and T/F traps.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {NAV_SECTIONS.filter((s) => s.group === 'pre-midsem').map((m) => (
              <button
                key={m.id}
                onClick={() => onNavigate(m.id)}
                className="card-subtle"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  textAlign: 'left',
                  border: '1px solid var(--border)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14.5 }}>{m.shortLabel}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{m.title}</div>
                </div>
                {mastered[m.id] ? (
                  <CheckCircle2 size={18} color="var(--teal)" />
                ) : (
                  <ArrowRight size={16} color="var(--text-soft)" />
                )}
              </button>
            ))}
          </div>

          <div
            style={{
              marginTop: 16,
              padding: '12px 14px',
              borderRadius: 8,
              background: 'var(--crimson-soft)',
              border: '1px solid var(--crimson-border)',
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start',
            }}
          >
            <FileWarning size={18} color="var(--crimson)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 13 }}>
              <strong>Scope Boundary Reminder:</strong> Dimensionality reduction techniques such as{' '}
              <strong>PCA</strong> are explicitly excluded from this End-Sem assessment scope. Focus your
              matrix energy on <strong>Sample Covariance <MathTex math="S" />, <MathTex math="S^{-1}" />, and Mahalanobis Distance</strong>!
            </div>
          </div>
        </div>
      </div>

      {/* PPDAC & Exam Strategy Quick Guide */}
      <div className="card" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10 }}>
          50/50 Exam Execution Checklist
        </h2>
        <div className="grid-auto">
          <div className="card-subtle">
            <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>
              1. Formula First, Plug-in Second
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
              Write the symbolic formula (Entropy, <MathTex math="IG" />, Mahalanobis, IQR fences) before plugging numbers
              so partial/full step credit is locked in.
            </p>
          </div>
          <div className="card-subtle">
            <div style={{ fontWeight: 700, color: 'var(--teal)', marginBottom: 4 }}>
              2. Always Normalize Before Distances
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
              Unscaled large-range features (Income in lakhs vs Age) hijack Euclidean/Manhattan distances.
              State Min–Max or Z-score when comparing multi-unit attributes.
            </p>
          </div>
          <div className="card-subtle">
            <div style={{ fontWeight: 700, color: 'var(--coral)', marginBottom: 4 }}>
              3. Justify Every True/False
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
              For False statements, give a crisp counterexample (e.g. <MathTex math="p=0,q=1,z=2" /> for Squared Euclidean;
              equilateral <MathTex math="\sqrt{2}" /> triangle for One-Hot ordinal data).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
