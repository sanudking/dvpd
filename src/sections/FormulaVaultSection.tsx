import React, { useState } from 'react';
import { FORMULA_VAULT } from '../data/syllabusData';
import { MathProse, MathTex } from '../components/Math';
import { SectionHeader } from '../components/ModuleHelpers';

export const FormulaVaultSection: React.FC = () => {
  const [cat, setCat] = useState('All');
  const cats = ['All', 'Distance & Metrics', 'k-NN & Decision Trees', 'Pre-Midsem Stats & Prep'];

  const visible = FORMULA_VAULT.filter((f) => cat === 'All' || f.category === cat);

  return (
    <div>
      <SectionHeader
        badge="Last-Minute Revision • Cheat Sheet"
        badgeTone="teal"
        title="Complete Formula & Exam Trap Vault"
        subtitle="Every key equation, metric axiom, and exam trap across Units I–V in one clean place."
      />

      <div className="tab-group" style={{ marginBottom: 18 }}>
        {cats.map((c) => (
          <button
            key={c}
            className={`tab-btn ${cat === c ? 'active' : ''}`}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {visible.map((f) => (
          <div key={f.name} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>
                <MathProse text={f.name} />
              </h3>
              <span className="badge badge-accent">{f.category}</span>
            </div>
            <div className="card-subtle" style={{ marginBottom: 10 }}>
              <MathTex math={f.latex} block />
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              <strong>When to use:</strong> <MathProse text={f.whenToUse} />
            </div>
            {f.examTrap && (
              <div style={{ fontSize: 13.5, color: 'var(--crimson)', marginTop: 6 }}>
                <strong>Exam Trap:</strong> <MathProse text={f.examTrap} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
