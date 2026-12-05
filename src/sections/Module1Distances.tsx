import React, { useMemo, useState } from 'react';
import { MathProse, MathTex } from '../components/Math';
import { Callout, PracticeQABlock, SectionHeader, type PracticeQuestionItem } from '../components/ModuleHelpers';

interface Props {
  isMastered: boolean;
  onToggleMastered: () => void;
}

type MetricMode = 'euclidean' | 'manhattan' | 'minkowski' | 'chebyshev' | 'squared';

const M1_QUESTIONS: PracticeQuestionItem[] = [
  {
    id: 'm1-q1',
    source: 'End-Sem Dec 2025',
    question:
      'Is Mahalanobis distance a metric? Also, do both Euclidean and squared Euclidean distance qualify as a metric? Prove for all three with examples.',
    answerSteps: [
      '**Euclidean Distance ($L_2$) — YES, Metric:** Satisfies (1) Non-negativity $\\sqrt{\\sum(x_i-y_i)^2} \\ge 0$, (2) Identity ($=0 \\iff x=y$), (3) Symmetry ($|x_i-y_i|=|y_i-x_i|$), and (4) Triangle inequality $d(p,z) \\le d(p,q)+d(q,z)$ (by Minkowski inequality). Example: $p=(0,0), q=(3,0), z=(3,4) \\implies d(p,z)=5 \\le 3+4=7$.',
      '**Squared Euclidean Distance — NO, Not a Metric:** Satisfies axioms 1–3, but **violates the Triangle Inequality**. Counterexample in 1D: $p=0, q=1, z=2 \\implies d^2(0,2) = (2-0)^2 = \\mathbf{4} > d^2(0,1) + d^2(1,2) = 1^2 + 1^2 = \\mathbf{2}$.',
      '**Mahalanobis Distance — YES, Metric:** Because the inverse covariance matrix $S^{-1}$ is symmetric positive definite ($S^{-1}=L^T L$), $d_M(\\mathbf{x},\\mathbf{y}) = \\sqrt{(\\mathbf{x}-\\mathbf{y})^T S^{-1}(\\mathbf{x}-\\mathbf{y})} = \\|L(\\mathbf{x}-\\mathbf{y})\\|_2$ is simply Euclidean distance after linearly whitening coordinates (uncorrelated, unit variance). Invertible linear transforms preserve all four metric axioms.',
    ],
    examTip: 'Always state all 4 metric axioms explicitly and include the 1D (0, 1, 2) counterexample for Squared Euclidean.',
  },
  {
    id: 'm1-q2',
    source: 'End-Sem Dec 2025',
    question:
      'Explain what "cosine distance" has to do with cosines. Calculate the cosine distances between $(1,0,0)$, $(1,4,5)$, and $(10,0,0)$. Divide each vector by its Euclidean length and state how relative distances change.',
    answerSteps: [
      'From $\\mathbf{x}\\cdot\\mathbf{y} = \\|\\mathbf{x}\\|\\|\\mathbf{y}\\|\\cos\\theta$, cosine similarity is $\\cos\\theta = \\frac{\\mathbf{x}\\cdot\\mathbf{y}}{\\|\\mathbf{x}\\|\\|\\mathbf{y}\\|}$ and cosine distance is $1 - \\cos\\theta$.',
      'Between $\\mathbf{v}_1=(1,0,0)$ and $\\mathbf{v}_3=(10,0,0)$: $\\cos\\theta = \\frac{10}{1\\cdot 10} = \\mathbf{1} \\implies d_{\\cos} = \\mathbf{0}$.',
      'Between $(1,0,0)$ and $(1,4,5)$: $\\cos\\theta = \\frac{1}{1\\cdot\\sqrt{42}} \\approx \\mathbf{0.1543} \\implies d_{\\cos} \\approx \\mathbf{0.8457}$. (Same for $(10,0,0)$ and $(1,4,5)$: $\\frac{10}{10\\sqrt{42}} = \\frac{1}{\\sqrt{42}}$.)',
      'Dividing by Euclidean length yields unit vectors $(1,0,0)$, $(1/\\sqrt{42}, 4/\\sqrt{42}, 5/\\sqrt{42})$, and $(1,0,0)$. Relative cosine distances remain **completely unchanged** because cosine depends only on angle $\\theta$, not magnitude.',
    ],
  },
  {
    id: 'm1-q3',
    source: 'End-Sem Dec 2025',
    question:
      'What is the bag-of-words representation of "to be or not to be"? Suppose we search via the keyword "be". What is the bag-of-words vector for the query, and what is its Euclidean distance from the sentence?',
    answerSteps: [
      'Vocabulary in order of appearance: `[to, be, or, not]`.',
      'Sentence `"to be or not to be"` vector: $\\mathbf{s} = (2, 2, 1, 1)$.',
      'Query `"be"` vector: $\\mathbf{q} = (0, 1, 0, 0)$.',
      'Euclidean distance $= \\sqrt{(2-0)^2 + (2-1)^2 + (1-0)^2 + (1-0)^2} = \\sqrt{4+1+1+1} = \\mathbf{\\sqrt{7} \\approx 2.65}$.',
    ],
  },
  {
    id: 'm1-q4',
    source: 'Tutorial T3 Q12',
    question:
      'For binary vectors $x = 10110010$ and $y = 10011010$, compute Hamming distance, Simple Matching Coefficient (SMC), and Jaccard coefficient. Why is Jaccard preferred over SMC for sparse binary data?',
    answerSteps: [
      'Positions differ at index 3 ($1$ vs $0$) and index 5 ($0$ vs $1$) $\\implies f_{10}=1, f_{01}=1 \\implies$ **Hamming Distance $= 2$**.',
      'Matching positions: three $(1,1)$ matches ($f_{11}=3$) and three $(0,0)$ matches ($f_{00}=3$).',
      '**SMC** $= \\frac{f_{11}+f_{00}}{8} = \\frac{3+3}{8} = \\mathbf{0.75}$.',
      '**Jaccard** $= \\frac{f_{11}}{f_{11}+f_{10}+f_{01}} = \\frac{3}{3+2} = \\mathbf{0.60}$.',
      'For sparse binary data (mostly $0$s), Jaccard is preferred because it ignores uninformative $0\\text{–}0$ matches that inflate SMC.',
    ],
  },
];

