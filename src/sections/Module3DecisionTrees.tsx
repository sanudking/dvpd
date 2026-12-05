import React, { useMemo, useState } from 'react';
import { MathTex } from '../components/Math';
import { Callout, PracticeQABlock, SectionHeader, type PracticeQuestionItem } from '../components/ModuleHelpers';

interface Props {
  isMastered: boolean;
  onToggleMastered: () => void;
}

const calcEntropy = (pos: number, neg: number) => {
  const total = pos + neg;
  if (total === 0) return 0;
  const p1 = pos / total;
  const p2 = neg / total;
  const t1 = p1 > 0 ? -p1 * Math.log2(p1) : 0;
  const t2 = p2 > 0 ? -p2 * Math.log2(p2) : 0;
  return t1 + t2;
};

const calcGini = (pos: number, neg: number) => {
  const total = pos + neg;
  if (total === 0) return 0;
  const p1 = pos / total;
  const p2 = neg / total;
  return p1 * (1 - p1) + p2 * (1 - p2);
};

interface SplitDataset {
  name: string;
  rootPos: number;
  rootNeg: number;
  attributes: Array<{
    name: string;
    branches: Array<{ label: string; pos: number; neg: number }>;
  }>;
}

const DATASETS: Record<'playtennis' | 'netflix', SplitDataset> = {
  playtennis: {
    name: 'PlayTennis (14 Days — Lecture Worked Example)',
    rootPos: 9,
    rootNeg: 5,
    attributes: [
      {
        name: 'Outlook',
        branches: [
          { label: 'Sunny', pos: 2, neg: 3 },
          { label: 'Overcast', pos: 4, neg: 0 },
          { label: 'Rain', pos: 3, neg: 2 },
        ],
      },
      {
        name: 'Humidity',
        branches: [
          { label: 'High', pos: 3, neg: 4 },
          { label: 'Normal', pos: 6, neg: 1 },
        ],
      },
      {
        name: 'Wind',
        branches: [
          { label: 'Weak', pos: 6, neg: 2 },
          { label: 'Strong', pos: 3, neg: 3 },
        ],
      },
      {
        name: 'Temp',
        branches: [
          { label: 'Hot', pos: 2, neg: 2 },
          { label: 'Mild', pos: 4, neg: 2 },
          { label: 'Cool', pos: 3, neg: 1 },
        ],
      },
    ],
  },
  netflix: {
    name: 'Netflix Churn (C1–C8 — End-Sem Dec 2025 Q6)',
    rootPos: 4,
    rootNeg: 4,
    attributes: [
      {
        name: 'Usage Level',
        branches: [
          { label: 'Low', pos: 0, neg: 3 },
          { label: 'Medium', pos: 2, neg: 1 },
          { label: 'High', pos: 2, neg: 0 },
        ],
      },
      {
        name: 'Support Calls',
        branches: [
          { label: 'Low', pos: 4, neg: 1 },
          { label: 'High', pos: 0, neg: 3 },
        ],
      },
      {
        name: 'Age Group',
        branches: [
          { label: 'Young', pos: 1, neg: 2 },
          { label: 'Middle', pos: 2, neg: 1 },
          { label: 'Senior', pos: 1, neg: 1 },
        ],
      },
    ],
  },
};

