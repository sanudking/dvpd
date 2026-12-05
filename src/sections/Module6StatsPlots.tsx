import React, { useMemo, useState } from 'react';
import { MathProse, MathTex } from '../components/Math';
import { Callout, PracticeQABlock, SectionHeader, type PracticeQuestionItem } from '../components/ModuleHelpers';

interface Props {
  isMastered: boolean;
  onToggleMastered: () => void;
}

const ANSCOMBE: Array<{
  title: string;
  desc: string;
  pts: Array<[number, number]>;
}> = [
  {
    title: 'I: Linear',
    desc: 'Classic noisy linear trend',
    pts: [
      [10, 8.04], [8, 6.95], [13, 7.58], [9, 8.81], [11, 8.33], [14, 9.96],
      [6, 7.24], [4, 4.26], [12, 10.84], [7, 4.82], [5, 5.68],
    ],
  },
  {
    title: 'II: Curved',
    desc: 'Exact quadratic relationship',
    pts: [
      [10, 9.14], [8, 8.14], [13, 8.74], [9, 8.77], [11, 9.26], [14, 8.1],
      [6, 6.13], [4, 3.1], [12, 9.13], [7, 7.26], [5, 4.74],
    ],
  },
  {
    title: 'III: Outlier',
    desc: 'Tight line distorted by 1 outlier',
    pts: [
      [10, 7.46], [8, 6.77], [13, 12.74], [9, 7.11], [11, 7.81], [14, 8.84],
      [6, 6.08], [4, 5.39], [12, 8.15], [7, 6.42], [5, 5.73],
    ],
  },
  {
    title: 'IV: Vertical',
    desc: 'Zero slope except 1 leverage point',
    pts: [
      [8, 6.58], [8, 5.76], [8, 7.71], [8, 8.84], [8, 8.47], [8, 7.04],
      [8, 5.25], [19, 12.5], [8, 5.56], [8, 7.91], [8, 6.89],
    ],
  },
];