export const Module1Distances: React.FC<Props> = ({ isMastered, onToggleMastered }) => {
  // Interactive Triangle Inequality & Minkowski Playground
  const [pPt, setPPt] = useState({ x: 0, y: 0 });
  const [qPt, setQPt] = useState({ x: 1, y: 0 });
  const [zPt, setZPt] = useState({ x: 2, y: 0 });
  const [metricMode, setMetricMode] = useState<MetricMode>('squared');
  const [minkP, setMinkP] = useState(2);

  // Interactive Binary Similarity Lab
  const [bitsX, setBitsX] = useState('10110010');
  const [bitsY, setBitsY] = useState('10011010');

  // Interactive Cosine Angle Lab
  const [cosineNormalized, setCosineNormalized] = useState(false);

  // Normalization Warning Lab
  const [showNormalizedAgeInc, setShowNormalizedAgeInc] = useState(false);

  const calcDist = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const dx = Math.abs(a.x - b.x);
    const dy = Math.abs(a.y - b.y);
    if (metricMode === 'euclidean') return Math.hypot(dx, dy);
    if (metricMode === 'manhattan') return dx + dy;
    if (metricMode === 'chebyshev') return Math.max(dx, dy);
    if (metricMode === 'squared') return dx * dx + dy * dy;
    return Math.pow(Math.pow(dx, minkP) + Math.pow(dy, minkP), 1 / minkP);
  };

  const dPQ = calcDist(pPt, qPt);
  const dQZ = calcDist(qPt, zPt);
  const dPZ = calcDist(pPt, zPt);
  const triangleHolds = dPZ <= dPQ + dQZ + 1e-9;

  // Unit ball SVG points for Minkowski p
  const unitBallPath = useMemo(() => {
    const pEff = metricMode === 'manhattan' ? 1 : metricMode === 'chebyshev' ? 30 : metricMode === 'minkowski' ? minkP : 2;
    const cx = 90;
    const cy = 90;
    const R = 64;
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const ang = (i / 120) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const denom = Math.pow(Math.pow(Math.abs(ca), pEff) + Math.pow(Math.abs(sa), pEff), 1 / pEff);
      const x = cx + (R * ca) / denom;
      const y = cy - (R * sa) / denom;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ') + ' Z';
  }, [metricMode, minkP]);

  // Binary stats
  const binStats = useMemo(() => {
    let f11 = 0,
      f00 = 0,
      f10 = 0,
      f01 = 0;
    for (let i = 0; i < 8; i++) {
      const a = bitsX[i] === '1';
      const b = bitsY[i] === '1';
      if (a && b) f11++;
      else if (!a && !b) f00++;
      else if (a && !b) f10++;
      else f01++;
    }
    const hamming = f10 + f01;
    const smc = (f11 + f00) / 8;
    const jaccard = f11 + f10 + f01 === 0 ? 1 : f11 / (f11 + f10 + f01);
    return { f11, f00, f10, f01, hamming, smc, jaccard };
  }, [bitsX, bitsY]);

  const toggleBit = (which: 'x' | 'y', idx: number) => {
    const src = which === 'x' ? bitsX : bitsY;
    const next = src.slice(0, idx) + (src[idx] === '1' ? '0' : '1') + src.slice(idx + 1);
    if (which === 'x') setBitsX(next);
    else setBitsY(next);
  };

  // Map [-2..5] x [-2..4] to SVG 380x230
  const toSvg = (pt: { x: number; y: number }) => ({
    cx: 80 + pt.x * 52,
    cy: 175 - pt.y * 42,
  });

  return (
    <div>
      <SectionHeader
        badge="Module 1 • Post-Midsem Core"
        badgeTone="coral"
        title="Distance Measures & Metric Properties"
        subtitle="Quantifying similarity and dissimilarity across numeric, correlated, directional, text, and binary spaces."
        isMastered={isMastered}
        onToggleMastered={onToggleMastered}
      />

      {/* 1.1 Why Distance Measures Matter */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          1.1 Why Distance Measures Matter
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>
          Distance functions measure how alike or different two data points are, powering four core tasks:
        </p>
        <div className="grid-2">
          <div className="card-subtle">
            <strong>1. Clustering:</strong> Grouping unlabeled records into coherent clusters (K-Means).
          </div>
          <div className="card-subtle">
            <strong>2. Classification:</strong> Predicting labels from closest labeled neighbours (k-NN).
          </div>
          <div className="card-subtle">
            <strong>3. Recommendation:</strong> Matching users or items with similar preference vectors.
          </div>
          <div className="card-subtle">
            <strong>4. Anomaly Detection:</strong> Flagging points far from established normal clusters.
          </div>
        </div>
      </div>

      {/* 1.2 The Four Metric Axioms */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          1.2 The Four Metric Properties
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>
          <MathProse text="A distance function $D(p, q)$ is formally a **metric** if and only if it satisfies all four axioms for all $p, q, z$:" />
        </p>
        <div className="grid-2" style={{ marginBottom: 14 }}>
          <div className="card-subtle">
            <div style={{ fontWeight: 600, color: 'var(--accent)' }}>1. Non-negativity</div>
            <MathTex math="D(p, q) \ge 0" block />
          </div>
          <div className="card-subtle">
            <div style={{ fontWeight: 600, color: 'var(--accent)' }}>2. Identity of Indiscernibles</div>
            <MathTex math="D(p, q) = 0 \iff p = q" block />
          </div>
          <div className="card-subtle">
            <div style={{ fontWeight: 600, color: 'var(--accent)' }}>3. Symmetry</div>
            <MathTex math="D(p, q) = D(q, p)" block />
          </div>
          <div className="card-subtle">
            <div style={{ fontWeight: 600, color: 'var(--accent)' }}>4. Triangle Inequality</div>
            <MathTex math="D(p, z) \le D(p, q) + D(q, z)" block />
          </div>
        </div>
        <Callout kind="tip" title="Practical Meaning of Triangle Inequality for Clustering">
          It guarantees <strong>transitivity of closeness</strong>: if <MathTex math="p" /> is close to{' '}
          <MathTex math="q" /> and <MathTex math="q" /> is close to <MathTex math="z" />, then{' '}
          <MathTex math="p" /> cannot be arbitrarily far from <MathTex math="z" />.
        </Callout>
      </div>

      {/* Interactive Metric & Triangle Inequality Lab */}
      <div className="lab-panel" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="badge badge-teal" style={{ marginBottom: 6 }}>
              Interactive Metric &amp; Minkowski Lab
            </span>
            <h3 style={{ fontSize: 19, fontWeight: 700 }}>
              Test Triangle Inequality &amp; Visualize <MathTex math="L_p" /> Geometry
            </h3>
          </div>
          <div className="tab-group">
            {(
              [
                ['squared', 'Squared Euclidean'],
                ['euclidean', 'Euclidean (L₂)'],
                ['manhattan', 'Manhattan (L₁)'],
                ['minkowski', 'Minkowski (Lp)'],
                ['chebyshev', 'Chebyshev (L∞)'],
              ] as Array<[MetricMode, string]>
            ).map(([m, label]) => (
              <button
                key={m}
                className={`tab-btn ${metricMode === m ? 'active' : ''}`}
                onClick={() => setMetricMode(m)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          <button
            className="btn btn-sm"
            onClick={() => {
              setPPt({ x: 0, y: 0 });
              setQPt({ x: 1, y: 0 });
              setZPt({ x: 2, y: 0 });
              setMetricMode('squared');
            }}
          >
            Preset: Counterexample (0,0) → (1,0) → (2,0)
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              setPPt({ x: 0, y: 0 });
              setQPt({ x: 3, y: 0 });
              setZPt({ x: 3, y: 3 });
              setMetricMode('euclidean');
            }}
          >
            Preset: Right Triangle (3-3-3√2)
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              setPPt({ x: 0, y: 1 });
              setQPt({ x: 2, y: 1 });
              setZPt({ x: 4, y: 1 });
              setMetricMode('manhattan');
            }}
          >
            Preset: Single-Axis (L₁ = L₂)
          </button>
        </div>

        {metricMode === 'minkowski' && (
          <div style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
            <label style={{ fontSize: 13.5, fontWeight: 600 }}>
              Minkowski exponent <MathTex math={`p = ${minkP.toFixed(1)}`} />:
            </label>
            <input
              type="range"
              min={1}
              max={8}
              step={0.5}
              value={minkP}
              onChange={(e) => setMinkP(Number(e.target.value))}
              style={{ width: 220 }}
            />
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              (1 = Manhattan, 2 = Euclidean, →∞ = Chebyshev)
            </span>
          </div>
        )}

        <div className="grid-2" style={{ alignItems: 'center' }}>
          {/* Coordinate plot + controls */}
          <div>
            <svg
              viewBox="0 0 380 225"
              style={{
                width: '100%',
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 10,
              }}
            >
              {/* Grid */}
              {[-1, 0, 1, 2, 3, 4, 5].map((gx) => (
                <line
                  key={`gx-${gx}`}
                  x1={80 + gx * 52}
                  y1={12}
                  x2={80 + gx * 52}
                  y2={212}
                  stroke="var(--border)"
                  strokeWidth={gx === 0 ? 1.5 : 0.7}
                />
              ))}
              {[-1, 0, 1, 2, 3].map((gy) => (
                <line
                  key={`gy-${gy}`}
                  x1={14}
                  y1={175 - gy * 42}
                  x2={366}
                  y2={175 - gy * 42}
                  stroke="var(--border)"
                  strokeWidth={gy === 0 ? 1.5 : 0.7}
                />
              ))}

              {/* Triangle edges */}
              <line
                x1={toSvg(pPt).cx}
                y1={toSvg(pPt).cy}
                x2={toSvg(qPt).cx}
                y2={toSvg(qPt).cy}
                stroke="var(--accent)"
                strokeWidth={2.5}
              />
              <line
                x1={toSvg(qPt).cx}
                y1={toSvg(qPt).cy}
                x2={toSvg(zPt).cx}
                y2={toSvg(zPt).cy}
                stroke="var(--teal)"
                strokeWidth={2.5}
              />
              <line
                x1={toSvg(pPt).cx}
                y1={toSvg(pPt).cy}
                x2={toSvg(zPt).cx}
                y2={toSvg(zPt).cy}
                stroke={triangleHolds ? 'var(--amber)' : 'var(--crimson)'}
                strokeWidth={3}
                strokeDasharray="6 4"
              />

              {[
                { label: 'P', pt: pPt, color: 'var(--accent)' },
                { label: 'Q', pt: qPt, color: 'var(--teal)' },
                { label: 'Z', pt: zPt, color: 'var(--coral)' },
              ].map(({ label, pt, color }) => {
                const { cx, cy } = toSvg(pt);
                return (
                  <g key={label}>
                    <circle cx={cx} cy={cy} r={7.5} fill={color} stroke="#fff" strokeWidth={2} />
                    <text
                      x={cx}
                      y={cy - 12}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="var(--text)"
                    >
                      {label}({pt.x},{pt.y})
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Coordinate steppers */}
            <div className="grid-3" style={{ gap: 8, marginTop: 10 }}>
              {[
                { name: 'P', val: pPt, set: setPPt },
                { name: 'Q', val: qPt, set: setQPt },
                { name: 'Z', val: zPt, set: setZPt },
              ].map((item) => (
                <div key={item.name} className="card-subtle" style={{ padding: '8px 10px' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>Point {item.name}</div>
                  <div style={{ display: 'flex', gap: 6, fontSize: 12 }}>
                    <label>
                      x:
                      <input
                        type="number"
                        min={-1}
                        max={5}
                        step={0.5}
                        value={item.val.x}
                        onChange={(e) => item.set({ ...item.val, x: Number(e.target.value) })}
                        style={{ width: 46, marginLeft: 4, background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 4, padding: '2px 4px' }}
                      />
                    </label>
                    <label>
                      y:
                      <input
                        type="number"
                        min={-1}
                        max={3}
                        step={0.5}
                        value={item.val.y}
                        onChange={(e) => item.set({ ...item.val, y: Number(e.target.value) })}
                        style={{ width: 46, marginLeft: 4, background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 4, padding: '2px 4px' }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Verification + Unit Ball */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              className="card-subtle"
              style={{
                borderColor: triangleHolds ? 'var(--teal-border)' : 'var(--crimson-border)',
                background: triangleHolds ? 'var(--teal-soft)' : 'var(--crimson-soft)',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>
                Triangle Inequality Check: <MathTex math="D(P, Z) \le D(P, Q) + D(Q, Z)" />
              </div>
              <div className="mono" style={{ fontSize: 14, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div>D(P, Q) = {dPQ.toFixed(3)}</div>
                <div>D(Q, Z) = {dQZ.toFixed(3)}</div>
                <div>D(P, Q) + D(Q, Z) = {(dPQ + dQZ).toFixed(3)}</div>
                <div style={{ fontWeight: 700, marginTop: 4 }}>
                  D(P, Z) = {dPZ.toFixed(3)} {triangleHolds ? '≤' : '>'} {(dPQ + dQZ).toFixed(3)} →{' '}
                  {triangleHolds ? 'PASSES (Metric Valid)' : 'VIOLATED! NOT A METRIC'}
                </div>
              </div>
            </div>

            <div className="card-subtle" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <svg width="110" height="110" viewBox="0 0 180 180" style={{ flexShrink: 0 }}>
                <line x1="10" y1="90" x2="170" y2="90" stroke="var(--border-strong)" strokeWidth="1" />
                <line x1="90" y1="10" x2="90" y2="170" stroke="var(--border-strong)" strokeWidth="1" />
                <path
                  d={unitBallPath}
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="3"
                />
                <circle cx="90" cy="90" r="3.5" fill="var(--text)" />
              </svg>
              <div style={{ fontSize: 13 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Unit Ball Shape (<MathTex math="D(O, X) = 1" />)</div>
                <p style={{ color: 'var(--text-muted)' }}>
                  • <MathTex math="p=1" /> (Manhattan): rotated <strong>diamond</strong>.<br />
                  • <MathTex math="p=2" /> (Euclidean): smooth <strong>circle</strong>.<br />
                  • <MathTex math="p\to\infty" /> (Chebyshev): axis-aligned <strong>square</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1.3 Formulas & Special Cases */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <h3 style={{ fontSize: 17.5, fontWeight: 700, marginBottom: 8 }}>
            Euclidean (<MathTex math="L_2" />), Manhattan (<MathTex math="L_1" />) &amp; Minkowski (<MathTex math="L_p" />)
          </h3>
          <MathTex math="d_2(\mathbf{x}, \mathbf{y}) = \sqrt{\sum_{i=1}^n (x_i - y_i)^2}" block />
          <MathTex math="d_M(\mathbf{x}, \mathbf{y}) = \sum_{i=1}^n |x_i - y_i|" block />
          <MathTex math="D_p(\mathbf{x}, \mathbf{y}) = \left(\sum_{i=1}^n |x_i - y_i|^p\right)^{1/p}" block />
          <ul style={{ paddingLeft: 18, margin: '10px 0 0', fontSize: 14, color: 'var(--text-muted)' }}>
            <li>
              <strong>Manhattan vs Euclidean:</strong> Manhattan is more robust to large single-axis gaps/outliers and always satisfies{' '}
              <MathTex math="d_M \ge d_2" /> (equal only when points differ along at most 1 axis).
            </li>
            <li>
              <strong>Chebyshev (<MathTex math="p\to\infty" />):</strong> <MathTex math="\max_i |x_i - y_i|" /> (dominated by the single largest coordinate difference).
            </li>
          </ul>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 17.5, fontWeight: 700, marginBottom: 8 }}>
            Cosine Similarity &amp; Normalization Invariance
          </h3>
          <MathTex math="\mathbf{x}\cdot\mathbf{y} = \|\mathbf{x}\|\|\mathbf{y}\|\cos\theta \implies \cos\theta = \frac{\mathbf{x}\cdot\mathbf{y}}{\|\mathbf{x}\|\|\mathbf{y}\|}" block />
          <MathTex math="d_{\cos}(\mathbf{x}, \mathbf{y}) = 1 - \cos\theta" block />
          <div className="card-subtle" style={{ marginTop: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ fontSize: 13.5 }}>Dec 2025 Length-Normalization Demo</strong>
              <button className="btn btn-sm" onClick={() => setCosineNormalized((v) => !v)}>
                {cosineNormalized ? 'Show Raw Vectors' : 'Divide by ||v||'}
              </button>
            </div>
            <div className="mono" style={{ fontSize: 12.5, lineHeight: 1.65 }}>
              {!cosineNormalized ? (
                <>
                  v₁ = (1, 0, 0), v₂ = (1, 4, 5), v₃ = (10, 0, 0)<br />
                  d_cos(v₁, v₃) = 1 - 1.0000 = <strong>0.0000</strong><br />
                  d_cos(v₁, v₂) = 1 - 1/√42 = <strong>0.8457</strong><br />
                  d_cos(v₃, v₂) = 1 - 10/(10√42) = <strong>0.8457</strong>
                </>
              ) : (
                <>
                  v₁' = (1, 0, 0), v₂' = (0.154, 0.617, 0.772), v₃' = (1, 0, 0)<br />
                  d_cos(v₁', v₃') = <strong>0.0000</strong> (Unchanged!)<br />
                  d_cos(v₁', v₂') = <strong>0.8457</strong> (Unchanged!)<br />
                  d_cos(v₃', v₂') = <strong>0.8457</strong> (Unchanged!)
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mahalanobis & Normalization Warning */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          1.4 Mahalanobis Distance &amp; The Normalization Warning
        </h2>
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: 14.5, marginBottom: 10 }}>
              Euclidean and Minkowski distances silently assume all features are <strong>independent</strong> and{' '}
              <strong>equally scaled</strong>. Mahalanobis solves both by weighting differences with the inverse sample covariance matrix{' '}
              <MathTex math="S^{-1}" />:
            </p>
            <MathTex math="d_{\text{Mahal}}(\mathbf{x}, \mathbf{y}) = \sqrt{(\mathbf{x} - \mathbf{y})^T S^{-1} (\mathbf{x} - \mathbf{y})}" block />
            <ul style={{ paddingLeft: 18, fontSize: 14, color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li>
                <strong>Variance terms (diagonal of <MathTex math="S" />):</strong> Divide each coordinate by its variance (handles differing scales).
              </li>
              <li>
                <strong>Covariance terms (off-diagonals of <MathTex math="S" />):</strong> Account for correlated axes (e.g. Usage &amp; Support Calls).
              </li>
              <li>
                <strong>Special Cases:</strong> If <MathTex math="S = I" /> (uncorrelated, unit variance) <MathTex math="\to" /> Euclidean; if <MathTex math="S" /> is diagonal <MathTex math="\to" /> Weighted Euclidean.
              </li>
              <li>
                <strong>Is it a metric?</strong> <strong>Yes</strong>—equivalent to Euclidean after whitening coordinates, preserving all 4 metric axioms.
              </li>
            </ul>
          </div>

          <div className="card-subtle">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <strong style={{ fontSize: 14 }}>Scale Dominance Demo: Age vs. Income</strong>
              <button
                className="btn btn-sm btn-primary"
                onClick={() => setShowNormalizedAgeInc((v) => !v)}
              >
                {showNormalizedAgeInc ? 'Revert to Raw' : 'Apply Min–Max [0,1]'}
              </button>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>
              Compare Customer A (Age 25, ₹2 Lakh) vs Customer B (Age 60, ₹2 Lakh) vs Customer C (Age 25, ₹40 Lakh):
            </p>
            {!showNormalizedAgeInc ? (
              <div className="mono" style={{ fontSize: 12.5, lineHeight: 1.7 }}>
                Raw Age range [20–70], Raw Income [2–50 lakh]:<br />
                • d(A, B) = √((60−25)² + 0²) = <strong>35.00</strong><br />
                • d(A, C) = √(0² + (40−2)²) = <strong>38.00</strong><br />
                Wait—if Income is in ₹ (2,00,000 vs 40,00,000):<br />
                • d(A, B) = <strong>35</strong> vs d(A, C) = <strong>3,800,000</strong>!<br />
                <span style={{ color: 'var(--crimson)', fontWeight: 700 }}>
                  Income completely erases Age in Euclidean distance!
                </span>
              </div>
            ) : (
              <div className="mono" style={{ fontSize: 12.5, lineHeight: 1.7 }}>
                Min–Max Scaled to [0, 1] (Age span 50, Inc span 48L):<br />
                • A = (0.10, 0.00), B = (0.80, 0.00), C = (0.10, 0.79)<br />
                • d(A, B) = <strong>0.700</strong> | d(A, C) = <strong>0.792</strong><br />
                <span style={{ color: 'var(--teal)', fontWeight: 700 }}>
                  Both features now contribute fairly regardless of units!
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 1.5 Binary Similarity Interactive Calculator */}
      <div className="lab-panel" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
          <div>
            <span className="badge badge-accent" style={{ marginBottom: 6 }}>
              Interactive Binary Similarity Lab
            </span>
            <h3 style={{ fontSize: 18.5, fontWeight: 700 }}>
              Hamming Distance, Simple Matching Coefficient (SMC) &amp; Jaccard
            </h3>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn btn-sm"
              onClick={() => {
                setBitsX('10110010');
                setBitsY('10011010');
              }}
            >
              Tutorial T3 Q12 Preset
            </button>
            <button
              className="btn btn-sm"
              onClick={() => {
                setBitsX('10000000');
                setBitsY('01000000');
              }}
            >
              Sparse Vector Trap
            </button>
          </div>
        </div>

        <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 12 }}>
          Click any bit below to flip between <code className="mono">0</code> and <code className="mono">1</code>:
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
          {[
            { label: 'x =', val: bitsX, which: 'x' as const },
            { label: 'y =', val: bitsY, which: 'y' as const },
          ].map((row) => (
            <div key={row.which} style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="mono" style={{ width: 28, fontWeight: 700 }}>
                {row.label}
              </span>
              {row.val.split('').map((bit, i) => {
                const match11 = bitsX[i] === '1' && bitsY[i] === '1';
                const diff = bitsX[i] !== bitsY[i];
                return (
                  <button
                    key={i}
                    onClick={() => toggleBit(row.which, i)}
                    className="mono"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      border: '1px solid var(--border-strong)',
                      fontWeight: 700,
                      fontSize: 15,
                      cursor: 'pointer',
                      background: match11
                        ? 'var(--teal-soft)'
                        : diff
                        ? 'var(--crimson-soft)'
                        : 'var(--bg-muted)',
                      color: match11 ? 'var(--teal)' : diff ? 'var(--crimson)' : 'var(--text)',
                    }}
                  >
                    {bit}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="grid-3">
          <div className="card-subtle">
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Hamming Distance</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{binStats.hamming}</div>
            <div style={{ fontSize: 12, color: 'var(--text-soft)' }}>
              Differing positions: f₁₀ ({binStats.f10}) + f₀₁ ({binStats.f01})
            </div>
          </div>
          <div className="card-subtle">
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>SMC (Counts 0–0 matches)</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{binStats.smc.toFixed(2)}</div>
            <div style={{ fontSize: 12, color: 'var(--text-soft)' }}>
              (f₁₁={binStats.f11} + f₀₀={binStats.f00}) / 8
            </div>
          </div>
          <div className="card-subtle">
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Jaccard (Ignores 0–0)</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--teal)' }}>
              {binStats.jaccard.toFixed(2)}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-soft)' }}>
              f₁₁ / (f₁₁ + f₁₀ + f₀₁) = {binStats.f11} / {binStats.f11 + binStats.f10 + binStats.f01}
            </div>
          </div>
        </div>
      </div>

      <PracticeQABlock questions={M1_QUESTIONS} />
    </div>
  );
};
