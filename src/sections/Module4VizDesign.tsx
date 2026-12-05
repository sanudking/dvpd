import React, { useState } from 'react';
import { MathTex } from '../components/Math';
import { Callout, PracticeQABlock, SectionHeader, type PracticeQuestionItem } from '../components/ModuleHelpers';

interface Props {
  isMastered: boolean;
  onToggleMastered: () => void;
}

const TUFTE_PRINCIPLES = [
  {
    num: 1,
    title: 'Maximize the data-ink ratio, within reason',
    detail: 'Data-ink / Total ink: eliminate chartjunk (3D effects, drop shadows, heavy dark gridlines, decorative fills), while keeping helpful labels.',
  },
  {
    num: 2,
    title: 'Mobilize every graphical element, perhaps several times over',
    detail: 'Use multifunctioning elements (e.g., direct data labels on bars or axes encoding both grid and ticks).',
  },
  {
    num: 3,
    title: 'Maximize data density and the size of the data matrix, within reason',
    detail: 'Show rich detail per square inch instead of empty decorative space.',
  },
  {
    num: 4,
    title: 'Establish context',
    detail: 'Include baselines, units, reference lines, or historical benchmarks so numbers mean something.',
  },
  {
    num: 5,
    title: 'Show cause and effect, where possible',
    detail: 'Encourage explanatory reasoning by aligning hypothesized drivers with outcomes.',
  },
  {
    num: 6,
    title: 'Compare and contrast; utilize layering & separation',
    detail: 'Use subtle visual hierarchy (weight, tone, color) so primary signals stand out from background context.',
  },
  {
    num: 7,
    title: 'Escape flatland; use small multiples and parallel sequencing',
    detail: 'Replace tangled multi-line "spaghetti charts" with aligned small multiples sharing a common y-axis.',
  },
  {
    num: 8,
    title: 'Show multiple dimensions',
    detail: 'Encode 3, 4, or 6+ variables simultaneously (like Minard’s Napoleon March) without clutter.',
  },
  {
    num: 9,
    title: 'Utilize narratives of space and time',
    detail: 'Combine spatial maps and temporal sequences to tell an unfolding story.',
  },
  {
    num: 10,
    title: 'Integrate image, number, and text',
    detail: 'Place concise annotations and numbers directly beside the visual features they explain.',
  },
];

const GESTALT_ITEMS = [
  { name: 'Proximity', desc: 'Close objects are perceived as belonging to the same group.', key: 'proximity' },
  { name: 'Similarity', desc: 'Objects sharing color, shape, size, or texture are grouped together.', key: 'similarity' },
  { name: 'Continuity', desc: 'The eye smoothly follows continuous lines, curves, or pathways.', key: 'continuity' },
  { name: 'Closure', desc: 'The brain fills in missing gaps to perceive complete familiar shapes.', key: 'closure' },
  { name: 'Enclosure', desc: 'Objects inside a shared border or shaded boundary form a group.', key: 'enclosure' },
  { name: 'Figure–Ground', desc: 'The eye separates a focal foreground object from its background.', key: 'figure' },
  { name: 'Connectedness', desc: 'Elements visually linked by lines or connectors belong together.', key: 'connected' },
  { name: 'Common Fate', desc: 'Elements moving or trending in the same direction are grouped.', key: 'fate' },
  { name: 'Simplicity (Prägnanz)', desc: 'Complex visuals are interpreted as the simplest stable forms.', key: 'pragnanz' },
];

const GESTALT_LETTERS = [
  { letter: 'G', principle: 'Closure', note: 'Gapped stencil arcs—your mind closes the gaps to read G.' },
  { letter: 'E', principle: 'Proximity & Similarity', note: 'Grid of identical dots/squares close together forms E.' },
  { letter: 'S', principle: 'Figure–Ground & Continuity', note: 'Interlocking vertical bar creates foreground/background contrast.' },
  { letter: 'T', principle: 'Closure / Continuity', note: 'Parallel stripes align along continuous paths to imply T.' },
  { letter: 'A', principle: 'Closure / Continuity', note: 'Broken diagonal bands continue across gaps to form A.' },
  { letter: 'L', principle: 'Closure / Continuity', note: 'Parallel vertical & horizontal bands imply the corner of L.' },
  { letter: 'T', principle: 'Closure / Continuity', note: 'Parallel stripes complete the letterform T.' },
];