const M3_QUESTIONS: PracticeQuestionItem[] = [
  {
    id: 'm3-q1',
    source: 'End-Sem Dec 2025 T/F',
    question:
      'If a feature in a decision tree split is purely binary, the maximum entropy of the training data subset before the split is $1.0$, regardless of the probability distribution of the target class in that subset.',
    answerSteps: [
      '**False.** Entropy $H(S) = -\\sum_{c \\in C} p_c \\log_2 p_c$ depends strictly on the **target class distribution** in subset $S$, NOT on whether the splitting attribute is binary.',
      'If the target has 2 classes with a skewed split (e.g. $90\\% / 10\\%$), $H(S) = 0.469 < 1.0$. If the target has $C \\ge 3$ classes, max entropy is $\\log_2 C > 1.0$.',
    ],
  },
  {
    id: 'm3-q2',
    source: 'End-Sem Dec 2025 Q6',
    question:
      'For the Netflix Churn dataset (C1–C8), build a Decision Tree and classify **C9 = (Middle, Low, Low)**.',
    answerSteps: [
      'Root $S = [4\\text{ Yes}, 4\\text{ No}] \\implies H(S) = -\\frac{4}{8}\\log_2\\frac{4}{8} - \\frac{4}{8}\\log_2\\frac{4}{8} = \\mathbf{1.0}$.',
      'Information Gains: $IG(\\text{Usage}) = \\mathbf{0.6556}$, $IG(\\text{Support}) = 0.5488$, $IG(\\text{Age}) = 0.0613 \\implies$ **Root = Usage Level**.',
      '`Usage = Low` gives pure **No** (C4, C6, C7); `Usage = High` gives pure **Yes** (C1, C3); `Usage = Medium` splits on `Support Calls` (`High` $\\to$ **No**, `Low` $\\to$ **Yes**).',
      'For **C9 (Middle, Low, Low)**: `Usage Level = Low` $\\implies$ **No**.',
    ],
  },
  {
    id: 'm3-q3',
    source: 'End-Sem Dec 2024 Q5',
    question:
      'Given AdhMed (5 Yes, 3 No), compute its Entropy, find the root attribute, build the tree, and predict Uday(Y,Y,Y,Y), Vinay(N,Y,N,Y), and Wasim(Y,Y,N,N).',
    answerSteps: [
      '$H(\\text{AdhMed}) = -\\frac{5}{8}\\log_2\\frac{5}{8} - \\frac{3}{8}\\log_2\\frac{3}{8} = \\mathbf{0.9544}$; $\\text{Gini} = 1 - (5/8)^2 - (3/8)^2 = \\mathbf{0.4688}$.',
      '**Root = CareSup**. Under `CareSup = Yes`, split on `DailyDose`: `Yes` $\\to$ **No**, `No` $\\to$ **Yes**. Under `CareSup = No`, split on `DailyDose`: `Yes` $\\to$ **Yes**, `No` $\\to$ **No**.',
      'Predictions: **Uday = No**, **Vinay = No**, **Wasim = Yes**.',
    ],
  },
];

