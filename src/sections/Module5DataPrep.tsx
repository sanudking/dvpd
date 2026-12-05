import React, { useMemo, useState } from 'react';
import { MathProse, MathTex } from '../components/Math';
import { Callout, PracticeQABlock, SectionHeader, type PracticeQuestionItem } from '../components/ModuleHelpers';

interface Props {
  isMastered: boolean;
  onToggleMastered: () => void;
}

const SCALE_QUIZ = [
  { item: 'Blood Type (A, B, AB, O)', scale: 'Nominal', reason: 'Labels only; no meaningful order or arithmetic.' },
  { item: 'PIN Code / Roll Number', scale: 'Nominal', reason: 'Numeric digits used purely as identifiers—mean/SD are meaningless!' },
  { item: '1–5 Star Rating / Mild–Moderate–Severe', scale: 'Ordinal', reason: 'Meaningful ranking, but intervals between levels are unknown/unequal.' },
  { item: 'Temperature in °C / Calendar Year', scale: 'Interval', reason: 'Equal differences (+10°C), but arbitrary zero (40°C is NOT twice as hot as 20°C).' },
  { item: 'Weight (kg), Age, Watch Time, Kelvin (K)', scale: 'Ratio', reason: 'True zero means "absence of quantity", making ratios ("twice as much") valid.' },
];

const M5_QUESTIONS: PracticeQuestionItem[] = [
  {
    id: 'm5-q1',
    source: 'Pre-Midsem Exam Trap',
    question:
      'Why is applying One-Hot Encoding to an ordinal variable like `{Mild, Moderate, Severe}` problematic? What happens geometrically?',
    answerSteps: [
      'One-Hot Encoding maps `Mild` $\\to (1,0,0)$, `Moderate` $\\to (0,1,0)$, and `Severe` $\\to (0,0,1)$.',
      'Every pair lies at the exact same Euclidean distance $\\sqrt{(1-0)^2+(0-1)^2} = \\mathbf{\\sqrt{2}}$ (vertices of an equilateral triangle), completely destroying the ordered relationship (`Mild < Moderate < Severe`).',
    ],
  },
  {
    id: 'm5-q2',
    source: 'Encoding Numerical',
    question:
      'A categorical column has $C = 37$ distinct values. How many columns are needed under (a) One-Hot Encoding and (b) Binary Encoding?',
    answerSteps: [
      '**(a) One-Hot Encoding:** $C = \\mathbf{37}$ columns (or $36$ with drop-first).',
      '**(b) Binary Encoding:** $\\lceil \\log_2 C \\rceil = \\lceil \\log_2 37 \\rceil = \\mathbf{6}$ bit columns, since $2^5 = 32 < 37 \\le 64 = 2^6$.',
    ],
  },
  {
    id: 'm5-q3',
    source: 'Preprocessing Theory',
    question:
      'Distinguish between MCAR, MAR, and MNAR missingness mechanisms and state when listwise row deletion is biased.',
    answerSteps: [
      '**MCAR (Missing Completely at Random):** Missingness is independent of both observed and unobserved values (e.g., random sensor packet drop) $\\to$ deletion is **safe/unbiased**.',
      '**MAR (Missing at Random):** Missingness depends on *observed* variables (e.g., younger respondents skip income) $\\to$ **impute** using observed features.',
      '**MNAR (Missing Not at Random):** Missingness depends on the *unobserved value itself* (e.g., extreme high earners omit salary or severe patients drop out) $\\to$ **deletion causes severe bias**; model missingness explicitly.',
    ],
  },
];