const M4_QUESTIONS: PracticeQuestionItem[] = [
  {
    id: 'm4-q1',
    source: 'End-Sem Dec 2025 Q4',
    question:
      '(a) State Gestalt principles with examples. (b) When are several visualizations better than one? (c) Compare Nightingale’s Coxcomb and Minard’s Napoleon’s March on contributions and inaccuracies.',
    answerSteps: [
      '**(a) Gestalt Principles (Law of Prägnanz):** Proximity (clustered scatter points), Similarity (same-colored legend markers), Continuity (smooth line chart trends), Closure (dotted/broken box outlines), Enclosure (shaded confidence band/border), Figure–Ground (highlighted bar vs muted gray bars), Connectedness (nodes linked by edges), Common Fate (parallel trending series), Simplicity/Symmetry/Emergence/Invariance.',
      '**(b) When Multiple Visualizations Beat One:** When a single chart becomes a cluttered multi-series "spaghetti chart" or mixes incompatible scales—**Small Multiples** sharing a common y-axis let viewers compare within-series trends and cross-series patterns effortlessly.',
      '**(c) Coxcomb (1858) vs. Napoleon’s March (1869):** Nightingale proved preventable diseases (blue) vastly exceeded battle wounds (red), driving sanitation reform; **inaccuracy:** polar wedge area scales with radius squared ($r^2$), distorting magnitude comparisons. Minard encoded 6+ variables simultaneously (army size width, lat/long geography, advance vs retreat direction, temperature, time, survivors); **limitation:** high visual density requires careful reading and simplified geography/linear troop estimates.',
    ],
  },
  {
    id: 'm4-q2',
    source: 'Mid-Sem Q4',
    question:
      'Identify which Tufte principle is violated in a scatterplot with dense dark gridlines (Figure Q3), and classify the Gestalt principle in each letter of the stylized word `GESTALT`.',
    answerSteps: [
      '**Tufte Violation:** Violates **"Maximize the data-ink ratio, within reason"**—heavy dark gridlines waste non-data ink and compete with the data points (fix: lighten or remove gridlines).',
      '**GESTALT Letter Classification:** `G` = Closure (gapped stencil); `E` = Proximity/Similarity (grid of squares); `S` = Figure–Ground / Continuity (interlocking vertical bar); `T, A, L, T` = Closure / Continuity (parallel stripes forming letters).',
    ],
  },
];