export const Module3DecisionTrees: React.FC<Props> = ({ isMastered, onToggleMastered }) => {
  const [posCount, setPosCount] = useState(9);
  const [negCount, setNegCount] = useState(5);
  const [datasetKey, setDatasetKey] = useState<'playtennis' | 'netflix'>('playtennis');
  const [selectedAttrIdx, setSelectedAttrIdx] = useState(0);
  const [treeView, setTreeView] = useState<'playtennis' | 'netflix' | 'adhmed'>('netflix');

  const H = calcEntropy(posCount, negCount);
  const G = calcGini(posCount, negCount);
  const pPlus = posCount + negCount === 0 ? 0.5 : posCount / (posCount + negCount);

  const entropyCurvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const p = i / 100;
      const h = (p > 0 ? -p * Math.log2(p) : 0) + (1 - p > 0 ? -(1 - p) * Math.log2(1 - p) : 0);
      const x = 35 + p * 260;
      const y = 165 - h * 130;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const giniCurvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const p = i / 100;
      const g = 2 * p * (1 - p);
      const x = 35 + p * 260;
      const y = 165 - g * 130;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const activeDS = DATASETS[datasetKey];
  const rootH = calcEntropy(activeDS.rootPos, activeDS.rootNeg);
  const totalN = activeDS.rootPos + activeDS.rootNeg;
  const attrStats = activeDS.attributes.map((attr) => {
    const weightedChildH = attr.branches.reduce((acc, b) => {
      const bn = b.pos + b.neg;
      return acc + (bn / totalN) * calcEntropy(b.pos, b.neg);
    }, 0);
    return {
      ...attr,
      weightedChildH,
      ig: rootH - weightedChildH,
    };
  });
  const bestAttrName = attrStats.slice().sort((a, b) => b.ig - a.ig)[0]?.name;
  const chosenAttr = attrStats[selectedAttrIdx] ?? attrStats[0];

  return (
    <div>
      <SectionHeader
        badge="Module 3 • Post-Midsem Core"
        badgeTone="coral"
        title="Decision Trees: Entropy, Gini & Information Gain"
        subtitle="Greedy top-down tree induction, impurity metrics, continuous splits, and stopping criteria."
        isMastered={isMastered}
        onToggleMastered={onToggleMastered}
      />

      {/* 3.1 Core Concepts */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          3.1 Structure, Greedy Induction &amp; Impurity Formulas
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>
          A decision tree works like a game of &ldquo;20 questions&rdquo;: <strong>internal nodes</strong> test an attribute,{' '}
          <strong>branches</strong> represent attribute values, and <strong>leaf nodes</strong> output class labels.
          Because finding the globally optimal smallest decision tree is <strong>NP-hard</strong>, ID3/C4.5 uses a{' '}
          <strong>greedy heuristic</strong>, picking the attribute with the highest Information Gain at each node.
        </p>

        <div className="grid-3" style={{ marginBottom: 14 }}>
          <div className="card-subtle">
            <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>Entropy H(S)</div>
            <MathTex math="H(S) = -\sum_{c \in C} p_c \log_2 p_c" block />
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Measures expected bits to encode a class label. Pure (<MathTex math="p=1" />) → 0; 50–50 binary → 1.0.
            </p>
          </div>
          <div className="card-subtle">
            <div style={{ fontWeight: 700, color: 'var(--teal)', marginBottom: 4 }}>Gini Index</div>
            <MathTex math="\text{Gini}(S) = \sum_{c=1}^C p_c(1 - p_c) = 1 - \sum_{c=1}^C p_c^2" block />
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Alternative impurity measure (used by CART). Pure → 0; 50–50 binary → 0.5.
            </p>
          </div>
          <div className="card-subtle">
            <div style={{ fontWeight: 700, color: 'var(--coral)', marginBottom: 4 }}>Information Gain</div>
            <MathTex math="IG(S, A) = H(S) - \sum_{v} \frac{|S_v|}{|S|} H(S_v)" block />
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Expected reduction in entropy (bits saved) after splitting <MathTex math="S" /> on attribute <MathTex math="A" />.
            </p>
          </div>
        </div>

        <div className="grid-2">
          <div className="card-subtle">
            <strong>Continuous Attributes:</strong> Sort numeric values and test candidate threshold splits (e.g.{' '}
            <MathTex math="\text{height} > 175" />) to pick the threshold maximizing Information Gain / purity.
          </div>
          <div className="card-subtle">
            <strong>Stopping Criteria:</strong> Stop growing and create a leaf when (1) the node is{' '}
            <strong>pure</strong> (all examples share one label) or (2) <strong>no attributes remain</strong>.
          </div>
        </div>

        <Callout kind="trap" title="Dec 2025 True/False Trap">
          Entropy <MathTex math="H(S)" /> depends strictly on the <strong>target class distribution</strong> in subset{' '}
          <MathTex math="S" />, NOT whether the splitting attribute is binary!
        </Callout>
      </div>

      {/* Interactive Entropy & Gini Visualizer */}
      <div className="lab-panel" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="badge badge-accent" style={{ marginBottom: 6 }}>
              Interactive Impurity Lab
            </span>
            <h3 style={{ fontSize: 18.5, fontWeight: 700 }}>
              Explore Entropy <MathTex math="H(S)" /> &amp; Gini Index vs. Class Counts
            </h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button className="btn btn-sm" onClick={() => { setPosCount(4); setNegCount(4); }}>
              50–50 Split [4+,4−]
            </button>
            <button className="btn btn-sm" onClick={() => { setPosCount(9); setNegCount(5); }}>
              PlayTennis [9+,5−]
            </button>
            <button className="btn btn-sm" onClick={() => { setPosCount(5); setNegCount(3); }}>
              AdhMed [5+,3−]
            </button>
            <button className="btn btn-sm" onClick={() => { setPosCount(4); setNegCount(0); }}>
              Pure [4+,0−]
            </button>
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <svg
            viewBox="0 0 320 190"
            style={{
              width: '100%',
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 10,
            }}
          >
            {/* Axes */}
            <line x1="35" y1="165" x2="295" y2="165" stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1="35" y1="25" x2="35" y2="165" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="165" y="183" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
              p(+) = {pPlus.toFixed(2)}
            </text>
            <text x="18" y="38" fontSize="10.5" fill="var(--text-muted)">1.0</text>
            <text x="18" y="102" fontSize="10.5" fill="var(--text-muted)">0.5</text>
            <text x="18" y="165" fontSize="10.5" fill="var(--text-muted)">0</text>

            {/* Curves */}
            <path d={entropyCurvePath} fill="none" stroke="var(--accent)" strokeWidth="3" />
            <path d={giniCurvePath} fill="none" stroke="var(--teal)" strokeWidth="2.5" strokeDasharray="5 3" />

            {/* Current marker */}
            <line
              x1={35 + pPlus * 260}
              y1="25"
              x2={35 + pPlus * 260}
              y2="165"
              stroke="var(--coral)"
              strokeDasharray="3 3"
              strokeWidth="1.3"
            />
            <circle cx={35 + pPlus * 260} cy={165 - H * 130} r={5.5} fill="var(--accent)" stroke="#fff" strokeWidth={1.5} />
            <circle cx={35 + pPlus * 260} cy={165 - G * 130} r={5.5} fill="var(--teal)" stroke="#fff" strokeWidth={1.5} />

            {/* Legend */}
            <text x="215" y="34" fontSize="11" fontWeight="700" fill="var(--accent)">— Entropy H(p)</text>
            <text x="215" y="49" fontSize="11" fontWeight="700" fill="var(--teal)">-- Gini(p)</text>
          </svg>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="grid-2" style={{ gap: 10 }}>
              <div className="card-subtle">
                <label style={{ fontSize: 12.5, fontWeight: 600 }}>Positive (+): {posCount}</label>
                <input
                  type="range"
                  min={0}
                  max={12}
                  value={posCount}
                  onChange={(e) => setPosCount(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>
              <div className="card-subtle">
                <label style={{ fontSize: 12.5, fontWeight: 600 }}>Negative (−): {negCount}</label>
                <input
                  type="range"
                  min={0}
                  max={12}
                  value={negCount}
                  onChange={(e) => setNegCount(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div className="grid-2" style={{ gap: 10 }}>
              <div className="card-subtle">
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Entropy H(S)</div>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>
                  {H.toFixed(4)} bits
                </div>
              </div>
              <div className="card-subtle">
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Gini Index</div>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: 'var(--teal)' }}>
                  {G.toFixed(4)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Root Split Calculator */}
      <div className="lab-panel" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="badge badge-teal" style={{ marginBottom: 6 }}>
              Interactive Information Gain Calculator
            </span>
            <h3 style={{ fontSize: 18.5, fontWeight: 700 }}>{activeDS.name}</h3>
          </div>
          <div className="tab-group">
            <button
              className={`tab-btn ${datasetKey === 'playtennis' ? 'active' : ''}`}
              onClick={() => {
                setDatasetKey('playtennis');
                setSelectedAttrIdx(0);
              }}
            >
              PlayTennis (14)
            </button>
            <button
              className={`tab-btn ${datasetKey === 'netflix' ? 'active' : ''}`}
              onClick={() => {
                setDatasetKey('netflix');
                setSelectedAttrIdx(0);
              }}
            >
              Netflix Churn (8)
            </button>
          </div>
        </div>

        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 12 }}>
          Root Node: <MathTex math={`S = [${activeDS.rootPos}+,\\; ${activeDS.rootNeg}-]`} /> →{' '}
          <MathTex math={`H(S) = ${rootH.toFixed(4)}`} />. Click an attribute to inspect its split:
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          {attrStats.map((attr, idx) => {
            const isBest = attr.name === bestAttrName;
            return (
              <button
                key={attr.name}
                className={`btn ${selectedAttrIdx === idx ? 'btn-primary' : ''}`}
                onClick={() => setSelectedAttrIdx(idx)}
              >
                {attr.name}: IG = {attr.ig.toFixed(4)} {isBest ? '★ BEST ROOT' : ''}
              </button>
            );
          })}
        </div>

        <div className="table-wrap" style={{ marginBottom: 12 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Branch ({chosenAttr.name} = v)</th>
                <th>Counts [+, −]</th>
                <th>Weight |Sᵥ|/|S|</th>
                <th>Branch Entropy H(Sᵥ)</th>
                <th>Weighted Term</th>
              </tr>
            </thead>
            <tbody>
              {chosenAttr.branches.map((b) => {
                const bn = b.pos + b.neg;
                const bh = calcEntropy(b.pos, b.neg);
                return (
                  <tr key={b.label}>
                    <td><strong>{b.label}</strong></td>
                    <td className="mono">[{b.pos}+, {b.neg}−]</td>
                    <td className="mono">{bn}/{totalN}</td>
                    <td className="mono">{bh.toFixed(4)}</td>
                    <td className="mono">{((bn / totalN) * bh).toFixed(4)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="card-subtle mono" style={{ fontSize: 13.5 }}>
          IG(S, {chosenAttr.name}) = {rootH.toFixed(4)} − {chosenAttr.weightedChildH.toFixed(4)} ={' '}
          <strong style={{ color: chosenAttr.name === bestAttrName ? 'var(--teal)' : 'var(--text)' }}>
            {chosenAttr.ig.toFixed(4)}
          </strong>{' '}
          {chosenAttr.name === bestAttrName && '← Maximum Information Gain! Selected as Root.'}
        </div>
      </div>

      {/* Visual Tree Diagrams */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <h2 style={{ fontSize: 19, fontWeight: 700 }}>3.2 Complete Solved Decision Trees (Exam Diagrams)</h2>
          <div className="tab-group">
            <button className={`tab-btn ${treeView === 'netflix' ? 'active' : ''}`} onClick={() => setTreeView('netflix')}>
              Netflix Churn (Dec 2025)
            </button>
            <button className={`tab-btn ${treeView === 'adhmed' ? 'active' : ''}`} onClick={() => setTreeView('adhmed')}>
              AdhMed (Dec 2024)
            </button>
            <button className={`tab-btn ${treeView === 'playtennis' ? 'active' : ''}`} onClick={() => setTreeView('playtennis')}>
              PlayTennis
            </button>
          </div>
        </div>

        {treeView === 'netflix' && (
          <svg viewBox="0 0 600 220" style={{ width: '100%', background: 'var(--bg)', borderRadius: 10, border: '1px solid var(--border)' }}>
            {/* Edges */}
            <line x1="300" y1="42" x2="115" y2="105" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="300" y1="42" x2="300" y2="105" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="300" y1="42" x2="485" y2="105" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="300" y1="135" x2="225" y2="182" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="300" y1="135" x2="375" y2="182" stroke="var(--border-strong)" strokeWidth="2" />
            {/* Edge labels */}
            <text x="188" y="68" fontSize="11" fontWeight="700" fill="var(--coral)">Low (C9 path)</text>
            <text x="308" y="80" fontSize="11" fontWeight="600" fill="var(--text-muted)">Medium</text>
            <text x="410" y="68" fontSize="11" fontWeight="600" fill="var(--text-muted)">High</text>
            <text x="240" y="160" fontSize="11" fontWeight="600" fill="var(--text-muted)">High</text>
            <text x="355" y="160" fontSize="11" fontWeight="600" fill="var(--text-muted)">Low</text>
            {/* Nodes */}
            <rect x="235" y="14" width="130" height="32" rx="8" fill="var(--accent)" />
            <text x="300" y="34" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">Usage Level</text>

            <rect x="60" y="105" width="110" height="30" rx="15" fill="var(--crimson)" />
            <text x="115" y="124" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">No (C4,C6,C7)</text>

            <rect x="240" y="105" width="120" height="30" rx="8" fill="var(--accent)" />
            <text x="300" y="124" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Support Calls</text>

            <rect x="430" y="105" width="110" height="30" rx="15" fill="var(--teal)" />
            <text x="485" y="124" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Yes (C1,C3)</text>

            <rect x="175" y="176" width="100" height="28" rx="14" fill="var(--crimson)" />
            <text x="225" y="194" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">No (C2)</text>

            <rect x="325" y="176" width="100" height="28" rx="14" fill="var(--teal)" />
            <text x="375" y="194" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Yes (C5,C8)</text>
          </svg>
        )}

        {treeView === 'adhmed' && (
          <svg viewBox="0 0 600 220" style={{ width: '100%', background: 'var(--bg)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <line x1="300" y1="44" x2="170" y2="105" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="300" y1="44" x2="430" y2="105" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="170" y1="135" x2="95" y2="182" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="170" y1="135" x2="245" y2="182" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="430" y1="135" x2="355" y2="182" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="430" y1="135" x2="505" y2="182" stroke="var(--border-strong)" strokeWidth="2" />

            <text x="215" y="72" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">Yes (1)</text>
            <text x="380" y="72" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">No (0)</text>
            <text x="115" y="162" fontSize="11" fill="var(--text-muted)">Yes</text>
            <text x="220" y="162" fontSize="11" fill="var(--text-muted)">No</text>
            <text x="375" y="162" fontSize="11" fill="var(--text-muted)">Yes</text>
            <text x="480" y="162" fontSize="11" fill="var(--text-muted)">No</text>

            <rect x="235" y="14" width="130" height="32" rx="8" fill="var(--accent)" />
            <text x="300" y="34" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">CareSup (Root)</text>

            <rect x="115" y="105" width="110" height="30" rx="8" fill="var(--accent)" />
            <text x="170" y="124" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">DailyDose</text>

            <rect x="375" y="105" width="110" height="30" rx="8" fill="var(--accent)" />
            <text x="430" y="124" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">DailyDose</text>

            <rect x="45" y="176" width="100" height="28" rx="14" fill="var(--crimson)" />
            <text x="95" y="194" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">No (Uday, Vinay)</text>

            <rect x="195" y="176" width="100" height="28" rx="14" fill="var(--teal)" />
            <text x="245" y="194" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">Yes</text>

            <rect x="305" y="176" width="100" height="28" rx="14" fill="var(--teal)" />
            <text x="355" y="194" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">Yes (Wasim)</text>

            <rect x="455" y="176" width="100" height="28" rx="14" fill="var(--crimson)" />
            <text x="505" y="194" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">No</text>
          </svg>
        )}

        {treeView === 'playtennis' && (
          <svg viewBox="0 0 600 220" style={{ width: '100%', background: 'var(--bg)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <line x1="300" y1="42" x2="120" y2="105" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="300" y1="42" x2="300" y2="105" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="300" y1="42" x2="480" y2="105" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="120" y1="135" x2="65" y2="182" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="120" y1="135" x2="175" y2="182" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="480" y1="135" x2="425" y2="182" stroke="var(--border-strong)" strokeWidth="2" />
            <line x1="480" y1="135" x2="535" y2="182" stroke="var(--border-strong)" strokeWidth="2" />

            <text x="195" y="70" fontSize="11" fontWeight="600" fill="var(--text-muted)">Sunny</text>
            <text x="308" y="80" fontSize="11" fontWeight="600" fill="var(--text-muted)">Overcast</text>
            <text x="410" y="70" fontSize="11" fontWeight="600" fill="var(--text-muted)">Rain</text>
            <text x="72" y="162" fontSize="10.5" fill="var(--text-muted)">High</text>
            <text x="152" y="162" fontSize="10.5" fill="var(--text-muted)">Normal</text>
            <text x="430" y="162" fontSize="10.5" fill="var(--text-muted)">Strong</text>
            <text x="515" y="162" fontSize="10.5" fill="var(--text-muted)">Weak</text>

            <rect x="240" y="14" width="120" height="32" rx="8" fill="var(--accent)" />
            <text x="300" y="34" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">Outlook (IG=0.246)</text>

            <rect x="70" y="105" width="100" height="30" rx="8" fill="var(--accent)" />
            <text x="120" y="124" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Humidity</text>

            <rect x="245" y="105" width="110" height="30" rx="15" fill="var(--teal)" />
            <text x="300" y="124" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Yes (4+, 0−)</text>

            <rect x="435" y="105" width="90" height="30" rx="8" fill="var(--accent)" />
            <text x="480" y="124" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Wind</text>

            <rect x="30" y="176" width="70" height="28" rx="14" fill="var(--crimson)" />
            <text x="65" y="194" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">No</text>
            <rect x="140" y="176" width="70" height="28" rx="14" fill="var(--teal)" />
            <text x="175" y="194" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Yes</text>

            <rect x="390" y="176" width="70" height="28" rx="14" fill="var(--crimson)" />
            <text x="425" y="194" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">No</text>
            <rect x="500" y="176" width="70" height="28" rx="14" fill="var(--teal)" />
            <text x="535" y="194" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Yes</text>
          </svg>
        )}
      </div>

      <PracticeQABlock questions={M3_QUESTIONS} />
    </div>
  );
};