const M6_QUESTIONS: PracticeQuestionItem[] = [
  {
    id: 'm6-q1',
    source: 'End-Sem Dec 2025 Q3a',
    question:
      'The highest basketball score in a dataset was mistakenly recorded as `32` instead of `52`. What is the effect on Mean, Median, Range, and IQR?',
    answerSteps: [
      '**Mean increases:** Total sum increases by $+20$, raising $\\bar{x}$ by $20/n$.',
      '**Range increases:** $\\text{Max} - \\text{Min}$ increases by $+20$ (assuming $52$ is the new maximum).',
      '**Median & IQR stay unchanged (or virtually unchanged):** Both are rank/order-based robust statistics unaffected by how far the maximum sits above $Q_3$.',
    ],
  },
  {
    id: 'm6-q2',
    source: 'End-Sem Dec 2025 Q5a',
    question: 'Prove $Y = -5X + 2$ has a perfect negative linear relationship without using an example.',
    answerSteps: [
      '$\\text{Var}(Y) = \\text{Var}(-5X + 2) = (-5)^2\\text{Var}(X) = 25\\,\\text{Var}(X)$.',
      '$\\text{Cov}(X, Y) = \\text{Cov}(X, -5X + 2) = -5\\,\\text{Cov}(X, X) = -5\\,\\text{Var}(X)$.',
      '$\\rho(X, Y) = \\frac{\\text{Cov}(X, Y)}{\\sqrt{\\text{Var}(X)\\text{Var}(Y)}} = \\frac{-5\\,\\text{Var}(X)}{\\sqrt{25\\,\\text{Var}(X)^2}} = \\mathbf{-1}$.',
    ],
  },
  {
    id: 'm6-q3',
    source: 'End-Sem Dec 2025 Q5d',
    question:
      'For 6 points in 5D: $(1,1,1,0,0), (-3,-3,-3,0,0), (2,2,2,0,0), (0,0,0,-1,-1), (0,0,0,2,2), (0,0,0,-1,-1)$, find central tendency and dispersion.',
    answerSteps: [
      '**Sample Mean Vector:** $\\bar{\\mathbf{x}} = (0,0,0,0,0)$ | **Sample Median Vector:** $\\mathbf{m} = (0,0,0,0,0)$.',
      '**Sample Covariance Matrix $S$ ($n-1=5$):** Top-left $3\\times 3$ block has entries $\\frac{1^2+(-3)^2+2^2}{5} = \\mathbf{2.8}$; bottom-right $2\\times 2$ block has entries $\\frac{(-1)^2+2^2+(-1)^2}{5} = \\mathbf{1.2}$; all cross-block entries are $0$.',
    ],
  },
  {
    id: 'm6-q4',
    source: 'End-Sem Dec 2025 Q1b',
    question:
      'In the accident age boxplots (Cyclist, Driver, Passenger, Pedestrian), which role is most symmetric and which is most skewed?',
    answerSteps: [
      '**Most Symmetric — Pedestrian:** Median ($\\approx 46$) sits near the center of the box ($Q_1 \\approx 20$ to $Q_3 \\approx 64$) with balanced upper and lower whiskers.',
      '**Most Right-Skewed — Passenger:** Median ($\\approx 22$) sits tight near $Q_1$ ($\\approx 16$) with a stretched upper box/whisker and high outliers reaching $\\sim 98$.',
    ],
  },
  {
    id: 'm6-q5',
    source: 'Quiz-1 Q11',
    question:
      'Pollutant readings over 40 days have mean $25.5$, median $24.2$, mode $23.8$, variance $144$ (SD $= 12$). Every value has $12.5$ subtracted and is then multiplied by $11.5$. Find new statistics.',
    answerSteps: [
      'Transformation: $Y = 11.5(X - 12.5) = 11.5X - 143.75$.',
      'Location measures shift & scale: $\\text{Mean} = (25.5-12.5)\\times 11.5 = \\mathbf{149.5}$; $\\text{Median} = (24.2-12.5)\\times 11.5 = \\mathbf{134.55}$; $\\text{Mode} = (23.8-12.5)\\times 11.5 = \\mathbf{129.95}$.',
      'Spread measures ignore shift and scale only by $a=11.5$: $\\text{New SD} = 12 \\times 11.5 = \\mathbf{138}$; $\\text{New Variance} = 138^2 = \\mathbf{19044}$ (note: if original variance in quiz was $14$ with SD $=12$ typo, scaling $14 \\times 11.5^2 = 1851.5$ vs $12^2 \\times 11.5^2$).',
    ],
  },
];