export const Module4VizDesign: React.FC<Props> = ({ isMastered, onToggleMastered }) => {
  // Tufte Data-Ink Makeover state
  const [junkBg, setJunkBg] = useState(true);
  const [junkGrid, setJunkGrid] = useState(true);
  const [junk3D, setJunk3D] = useState(true);
  const [junkBox, setJunkBox] = useState(true);
  const [junkLegend, setJunkLegend] = useState(true);
  const [spaghettiMode, setSpaghettiMode] = useState<'spaghetti' | 'multiples'>('spaghetti');

  // Perception Lab state
  const [pieGuess, setPieGuess] = useState<string | null>(null);
  const [popoutMode, setPopoutMode] = useState<'gray' | 'color'>('gray');
  const [stroopCongruent, setStroopCongruent] = useState(false);

  // Gestalt letter puzzle state
  const [activeLetterIdx, setActiveLetterIdx] = useState(0);

  // Historical Plot state
  const [histPlot, setHistPlot] = useState<'nightingale' | 'minard' | 'snow'>('nightingale');
  const [nightingaleScale, setNightingaleScale] = useState<'actual' | 'linearWarn'>('actual');

  const junkCount = [junkBg, junkGrid, junk3D, junkBox, junkLegend].filter(Boolean).length;
  const dataInkPct = Math.round(92 - junkCount * 12);

  return (
    <div>
      <SectionHeader
        badge="Module 4 • Post-Midsem Core"
        badgeTone="coral"
        title="Visualization Design, Perception, Gestalt & Historical Plots"
        subtitle="Tufte’s 10 principles, Cleveland & McGill’s hierarchy, Gestalt laws, and the 3 landmark historical visualizations."
        isMastered={isMastered}
        onToggleMastered={onToggleMastered}
      />

      {/* 4.1 Tufte's 10 Principles + Data-Ink Makeover */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          4.1 Edward Tufte&apos;s 10 Principles for Graphical Excellence
        </h2>
        <div className="grid-2" style={{ gap: 10 }}>
          {TUFTE_PRINCIPLES.map((p) => (
            <div key={p.num} className="card-subtle" style={{ padding: '10px 14px' }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--accent)' }}>
                {p.num}. {p.title}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{p.detail}</div>
            </div>
          ))}
        </div>
        <Callout kind="tip" title="Exam Caveat: 'Within Reason'">
          Notice Tufte says <em>within reason</em>: stripping 100% of gridlines or labels can hurt readability.
          Use faint light-gray guides or direct data labels where they serve understanding.
        </Callout>
      </div>

      {/* Interactive Tufte Data-Ink & Small Multiples Lab */}
      <div className="lab-panel" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="badge badge-teal" style={{ marginBottom: 6 }}>
              Interactive Tufte Makeover Lab
            </span>
            <h3 style={{ fontSize: 18.5, fontWeight: 700 }}>
              Strip Chartjunk to Maximize Data-Ink Ratio ({dataInkPct}%)
            </h3>
          </div>
          <button
            className="btn btn-sm btn-primary"
            onClick={() => {
              const allOff = junkCount === 0;
              setJunkBg(allOff);
              setJunkGrid(allOff);
              setJunk3D(allOff);
              setJunkBox(allOff);
              setJunkLegend(allOff);
            }}
          >
            {junkCount === 0 ? 'Restore All Chartjunk' : 'Apply Full Tufte Cleanup'}
          </button>
        </div>

        <div className="grid-2" style={{ alignItems: 'center', marginBottom: 20 }}>
          <svg
            viewBox="0 0 360 215"
            style={{
              width: '100%',
              background: junkBg ? '#e5e7eb' : 'var(--bg)',
              borderRadius: 10,
              border: junkBox ? '3px solid #111827' : '1px solid var(--border)',
            }}
          >
            {/* Heavy gridlines */}
            {[40, 80, 120, 160].map((y) => (
              <line
                key={y}
                x1="45"
                y1={y}
                x2="335"
                y2={y}
                stroke={junkGrid ? '#374151' : 'var(--border)'}
                strokeWidth={junkGrid ? 1.8 : 0.6}
                strokeDasharray={junkGrid ? undefined : '3 3'}
                opacity={junkGrid ? 0.85 : 0.45}
              />
            ))}

            {/* Axis */}
            <line x1="45" y1="180" x2="335" y2="180" stroke="var(--text-muted)" strokeWidth="1.2" />

            {[
              { label: 'Q1', val: 64, x: 75 },
              { label: 'Q2', val: 92, x: 145 },
              { label: 'Q3', val: 78, x: 215 },
              { label: 'Q4', val: 118, x: 285 },
            ].map((b) => (
              <g key={b.label}>
                {junk3D && (
                  <rect
                    x={b.x + 6}
                    y={180 - b.val + 5}
                    width={36}
                    height={b.val - 5}
                    fill="#111827"
                    opacity={0.35}
                  />
                )}
                <rect
                  x={b.x}
                  y={180 - b.val}
                  width={36}
                  height={b.val}
                  fill="var(--accent)"
                  rx={junk3D ? 0 : 3}
                />
                {!junk3D && (
                  <text
                    x={b.x + 18}
                    y={180 - b.val - 6}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {b.val}
                  </text>
                )}
                <text x={b.x + 18} y="198" textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">
                  {b.label}
                </text>
              </g>
            ))}

            {junkLegend && (
              <g>
                <rect x="235" y="14" width="110" height="28" fill="#fff" stroke="#111827" strokeWidth="1.5" />
                <rect x="244" y="22" width="12" height="12" fill="var(--accent)" />
                <text x="262" y="32" fontSize="11" fill="#111827" fontWeight="600">Revenue ($M)</text>
              </g>
            )}
          </svg>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="card-subtle" style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                Estimated Data-Ink Ratio (<MathTex math="\text{Data ink}/\text{Total ink}" />)
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, color: dataInkPct >= 80 ? 'var(--teal)' : 'var(--crimson)' }}>
                {dataInkPct}% {dataInkPct >= 80 ? '• Clean & Tufte-Optimal' : '• High Chartjunk'}
              </div>
            </div>
            {[
              { label: 'Shaded Background Fill', val: junkBg, set: setJunkBg },
              { label: 'Heavy Dark Gridlines (Mid-Sem Q4 Violation!)', val: junkGrid, set: setJunkGrid },
              { label: '3D Drop Shadows (Blocks Direct Labels)', val: junk3D, set: setJunk3D },
              { label: 'Thick Outer Chart Border Box', val: junkBox, set: setJunkBox },
              { label: 'Redundant Framed Legend', val: junkLegend, set: setJunkLegend },
            ].map((ctrl) => (
              <label
                key={ctrl.label}
                className="card-subtle"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', cursor: 'pointer' }}
              >
                <span style={{ fontSize: 13.5 }}>{ctrl.label}</span>
                <input type="checkbox" checked={ctrl.val} onChange={(e) => ctrl.set(e.target.checked)} />
              </label>
            ))}
          </div>
        </div>

        {/* Spaghetti vs Small Multiples */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div>
              <strong>Principle #7: Escape Flatland — Spaghetti Chart vs. Small Multiples</strong>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                When overlapping lines clutter a single plot, Small Multiples with a shared y-axis reveal each trend clearly.
              </p>
            </div>
            <div className="tab-group">
              <button className={`tab-btn ${spaghettiMode === 'spaghetti' ? 'active' : ''}`} onClick={() => setSpaghettiMode('spaghetti')}>
                Cluttered Spaghetti Plot
              </button>
              <button className={`tab-btn ${spaghettiMode === 'multiples' ? 'active' : ''}`} onClick={() => setSpaghettiMode('multiples')}>
                Small Multiples (Shared Y)
              </button>
            </div>
          </div>

          {spaghettiMode === 'spaghetti' ? (
            <svg viewBox="0 0 560 120" style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8 }}>
              <polyline points="30,85 130,35 230,65 330,28 430,72 530,45" fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
              <polyline points="30,42 130,82 230,45 330,88 430,30 530,76" fill="none" stroke="#c2410c" strokeWidth="2.5" />
              <polyline points="30,68 130,52 230,86 330,40 430,55 530,28" fill="none" stroke="#0f766e" strokeWidth="2.5" />
              <polyline points="30,30 130,64 230,28 330,72 430,88 530,56" fill="none" stroke="#b45309" strokeWidth="2.5" />
              <text x="280" y="110" textAnchor="middle" fontSize="11" fill="var(--crimson)" fontWeight="600">
                4 overlapping series — hard to trace individual trends!
              </text>
            </svg>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {[
                { name: 'Product A', color: '#1d4ed8', pts: '10,72 35,28 60,55 85,22 110,60 130,35' },
                { name: 'Product B', color: '#c2410c', pts: '10,34 35,70 60,36 85,74 110,24 130,64' },
                { name: 'Product C', color: '#0f766e', pts: '10,56 35,44 60,72 85,32 110,46 130,22' },
                { name: 'Product D', color: '#b45309', pts: '10,24 35,54 60,22 85,60 110,74 130,46' },
              ].map((s) => (
                <div key={s.name} className="card-subtle" style={{ padding: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.name}</div>
                  <svg viewBox="0 0 140 85" style={{ width: '100%' }}>
                    <line x1="8" y1="78" x2="134" y2="78" stroke="var(--border-strong)" strokeWidth="1" />
                    <polyline points={s.pts} fill="none" stroke={s.color} strokeWidth="2.5" />
                  </svg>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 4.2 Visual Perception: Cleveland & McGill, Stroop, Weber */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          4.2 Visual Perception: Cleveland &amp; McGill, Pop-Out, Stroop &amp; Weber&apos;s Law
        </h2>
        <div className="grid-2" style={{ marginBottom: 16 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Cleveland &amp; McGill Perceptual Ranking</h3>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 8 }}>
              Encode the most important quantitative variable using the highest-ranked channel:
            </p>
            <ol style={{ paddingLeft: 18, margin: 0, fontSize: 14, lineHeight: 1.7 }}>
              <li><strong>Position along a common scale</strong> (Best — Bar / Dot / Scatter)</li>
              <li>Position on identical, nonaligned scales</li>
              <li>Length</li>
              <li><strong>Angle or Slope</strong> (Pie charts — harder to judge!)</li>
              <li>Area (Bubble charts, Coxcomb wedges)</li>
              <li>Volume / Density / Color saturation</li>
              <li>Color hue (Worst for quantitative numbers)</li>
            </ol>
          </div>

          <div className="card-subtle">
            <strong style={{ fontSize: 14 }}>Pie Angle vs. Aligned Bar Position Challenge</strong>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '6px 0 10px' }}>
              Which slice is larger in the pie below: <strong>B</strong> or <strong>C</strong>? Try guessing before switching!
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <svg width="110" height="110" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" fill="#1d4ed8" />
                <path d="M50,50 L50,6 A44,44 0 0,1 91,34 Z" fill="#0f766e" />
                <path d="M50,50 L91,34 A44,44 0 0,1 74,87 Z" fill="#c2410c" />
                <path d="M50,50 L74,87 A44,44 0 0,1 18,80 Z" fill="#b45309" />
              </svg>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                  <button className="btn btn-sm" onClick={() => setPieGuess('B')}>Slice B (Teal)</button>
                  <button className="btn btn-sm" onClick={() => setPieGuess('C')}>Slice C (Coral)</button>
                </div>
                {pieGuess && (
                  <div style={{ fontSize: 12.5 }}>
                    <strong>Revealed Values:</strong> A=38%, <strong>B=19%</strong>, <strong>C=22%</strong>, D=21%.
                    A bar chart makes 22% &gt; 21% &gt; 19% unmistakable instantly!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Pre-attentive & Stroop & Weber */}
        <div className="grid-3">
          <div className="card-subtle">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <strong style={{ fontSize: 13.5 }}>Pre-Attentive Pop-Out</strong>
              <button className="btn btn-sm" onClick={() => setPopoutMode((m) => (m === 'gray' ? 'color' : 'gray'))}>
                {popoutMode === 'gray' ? 'Add Hue' : 'Remove Hue'}
              </button>
            </div>
            <div className="mono" style={{ fontSize: 14, letterSpacing: 4, lineHeight: 1.7 }}>
              4 8 3 9 2<br />
              7 1 <span style={{ color: popoutMode === 'color' ? 'var(--crimson)' : 'inherit', fontWeight: 800 }}>5</span> 6 4<br />
              9 2 8 3 1
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
              Find the &ldquo;5&rdquo;: color creates instant pop-out before conscious reading!
            </p>
          </div>

          <div className="card-subtle">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <strong style={{ fontSize: 13.5 }}>Stroop Effect</strong>
              <button className="btn btn-sm" onClick={() => setStroopCongruent((v) => !v)}>
                {stroopCongruent ? 'Conflict' : 'Match'}
              </button>
            </div>
            <div style={{ fontSize: 17, fontWeight: 800, display: 'flex', gap: 10, margin: '8px 0' }}>
              <span style={{ color: stroopCongruent ? '#dc2626' : '#2563eb' }}>RED</span>
              <span style={{ color: stroopCongruent ? '#16a34a' : '#dc2626' }}>GREEN</span>
              <span style={{ color: stroopCongruent ? '#2563eb' : '#ea580c' }}>BLUE</span>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Name the <em>ink color</em>, not the word! Automated reading slows Detection.
            </p>
          </div>

          <div className="card-subtle">
            <strong style={{ fontSize: 13.5 }}>Weber&apos;s Law &amp; Three Operations</strong>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 6 }}>
              <strong>Weber&apos;s Law:</strong> Humans perceive <em>relative</em> differences (10 vs 12 feels huge; 100 vs 102 looks identical).<br />
              <strong>3 Visual Ops:</strong> Detection, Assembly (grouping), Estimation (<MathTex math="X=Y, X>Y, X/Y" />).
            </p>
          </div>
        </div>
      </div>

      {/* 4.3 Gestalt Principles + GESTALT Letters */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>
          4.3 Gestalt Principles of Perceptual Organization (Law of Prägnanz)
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 14 }}>
          Rooted in the <strong>Law of Prägnanz</strong> (the mind organizes parts into the simplest structured wholes), plus Symmetry, Emergence &amp; Invariance:
        </p>

        <div className="grid-3" style={{ marginBottom: 18 }}>
          {GESTALT_ITEMS.map((g) => (
            <div key={g.key} className="card-subtle" style={{ padding: 12 }}>
              <svg viewBox="0 0 140 54" style={{ width: '100%', height: 50, marginBottom: 6, background: 'var(--bg)', borderRadius: 6 }}>
                {g.key === 'proximity' && (
                  <>
                    <circle cx="24" cy="20" r="4.5" fill="var(--accent)" />
                    <circle cx="36" cy="20" r="4.5" fill="var(--accent)" />
                    <circle cx="30" cy="34" r="4.5" fill="var(--accent)" />
                    <circle cx="102" cy="20" r="4.5" fill="var(--accent)" />
                    <circle cx="114" cy="20" r="4.5" fill="var(--accent)" />
                    <circle cx="108" cy="34" r="4.5" fill="var(--accent)" />
                  </>
                )}
                {g.key === 'similarity' && (
                  <>
                    {[20, 45, 70, 95, 120].map((x, idx) => (
                      <circle
                        key={x}
                        cx={x}
                        cy="27"
                        r="6"
                        fill={idx % 2 === 0 ? 'var(--teal)' : 'var(--coral)'}
                      />
                    ))}
                  </>
                )}
                {g.key === 'continuity' && (
                  <>
                    <path d="M 15 40 Q 70 8 125 40" fill="none" stroke="var(--accent)" strokeWidth="3" />
                    <line x1="25" y1="12" x2="115" y2="44" stroke="var(--coral)" strokeWidth="2.5" strokeDasharray="4 3" />
                  </>
                )}
                {g.key === 'closure' && (
                  <circle cx="70" cy="27" r="16" fill="none" stroke="var(--accent)" strokeWidth="4" strokeDasharray="18 8" />
                )}
                {g.key === 'enclosure' && (
                  <>
                    <rect x="18" y="10" width="48" height="34" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
                    <circle cx="34" cy="27" r="4.5" fill="var(--text)" />
                    <circle cx="50" cy="27" r="4.5" fill="var(--text)" />
                    <circle cx="92" cy="27" r="4.5" fill="var(--text)" />
                    <circle cx="110" cy="27" r="4.5" fill="var(--text)" />
                  </>
                )}
                {g.key === 'figure' && (
                  <>
                    <rect x="20" y="6" width="100" height="42" fill="#1e293b" rx="4" />
                    <circle cx="70" cy="27" r="13" fill="#faf8f5" />
                  </>
                )}
                {g.key === 'connected' && (
                  <>
                    <line x1="30" y1="27" x2="65" y2="27" stroke="var(--accent)" strokeWidth="2.5" />
                    <circle cx="30" cy="27" r="6" fill="var(--accent)" />
                    <circle cx="65" cy="27" r="6" fill="var(--accent)" />
                    <circle cx="105" cy="27" r="6" fill="var(--text-soft)" />
                  </>
                )}
                {g.key === 'fate' && (
                  <>
                    <path d="M 20 38 L 48 16 M 42 16 L 48 16 L 48 22" stroke="var(--teal)" strokeWidth="2.5" fill="none" />
                    <path d="M 54 38 L 82 16 M 76 16 L 82 16 L 82 22" stroke="var(--teal)" strokeWidth="2.5" fill="none" />
                    <path d="M 105 16 L 105 42 M 100 36 L 105 42 L 110 36" stroke="var(--coral)" strokeWidth="2.5" fill="none" />
                  </>
                )}
                {g.key === 'pragnanz' && (
                  <>
                    <circle cx="58" cy="27" r="14" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
                    <rect x="68" y="13" width="26" height="28" fill="none" stroke="var(--coral)" strokeWidth="2.5" />
                  </>
                )}
              </svg>
              <div style={{ fontWeight: 700, fontSize: 13.5 }}>{g.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{g.desc}</div>
            </div>
          ))}
        </div>

        {/* Mid-Sem Q4 GESTALT Puzzle */}
        <div className="card-subtle">
          <div style={{ fontWeight: 700, marginBottom: 6 }}>
            Mid-Sem Q4 Exam Puzzle: Click Each Stylized Letter of &ldquo;GESTALT&rdquo;
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            {GESTALT_LETTERS.map((item, idx) => (
              <button
                key={idx}
                className={`btn ${activeLetterIdx === idx ? 'btn-primary' : ''}`}
                style={{ fontSize: 20, fontWeight: 800, minWidth: 48, fontFamily: 'var(--mono)' }}
                onClick={() => setActiveLetterIdx(idx)}
              >
                {item.letter}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 14 }}>
            <strong>Letter &ldquo;{GESTALT_LETTERS[activeLetterIdx].letter}&rdquo;:</strong>{' '}
            <span className="badge badge-teal">{GESTALT_LETTERS[activeLetterIdx].principle}</span>{' '}
            <span style={{ color: 'var(--text-muted)', marginLeft: 6 }}>
              {GESTALT_LETTERS[activeLetterIdx].note}
            </span>
          </div>
        </div>
      </div>

      {/* 4.4 Historical Plots */}
      <div className="lab-panel" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="badge badge-amber" style={{ marginBottom: 6 }}>
              High-Yield Historical Visualizations
            </span>
            <h3 style={{ fontSize: 19, fontWeight: 700 }}>
              Nightingale (1858), Minard (1869) &amp; Dr. John Snow (1854)
            </h3>
          </div>
          <div className="tab-group">
            <button className={`tab-btn ${histPlot === 'nightingale' ? 'active' : ''}`} onClick={() => setHistPlot('nightingale')}>
              Nightingale Coxcomb (1858)
            </button>
            <button className={`tab-btn ${histPlot === 'minard' ? 'active' : ''}`} onClick={() => setHistPlot('minard')}>
              Minard Napoleon (1869)
            </button>
            <button className={`tab-btn ${histPlot === 'snow' ? 'active' : ''}`} onClick={() => setHistPlot('snow')}>
              John Snow Cholera (1854)
            </button>
          </div>
        </div>

        {histPlot === 'nightingale' && (
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <svg viewBox="0 0 260 220" style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10 }}>
                <g transform="translate(130, 110)">
                  {/* 8 simplified monthly polar wedges */}
                  {[
                    { ang: 0, dis: 92, wnd: 22, oth: 14 },
                    { ang: 45, dis: 80, wnd: 20, oth: 12 },
                    { ang: 90, dis: 56, wnd: 18, oth: 11 },
                    { ang: 135, dis: 44, wnd: 16, oth: 10 },
                    { ang: 180, dis: 36, wnd: 14, oth: 9 },
                    { ang: 225, dis: 32, wnd: 13, oth: 8 },
                    { ang: 270, dis: 62, wnd: 19, oth: 12 },
                    { ang: 315, dis: 76, wnd: 21, oth: 13 },
                  ].map((w, i) => {
                    const scale = nightingaleScale === 'actual' ? 1 : 0.72;
                    const r1 = w.dis * scale;
                    const a1 = ((w.ang - 20) * Math.PI) / 180;
                    const a2 = ((w.ang + 20) * Math.PI) / 180;
                    const path = (rad: number) =>
                      `M 0 0 L ${(rad * Math.cos(a1)).toFixed(1)} ${(rad * Math.sin(a1)).toFixed(1)} A ${rad} ${rad} 0 0 1 ${(rad * Math.cos(a2)).toFixed(1)} ${(rad * Math.sin(a2)).toFixed(1)} Z`;
                    return (
                      <g key={i}>
                        <path d={path(r1)} fill="#60a5fa" opacity={0.75} stroke="#1d4ed8" strokeWidth="0.8" />
                        <path d={path(w.wnd)} fill="#f87171" opacity={0.85} stroke="#be123c" strokeWidth="0.8" />
                        <path d={path(w.oth)} fill="#334155" opacity={0.85} />
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="badge badge-accent">Florence Nightingale&apos;s Coxcomb / Rose Diagram (1858)</div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                <strong>Major Contribution:</strong> Visualized Crimean War mortality by month, proving{' '}
                <strong style={{ color: 'var(--accent)' }}>preventable infectious diseases (blue)</strong> caused vastly more deaths than{' '}
                <strong style={{ color: 'var(--crimson)' }}>battle wounds (red)</strong> or <strong>other causes (black)</strong>—catalyzing hospital sanitation reform.
              </p>
              <Callout kind="trap" title="Exam Inaccuracy / Limitation">
                Polar wedge <strong>area scales with the square of the radius</strong> (<MathTex math="A \propto r^2" />). If viewers read radius linearly instead of area (or vice versa), large wedges appear quadratically exaggerated!
              </Callout>
              <button
                className="btn btn-sm"
                onClick={() => setNightingaleScale((s) => (s === 'actual' ? 'linearWarn' : 'actual'))}
              >
                Toggle Comparison: {nightingaleScale === 'actual' ? 'Full r² Area' : 'Scaled Radii'}
              </button>
            </div>
          </div>
        )}

        {histPlot === 'minard' && (
          <div>
            <svg viewBox="0 0 600 205" style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, marginBottom: 12 }}>
              {/* Advance band (tan) shrinking */}
              <path d="M 30 35 L 220 45 L 380 56 L 540 62 L 540 78 L 380 80 L 220 82 L 30 92 Z" fill="#d6b48c" opacity={0.85} />
              {/* Retreat band (black) shrinking sharply */}
              <path d="M 540 78 L 410 92 L 260 105 L 120 116 L 30 124 L 30 129 L 120 124 L 260 116 L 410 105 L 540 88 Z" fill="#1e293b" />
              {/* City pins */}
              <text x="36" y="25" fontSize="11" fontWeight="700" fill="var(--text)">Neman River (422,000)</text>
              <text x="515" y="52" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--text)">Moscow (100,000)</text>
              <text x="36" y="145" fontSize="11" fontWeight="700" fill="var(--crimson)">Return Survivors: 10,000</text>
              {/* Temperature line below */}
              <line x1="30" y1="162" x2="540" y2="162" stroke="var(--border-strong)" strokeWidth="1" />
              <polyline points="540,162 410,174 260,185 120,192 30,188" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
              <text x="290" y="198" textAnchor="middle" fontSize="11" fill="var(--accent)">
                Retreat Temperature Drop (0°C down to −30°R)
              </text>
            </svg>
            <div className="grid-2">
              <div className="card-subtle">
                <strong>6+ Simultaneous Dimensions Encoded:</strong>
                <ol style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--text-muted)' }}>
                  <li><strong>Army size</strong> (ribbon thickness)</li>
                  <li><strong>Geography</strong> (latitude &amp; longitude / rivers / cities)</li>
                  <li><strong>Direction</strong> (tan = advance, black = retreat)</li>
                  <li><strong>Temperature</strong> during the deadly retreat</li>
                  <li><strong>Time progression</strong> (calendar dates along retreat)</li>
                  <li><strong>Survivor counts</strong> (422k → 100k → 10k)</li>
                </ol>
              </div>
              <div className="card-subtle">
                <strong>Exam Comparison Note:</strong>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 6 }}>
                  Tufte calls Minard&apos;s 1869 map arguably the greatest statistical graphic ever drawn because it integrates narrative, multivariate density, and cause-and-effect (temperature vs troop collapse). Limitation: dense encoding sacrifices quick single-number lookup and simplifies battle casualties vs freezing.
                </p>
              </div>
            </div>
          </div>
        )}

        {histPlot === 'snow' && (
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <svg viewBox="0 0 260 200" style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10 }}>
              {/* Schematic Soho streets */}
              <line x1="20" y1="98" x2="240" y2="98" stroke="var(--border-strong)" strokeWidth="8" />
              <line x1="130" y1="20" x2="130" y2="180" stroke="var(--border-strong)" strokeWidth="7" />
              <line x1="65" y1="35" x2="205" y2="165" stroke="var(--border-strong)" strokeWidth="5" />
              {/* Death dots clustered near center pump */}
              {[
                [122, 90], [136, 92], [126, 108], [139, 106], [116, 102],
                [144, 96], [124, 82], [135, 84], [118, 114], [142, 112],
                [108, 96], [150, 102], [128, 72], [132, 122], [85, 88], [178, 114],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3.5" fill="var(--crimson)" />
              ))}
              {/* Broad Street Pump */}
              <circle cx="130" cy="98" r="8" fill="var(--accent)" stroke="#fff" strokeWidth="2" />
              <text x="142" y="88" fontSize="11" fontWeight="700" fill="var(--accent)">Broad St. Pump</text>
            </svg>
            <div>
              <div className="badge badge-crimson" style={{ marginBottom: 8 }}>Dr. John Snow&apos;s Cholera Dot Map (1854)</div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 10 }}>
                <strong>Contribution:</strong> Plotted individual cholera death locations across London&apos;s Soho district, visually pinpointing the contaminated <strong>Broad Street water pump</strong> as the outbreak epicenter (proving waterborne transmission).
              </p>
              <Callout kind="trap" title="Key Limitation">
                Raw death counts were plotted without <strong>normalizing by population density</strong>—a dense street naturally exhibits more deaths even at identical per-capita risk.
              </Callout>
            </div>
          </div>
        )}
      </div>

      <PracticeQABlock questions={M4_QUESTIONS} />
    </div>
  );
};