export const Module5DataPrep: React.FC<Props> = ({ isMastered, onToggleMastered }) => {
  const [selectedScaleIdx, setSelectedScaleIdx] = useState(0);
  const [encodeMode, setEncodeMode] = useState<'ordinal' | 'onehot'>('onehot');
  const [numCategories, setNumCategories] = useState(37);

  // Binning & Normalization Studio
  const [rawInput, setRawInput] = useState('25, 30, 35, 45, 50');
  const [binCount, setBinCount] = useState(3);

  const parsedNums = useMemo(() => {
    const arr = rawInput
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n));
    return arr.length >= 2 ? arr : [25, 30, 35, 45, 50];
  }, [rawInput]);

  const normStats = useMemo(() => {
    const min = Math.min(...parsedNums);
    const max = Math.max(...parsedNums);
    const range = max - min || 1;
    const mean = parsedNums.reduce((a, b) => a + b, 0) / parsedNums.length;
    const sampleVar =
      parsedNums.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / Math.max(1, parsedNums.length - 1);
    const sampleSd = Math.sqrt(sampleVar) || 1;
    const maxAbs = Math.max(...parsedNums.map((v) => Math.abs(v))) || 1;
    const decK = Math.ceil(Math.log10(maxAbs + 1e-9));
    const decDiv = Math.pow(10, Math.max(0, decK));

    // Equal width bins
    const width = range / binCount;
    const eqWidthBins = Array.from({ length: binCount }, (_, i) => {
      const lo = min + i * width;
      const hi = i === binCount - 1 ? max + 1e-9 : min + (i + 1) * width;
      const items = parsedNums.filter((v) => v >= lo && (i === binCount - 1 ? v <= max : v < hi));
      return { range: `[${lo.toFixed(1)}, ${(min + (i + 1) * width).toFixed(1)}]`, items };
    });

    // Equal frequency bins
    const sorted = parsedNums.slice().sort((a, b) => a - b);
    const perBin = Math.ceil(sorted.length / binCount);
    const eqFreqBins = Array.from({ length: binCount }, (_, i) => ({
      items: sorted.slice(i * perBin, (i + 1) * perBin),
    }));

    return {
      min,
      max,
      mean,
      sampleSd,
      decK,
      decDiv,
      eqWidthBins,
      eqFreqBins,
      rows: parsedNums.map((x) => ({
        x,
        minmax: (x - min) / range,
        z: (x - mean) / sampleSd,
        dec: x / decDiv,
      })),
    };
  }, [parsedNums, binCount]);

  const binaryBits = Math.max(1, Math.ceil(Math.log2(Math.max(2, numCategories))));

  return (
    <div>
      <SectionHeader
        badge="Module 5 • Pre-Midsem Essentials"
        badgeTone="accent"
        title="Data Types, Scales, Encoding & Preprocessing"
        subtitle="Measurement scales, ordinal vs. one-hot geometry, binning, normalization, missingness (MCAR/MAR/MNAR), and outliers."
        isMastered={isMastered}
        onToggleMastered={onToggleMastered}
      />

      {/* 5.1 Scales of Measurement */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          5.1 Data Types &amp; The 4 Scales of Measurement
        </h2>
        <div className="table-wrap" style={{ marginBottom: 14 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Scale</th>
                <th>Category</th>
                <th>Permitted Ops</th>
                <th>Zero Type</th>
                <th>Classic Examples</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Nominal</strong></td>
                <td>Qualitative</td>
                <td><MathTex math="=, \neq" /> (Mode only)</td>
                <td>None</td>
                <td>Blood type, Roll number, PIN code</td>
              </tr>
              <tr>
                <td><strong>Ordinal</strong></td>
                <td>Qualitative</td>
                <td><MathTex math="=, \neq, <, >" /> (Median, Rank)</td>
                <td>None</td>
                <td>1–5 star rating, Mild / Moderate / Severe</td>
              </tr>
              <tr>
                <td><strong>Interval</strong></td>
                <td>Quantitative</td>
                <td><MathTex math="+, -" /> (Mean, SD; NO ratios)</td>
                <td>Arbitrary zero</td>
                <td>°C, °F, Calendar year (2000, 2026)</td>
              </tr>
              <tr>
                <td><strong>Ratio</strong></td>
                <td>Quantitative</td>
                <td><MathTex math="+, -, \times, \div" /> (All valid)</td>
                <td>True zero</td>
                <td>Weight, Kelvin, Age, Watch time, Revenue</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card-subtle">
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Quick Variable Classifier (Click any item):</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {SCALE_QUIZ.map((q, idx) => (
              <button
                key={q.item}
                className={`btn btn-sm ${selectedScaleIdx === idx ? 'btn-primary' : ''}`}
                onClick={() => setSelectedScaleIdx(idx)}
              >
                {q.item}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 14 }}>
            <span className="badge badge-teal">{SCALE_QUIZ[selectedScaleIdx].scale}</span>{' '}
            <span style={{ color: 'var(--text-muted)', marginLeft: 6 }}>
              {SCALE_QUIZ[selectedScaleIdx].reason}
            </span>
          </div>
        </div>
      </div>

      {/* 5.2 Encoding Geometry Lab */}
      <div className="lab-panel" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="badge badge-crimson" style={{ marginBottom: 6 }}>
              Encoding Geometry &amp; Binary Bit Calculator
            </span>
            <h3 style={{ fontSize: 18.5, fontWeight: 700 }}>
              Why One-Hot Encoding Destroys Ordinal Order (<MathTex math="\sqrt{2}" /> Equilateral Triangle)
            </h3>
          </div>
          <div className="tab-group">
            <button className={`tab-btn ${encodeMode === 'onehot' ? 'active' : ''}`} onClick={() => setEncodeMode('onehot')}>
              One-Hot (Nominal Only!)
            </button>
            <button className={`tab-btn ${encodeMode === 'ordinal' ? 'active' : ''}`} onClick={() => setEncodeMode('ordinal')}>
              Ordinal Encoding
            </button>
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <svg viewBox="0 0 320 200" style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10 }}>
            {encodeMode === 'onehot' ? (
              <>
                <polygon points="160,34 75,160 245,160" fill="var(--crimson-soft)" stroke="var(--crimson)" strokeWidth="2" />
                <text x="160" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Mild (1,0,0)</text>
                <text x="64" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Moderate (0,1,0)</text>
                <text x="256" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Severe (0,0,1)</text>
                <text x="104" y="96" fontSize="11" fontWeight="700" fill="var(--crimson)">d = √2</text>
                <text x="200" y="96" fontSize="11" fontWeight="700" fill="var(--crimson)">d = √2</text>
                <text x="160" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--crimson)">d = √2</text>
                <circle cx="160" cy="34" r="6" fill="var(--accent)" />
                <circle cx="75" cy="160" r="6" fill="var(--accent)" />
                <circle cx="245" cy="160" r="6" fill="var(--accent)" />
              </>
            ) : (
              <>
                <line x1="55" y1="100" x2="265" y2="100" stroke="var(--teal)" strokeWidth="3" />
                <circle cx="65" cy="100" r="7" fill="var(--teal)" />
                <circle cx="160" cy="100" r="7" fill="var(--teal)" />
                <circle cx="255" cy="100" r="7" fill="var(--teal)" />
                <text x="65" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Mild = 0</text>
                <text x="160" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Moderate = 1</text>
                <text x="255" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Severe = 2</text>
                <text x="112" y="125" textAnchor="middle" fontSize="11" fill="var(--teal)">d = 1</text>
                <text x="208" y="125" textAnchor="middle" fontSize="11" fill="var(--teal)">d = 1</text>
                <text x="160" y="152" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
                  d(Mild, Severe) = 2 &gt; d(Mild, Moderate) = 1
                </text>
              </>
            )}
          </svg>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="card-subtle">
              <strong>Interactive Binary Encoding Bit-Width Calculator</strong>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '4px 0 10px' }}>
                Binary encoding needs <MathTex math="\lceil \log_2 C \rceil" /> bit columns for <MathTex math="C" /> categories:
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <label style={{ fontSize: 13.5, fontWeight: 600 }}>
                  Categories C =
                  <input
                    type="number"
                    min={2}
                    max={5000}
                    value={numCategories}
                    onChange={(e) => setNumCategories(Math.max(2, Number(e.target.value)))}
                    style={{
                      width: 78,
                      marginLeft: 8,
                      padding: '4px 8px',
                      borderRadius: 6,
                      border: '1px solid var(--border-strong)',
                      background: 'var(--bg)',
                    }}
                  />
                </label>
                <span className="badge badge-accent">
                  Needs {binaryBits} bits (2^{binaryBits} = {Math.pow(2, binaryBits)})
                </span>
              </div>
            </div>
            <Callout kind="info" title="Encoding Summary Rule">
              <strong>Ordinal</strong> for ordered levels (assumes equal spacing); <strong>One-Hot</strong> for unordered nominal categories; <strong>Binary</strong> when high-cardinality nominal features would explode One-Hot width.
            </Callout>
          </div>
        </div>
      </div>

      {/* 5.3 Interactive Binning & Normalization Studio */}
      <div className="lab-panel" style={{ marginBottom: 24 }}>
        <span className="badge badge-teal" style={{ marginBottom: 6 }}>
          Interactive Normalization &amp; Binning Studio
        </span>
        <h3 style={{ fontSize: 18.5, fontWeight: 700, marginBottom: 10 }}>
          Compute Min–Max, Z-Score, Decimal Scaling &amp; Binning Live
        </h3>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 14 }}>
          <input
            type="text"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            style={{
              flex: 1,
              minWidth: 220,
              padding: '8px 12px',
              borderRadius: 8,
              border: '1px solid var(--border-strong)',
              background: 'var(--bg)',
              fontFamily: 'var(--mono)',
              fontSize: 13.5,
            }}
          />
          <button className="btn btn-sm" onClick={() => setRawInput('25, 30, 35, 45, 50')}>
            T3 Q13 Age
          </button>
          <button className="btn btn-sm" onClick={() => setRawInput('30, 60, 90, 75, 120')}>
            T3 Q13 Income
          </button>
          <button className="btn btn-sm" onClick={() => setRawInput('10, 12, 14, 15, 18, 22, 95')}>
            Outlier Skew Test
          </button>
          <label style={{ fontSize: 13, fontWeight: 600 }}>
            Bins k={binCount}
            <input
              type="range"
              min={2}
              max={5}
              value={binCount}
              onChange={(e) => setBinCount(Number(e.target.value))}
              style={{ marginLeft: 8, verticalAlign: 'middle' }}
            />
          </label>
        </div>

        <div className="table-wrap" style={{ marginBottom: 14 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Raw x</th>
                <th>Min–Max [0, 1]</th>
                <th>Z-Score (Sample SD)</th>
                <th>Decimal Scaling (x / 10^{normStats.decK})</th>
              </tr>
            </thead>
            <tbody>
              {normStats.rows.map((r, i) => (
                <tr key={i}>
                  <td className="mono"><strong>{r.x}</strong></td>
                  <td className="mono">{r.minmax.toFixed(4)}</td>
                  <td className="mono">{r.z.toFixed(4)}</td>
                  <td className="mono">{r.dec.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid-2">
          <div className="card-subtle">
            <div style={{ fontWeight: 700, marginBottom: 4 }}>Equal-Width Binning (Sensitive to Outliers)</div>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 6 }}>
              <MathTex math="\text{Width} = \frac{\max - \min}{k}" /> → uniform value ranges, uneven item counts.
            </p>
            <div className="mono" style={{ fontSize: 12.5 }}>
              {normStats.eqWidthBins.map((b, i) => (
                <div key={i}>
                  Bin {i + 1} {b.range}: [{b.items.join(', ')}]
                </div>
              ))}
            </div>
          </div>
          <div className="card-subtle">
            <div style={{ fontWeight: 700, marginBottom: 4 }}>Equal-Frequency Binning</div>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 6 }}>
              <MathTex math="\text{Items/bin} = \frac{n}{k}" /> → balanced item counts, uneven ranges.
            </p>
            <div className="mono" style={{ fontSize: 12.5 }}>
              {normStats.eqFreqBins.map((b, i) => (
                <div key={i}>
                  Bin {i + 1}: [{b.items.join(', ')}]
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5.4 Missing Values & Outliers */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          5.3 Missing Values (MCAR, MAR, MNAR) &amp; Outlier Categories
        </h2>
        <div className="grid-3" style={{ marginBottom: 14 }}>
          <div className="card-subtle">
            <span className="badge badge-teal" style={{ marginBottom: 6 }}>MCAR</span>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Missing Completely at Random</div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
              Purely random loss unrelated to any data → <strong>safe to delete</strong> without bias.
            </p>
          </div>
          <div className="card-subtle">
            <span className="badge badge-amber" style={{ marginBottom: 6 }}>MAR</span>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Missing at Random</div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
              Depends on <em>observed</em> variables → <strong>impute</strong> (regression, k-NN, group median).
            </p>
          </div>
          <div className="card-subtle">
            <span className="badge badge-crimson" style={{ marginBottom: 6 }}>MNAR</span>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Missing Not at Random</div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
              Depends on the <em>unobserved value itself</em> → deletion <strong>causes bias</strong>; model missingness!
            </p>
          </div>
        </div>
        <div className="card-subtle">
          <strong>Three Outlier Types:</strong>{' '}
          <MathProse
            text={
              '**Global (Point)** outliers deviate far outside $Q_1 - 1.5\\,\\text{IQR}$ or $Q_3 + 1.5\\,\\text{IQR}$; **Contextual** outliers are abnormal only within a specific context (e.g. 30°C in winter); **Collective** outliers are a sequence/group deviating together (e.g. prolonged server flatline).'
            }
          />
        </div>
      </div>

      <PracticeQABlock questions={M5_QUESTIONS} />
    </div>
  );
};