export const Module6StatsPlots: React.FC<Props> = ({ isMastered, onToggleMastered }) => {
  // Linear transform lab
  const [shiftB, setShiftB] = useState(-12.5);
  const [scaleA, setScaleA] = useState(11.5);
  const [skewType, setSkewType] = useState<'right' | 'sym' | 'left'>('right');

  // Basketball typo toggle
  const [bballMax, setBballMax] = useState<32 | 52>(32);

  // Histogram / Polygon / Ogive toggles
  const [showHist, setShowHist] = useState(true);
  const [showPoly, setShowPoly] = useState(true);
  const [showOgive, setShowOgive] = useState(false);

  // Truncated axis demo
  const [yAxisMin, setYAxisMin] = useState(95);

  const bballStats = useMemo(() => {
    const arr = [14, 18, 20, 22, 24, 25, 28, bballMax];
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    const median = (arr[3] + arr[4]) / 2;
    const q1 = (arr[1] + arr[2]) / 2;
    const q3 = (arr[5] + arr[6]) / 2;
    return { mean, median, range: bballMax - 14, iqr: q3 - q1 };
  }, [bballMax]);

  const bins = [
    { label: '0–10', mid: 5, upper: 10, freq: 4 },
    { label: '10–20', mid: 15, upper: 20, freq: 8 },
    { label: '20–30', mid: 25, upper: 30, freq: 12 },
    { label: '30–40', mid: 35, upper: 40, freq: 6 },
    { label: '40–50', mid: 45, upper: 50, freq: 2 },
  ];
  const cumFreqs = [4, 12, 24, 30, 32];

  // Quiz 1 Q11 linear transform outputs: Y = scaleA * (X + shiftB)
  const q11 = {
    mean: (25.5 + shiftB) * scaleA,
    median: (24.2 + shiftB) * scaleA,
    mode: (23.8 + shiftB) * scaleA,
    sd: 12 * Math.abs(scaleA),
    varFrom14: 14 * scaleA * scaleA,
  };

  return (
    <div>
      <SectionHeader
        badge="Module 6 • Pre-Midsem Essentials"
        badgeTone="accent"
        title="Descriptive Statistics, Distributions, Plots & Correlations"
        subtitle="Skewness, 5-number boxplots, linear transforms, ogives, honest axes, Pearson/Spearman/Kendall/Point-Biserial, and Anscombe’s Quartet."
        isMastered={isMastered}
        onToggleMastered={onToggleMastered}
      />

      {/* 6.1 Skewness & Linear Transformations */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>
              6.1 Skewness, Outliers &amp; Linear Transformations (<MathTex math="Y = aX + b" />)
            </h2>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              Mean gets pulled toward the long tail; Median and IQR resist outliers.
            </p>
          </div>
          <div className="tab-group">
            <button className={`tab-btn ${skewType === 'left' ? 'active' : ''}`} onClick={() => setSkewType('left')}>
              Left-Skewed
            </button>
            <button className={`tab-btn ${skewType === 'sym' ? 'active' : ''}`} onClick={() => setSkewType('sym')}>
              Symmetric
            </button>
            <button className={`tab-btn ${skewType === 'right' ? 'active' : ''}`} onClick={() => setSkewType('right')}>
              Right-Skewed
            </button>
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <svg viewBox="0 0 340 145" style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10 }}>
            <line x1="20" y1="115" x2="320" y2="115" stroke="var(--border-strong)" strokeWidth="1.5" />
            {skewType === 'right' && (
              <>
                <path d="M 30 115 C 55 112, 65 24, 95 24 C 130 24, 155 95, 305 113 L 305 115 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.5" />
                <line x1="95" y1="24" x2="95" y2="115" stroke="var(--teal)" strokeWidth="2" />
                <line x1="122" y1="45" x2="122" y2="115" stroke="var(--amber)" strokeWidth="2" />
                <line x1="158" y1="78" x2="158" y2="115" stroke="var(--crimson)" strokeWidth="2" />
                <text x="95" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">Mode</text>
                <text x="125" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--amber)">Med</text>
                <text x="165" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--crimson)">Mean</text>
              </>
            )}
            {skewType === 'sym' && (
              <>
                <path d="M 35 115 C 90 112, 125 22, 170 22 C 215 22, 250 112, 305 115 Z" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2.5" />
                <line x1="170" y1="22" x2="170" y2="115" stroke="var(--teal)" strokeWidth="2.5" />
                <text x="170" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">Mean ≈ Median ≈ Mode</text>
              </>
            )}
            {skewType === 'left' && (
              <>
                <path d="M 35 113 C 185 95, 210 24, 245 24 C 275 24, 285 112, 310 115 Z" fill="var(--coral-soft)" stroke="var(--coral)" strokeWidth="2.5" />
                <line x1="182" y1="78" x2="182" y2="115" stroke="var(--crimson)" strokeWidth="2" />
                <line x1="218" y1="45" x2="218" y2="115" stroke="var(--amber)" strokeWidth="2" />
                <line x1="245" y1="24" x2="245" y2="115" stroke="var(--teal)" strokeWidth="2" />
                <text x="175" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--crimson)">Mean</text>
                <text x="215" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--amber)">Med</text>
                <text x="249" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">Mode</text>
              </>
            )}
          </svg>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="card-subtle">
              <strong>Skewness Rule:</strong>{' '}
              {skewType === 'right' && <MathTex math="\text{Mean} > \text{Median} > \text{Mode}" />}
              {skewType === 'sym' && <MathTex math="\text{Mean} \approx \text{Median} \approx \text{Mode}" />}
              {skewType === 'left' && <MathTex math="\text{Mean} < \text{Median} < \text{Mode}" />}
            </div>

            <div className="card-subtle">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <strong style={{ fontSize: 13.5 }}>Dec 2025 Q3a: Typo 32 → 52 Test</strong>
                <button className="btn btn-sm btn-primary" onClick={() => setBballMax((v) => (v === 32 ? 52 : 32))}>
                  Max Score = {bballMax} (Toggle)
                </button>
              </div>
              <div className="mono" style={{ fontSize: 12.5 }}>
                Mean: <strong>{bballStats.mean.toFixed(2)}</strong> | Range: <strong>{bballStats.range}</strong> (Changes!)<br />
                Median: <strong>{bballStats.median.toFixed(1)}</strong> | IQR: <strong>{bballStats.iqr.toFixed(1)}</strong> (Unchanged!)
              </div>
            </div>
          </div>
        </div>

        {/* Linear Transform Calculator */}
        <div className="card-subtle" style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
            <strong>Linear Transformation Lab (<MathTex math="Y = a(X + b)" /> — Quiz-1 Q11 Pollutant Preset)</strong>
            <button
              className="btn btn-sm"
              onClick={() => {
                setShiftB(-12.5);
                setScaleA(11.5);
              }}
            >
              Reset Quiz-1 Q11 (−12.5, ×11.5)
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 10, fontSize: 13.5 }}>
            <label>
              Shift (<MathTex math="b" />):{' '}
              <input
                type="number"
                step={0.5}
                value={shiftB}
                onChange={(e) => setShiftB(Number(e.target.value))}
                style={{ width: 70, background: 'var(--bg)', border: '1px solid var(--border-strong)', borderRadius: 6, padding: '3px 6px' }}
              />
            </label>
            <label>
              Multiply (<MathTex math="a" />):{' '}
              <input
                type="number"
                step={0.5}
                value={scaleA}
                onChange={(e) => setScaleA(Number(e.target.value))}
                style={{ width: 70, background: 'var(--bg)', border: '1px solid var(--border-strong)', borderRadius: 6, padding: '3px 6px' }}
              />
            </label>
          </div>
          <div className="mono" style={{ fontSize: 12.5, lineHeight: 1.7 }}>
            Original: Mean=25.5, Median=24.2, Mode=23.8, SD=12, Var=14 (in Q11 sheet)<br />
            Transformed: Mean=<strong>{q11.mean.toFixed(2)}</strong> | Median=<strong>{q11.median.toFixed(2)}</strong> | Mode=<strong>{q11.mode.toFixed(2)}</strong> | SD=<strong>{q11.sd.toFixed(2)}</strong> | Scaled Var(14·a²)=<strong>{q11.varFrom14.toFixed(2)}</strong>
          </div>
        </div>
      </div>

      {/* 6.2 Histograms, Frequency Polygons, Ogives & Truncated Y-Axis */}
      <div className="lab-panel" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="badge badge-teal" style={{ marginBottom: 6 }}>
              Interactive Distribution Plots &amp; Area Principle
            </span>
            <h3 style={{ fontSize: 18.5, fontWeight: 700 }}>
              Histogram, Frequency Polygon, Less-Than Ogive &amp; Truncated Axis Trap
            </h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            <button className={`btn btn-sm ${showHist ? 'btn-primary' : ''}`} onClick={() => setShowHist((v) => !v)}>
              Histogram (Contiguous)
            </button>
            <button className={`btn btn-sm ${showPoly ? 'btn-teal' : ''}`} onClick={() => setShowPoly((v) => !v)}>
              Frequency Polygon (Midpoints)
            </button>
            <button className={`btn btn-sm ${showOgive ? 'btn-primary' : ''}`} onClick={() => setShowOgive((v) => !v)}>
              Less-Than Ogive (Upper Bounds)
            </button>
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div>
            <svg viewBox="0 0 340 200" style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10 }}>
              <line x1="40" y1="165" x2="310" y2="165" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="165" stroke="var(--border-strong)" strokeWidth="1.5" />

              {showHist &&
                bins.map((b, i) => {
                  const h = (b.freq / 32) * 135;
                  return (
                    <rect
                      key={b.label}
                      x={45 + i * 50}
                      y={165 - h}
                      width={50}
                      height={h}
                      fill="var(--accent-soft)"
                      stroke="var(--accent)"
                      strokeWidth="1.5"
                    />
                  );
                })}

              {showPoly && (
                <polyline
                  points={bins.map((b, i) => `${70 + i * 50},${165 - (b.freq / 32) * 135}`).join(' ')}
                  fill="none"
                  stroke="var(--teal)"
                  strokeWidth="2.8"
                />
              )}

              {showOgive && (
                <>
                  <polyline
                    points={`45,165 ${cumFreqs.map((cf, i) => `${95 + i * 50},${165 - (cf / 32) * 135}`).join(' ')}`}
                    fill="none"
                    stroke="var(--coral)"
                    strokeWidth="2.8"
                  />
                  {/* Median line N/2 = 16 */}
                  <line x1="40" y1={165 - (16 / 32) * 135} x2="295" y2={165 - (16 / 32) * 135} stroke="var(--amber)" strokeDasharray="4 3" strokeWidth="1.4" />
                  <text x="46" y={161 - (16 / 32) * 135} fontSize="10" fontWeight="700" fill="var(--amber)">
                    N/2 = 16 (Read Median on X)
                  </text>
                </>
              )}

              {bins.map((b, i) => (
                <text key={b.label} x={70 + i * 50} y="182" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
                  {b.label}
                </text>
              ))}
            </svg>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 6 }}>
              • <strong>Histogram:</strong> No gaps between bars (continuous intervals). • <strong>Polygon:</strong> Connects midpoints (ideal to overlay 2 groups). • <strong>Ogive:</strong> Upper boundaries vs cumulative freq.
            </p>
          </div>

          {/* Truncated Y-Axis Lie Detector */}
          <div className="card-subtle">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <strong style={{ fontSize: 14 }}>Area Principle: Truncated Y-Axis Lie Detector</strong>
              <span className="badge badge-crimson">{yAxisMin === 0 ? 'Honest (y=0)' : `Misleading (y=${yAxisMin})`}</span>
            </div>
            <label style={{ fontSize: 13, display: 'block', marginBottom: 8 }}>
              Y-Axis Baseline: <strong>{yAxisMin}</strong> (Try 0 vs 95!)
              <input
                type="range"
                min={0}
                max={95}
                step={5}
                value={yAxisMin}
                onChange={(e) => setYAxisMin(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <svg viewBox="0 0 260 125" style={{ width: '100%', background: 'var(--bg)', borderRadius: 8, border: '1px solid var(--border)' }}>
              <line x1="40" y1="100" x2="240" y2="100" stroke="var(--border-strong)" strokeWidth="1.2" />
              {[
                { name: 'App A', val: 98, x: 75, color: 'var(--text-soft)' },
                { name: 'App B', val: 100, x: 155, color: 'var(--crimson)' },
              ].map((d) => {
                const span = 102 - yAxisMin;
                const h = Math.max(4, ((d.val - yAxisMin) / span) * 82);
                return (
                  <g key={d.name}>
                    <rect x={d.x} y={100 - h} width="42" height={h} fill={d.color} rx="2" />
                    <text x={d.x + 21} y={96 - h} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                      {d.val}%
                    </text>
                    <text x={d.x + 21} y="114" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
                      {d.name}
                    </text>
                  </g>
                );
              })}
              <text x="10" y="102" fontSize="10" fill="var(--text-muted)">{yAxisMin}%</text>
            </svg>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 6 }}>
              At <MathTex math="y_{\min}=95" />, a tiny 2% difference (98% vs 100%) visually looks like a <strong>1.7× taller bar</strong>! Bar charts must start at <MathTex math="y=0" />.
            </p>
          </div>
        </div>
      </div>

      {/* 6.3 Correlations & Anscombe's Quartet */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          6.2 Correlation Measures &amp; Anscombe&apos;s Quartet
        </h2>
        <div className="grid-2" style={{ marginBottom: 16 }}>
          <div className="card-subtle">
            <strong>Pearson (<MathTex math="r" />)</strong>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>
              Measures <strong>linear</strong> strength (<MathTex math="-1" /> to <MathTex math="+1" />) for interval/ratio variables. Sensitive to outliers; invariant to positive linear shifts (<MathTex math="Y=-5X+2 \implies r=-1" />).
            </p>
          </div>
          <div className="card-subtle">
            <strong>Spearman (<MathTex math="\rho" />) &amp; Kendall (<MathTex math="\tau" />)</strong>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>
              Non-parametric <strong>rank</strong> correlations for ordinal or non-normal monotonic relationships.
            </p>
          </div>
          <div className="card-subtle">
            <strong>Point-Biserial (<MathTex math="r_{pb}" />)</strong>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>
              Special case of Pearson measuring correlation between <strong>one continuous</strong> variable and <strong>one binary</strong> categorical variable.
            </p>
          </div>
          <div className="card-subtle">
            <strong>Correlation ≠ Causation</strong>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>
              Strong <MathTex math="r" /> can arise from <strong>confounders</strong> (e.g., summer heat driving both ice cream sales &amp; drownings) or <strong>reverse causation</strong>.
            </p>
          </div>
        </div>

        {/* Anscombe's Quartet */}
        <div className="card-subtle">
          <div style={{ marginBottom: 10 }}>
            <strong>Anscombe&apos;s Quartet:</strong> All 4 datasets below share virtually identical{' '}
            <MathTex math="\bar{x}=9.0,\; \bar{y}=7.50,\; r=0.816,\; y = 3 + 0.5x" /> — proving summary statistics alone are blind without visualization!
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 }}>
            {ANSCOMBE.map((ds) => (
              <div key={ds.title} style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8, padding: 10 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{ds.title}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 4 }}>{ds.desc}</div>
                <svg viewBox="0 0 180 120" style={{ width: '100%' }}>
                  <line x1="20" y1="102" x2="170" y2="102" stroke="var(--border-strong)" strokeWidth="1" />
                  <line x1="20" y1="12" x2="20" y2="102" stroke="var(--border-strong)" strokeWidth="1" />
                  {/* Regression line y = 3 + 0.5x */}
                  <line
                    x1={20 + (3 / 20) * 145}
                    y1={102 - (4.5 / 14) * 86}
                    x2={20 + (19 / 20) * 145}
                    y2={102 - (12.5 / 14) * 86}
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  {ds.pts.map(([x, y], idx) => (
                    <circle
                      key={idx}
                      cx={20 + (x / 20) * 145}
                      cy={102 - (y / 14) * 86}
                      r={3.5}
                      fill="var(--coral)"
                    />
                  ))}
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Callout kind="info" title="Box Plot Cheat Sheet (5-Number Summary)">
        <MathProse
          text={
            '**Min, $Q_1$, Median ($Q_2$), $Q_3$, Max**, where $\\text{IQR} = Q_3 - Q_1$. Outliers lie below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$, and whiskers extend to the furthest non-outlier observations inside the fences.'
          }
        />
      </Callout>

      <PracticeQABlock questions={M6_QUESTIONS} />
    </div>
  );
};
