import React, { useCallback, useMemo, useState } from 'react';
import { Play, RotateCcw, StepForward } from 'lucide-react';
import { MathTex } from '../components/Math';
import { Callout, PracticeQABlock, SectionHeader, type PracticeQuestionItem } from '../components/ModuleHelpers';

interface Props {
  isMastered: boolean;
  onToggleMastered: () => void;
}

interface Pt2D {
  x: number;
  y: number;
  label: 1 | -1;
}

const OUTLIER_ISLAND_PTS: Pt2D[] = [
  { x: 1.4, y: 5.5, label: 1 },
  { x: 2.2, y: 6.4, label: 1 },
  { x: 2.8, y: 4.9, label: 1 },
  { x: 1.8, y: 3.7, label: 1 },
  { x: 3.4, y: 6.1, label: 1 },
  { x: 3.2, y: 3.6, label: 1 },
  // Outlier '-' inside '+' region!
  { x: 2.4, y: 5.1, label: -1 },
  // '-' cluster on right
  { x: 5.4, y: 5.6, label: -1 },
  { x: 6.1, y: 4.5, label: -1 },
  { x: 5.1, y: 3.2, label: -1 },
  { x: 6.5, y: 2.9, label: -1 },
  { x: 5.7, y: 1.9, label: -1 },
  { x: 4.6, y: 2.1, label: -1 },
];

const QUIZ_Q5_PTS: Pt2D[] = [
  { x: 1, y: 1, label: -1 },
  { x: 1, y: 7, label: 1 },
  { x: 3, y: 3, label: 1 },
  { x: 5, y: 4, label: -1 },
  { x: 2, y: 5, label: -1 },
];

const KMEANS_POINTS = [
  { x: 1.3, y: 5.8 },
  { x: 1.8, y: 6.6 },
  { x: 2.3, y: 5.4 },
  { x: 1.5, y: 4.9 },
  { x: 2.6, y: 6.3 },
  { x: 5.6, y: 6.2 },
  { x: 6.3, y: 5.5 },
  { x: 6.8, y: 6.4 },
  { x: 5.9, y: 4.9 },
  { x: 6.9, y: 5.1 },
  { x: 4.1, y: 1.8 },
  { x: 4.8, y: 2.4 },
  { x: 3.6, y: 2.3 },
  { x: 4.5, y: 1.3 },
  { x: 5.2, y: 1.7 },
];

const CLUSTER_COLORS = ['#1d4ed8', '#0f766e', '#c2410c', '#7c3aed'];

const M2_QUESTIONS: PracticeQuestionItem[] = [
  {
    id: 'm2-q1',
    source: 'End-Sem Dec 2025 Q1c',
    question:
      'Given two decision boundary plots—Boundary 1 has a jagged line with an isolated pocket around a single `-` point inside the `+` region; Boundary 2 is a smooth curve—which is 1-NN and which is 3-NN?',
    answerSteps: [
      '**Boundary 1 is 1-NN:** Every individual training point forms its own Voronoi cell; even a single noisy `-` outlier inside the `+` cluster creates an isolated `-` island around itself (high variance / overfitting).',
      '**Boundary 2 is 3-NN:** Requiring at least 2 out of 3 nearest neighbours to agree overrides the isolated `-` point (whose 2nd and 3rd neighbours are `+`), erasing the island and smoothing the boundary.',
    ],
  },
  {
    id: 'm2-q2',
    source: 'End-Sem Dec 2025 T/F',
    question: 'True or False (with justification): Increasing $k$ makes a k-NN model less sensitive to outliers.',
    answerSteps: [
      '**True.** As $k$ grows, predictions incorporate a larger neighbourhood of training samples, so an isolated noisy point cannot dictate the majority vote by itself (though overly large $k$ can eventually cause underfitting).',
    ],
  },
  {
    id: 'm2-q3',
    source: 'Quiz Set A Q6',
    question:
      'True or False with reasons: (a) Results of Euclidean k-NN change if every attribute is multiplied by $0.5$. (b) As $k$ increases from $1$ to $n$, training accuracy always increases.',
    answerSteps: [
      '**(a) False:** Multiplying all attributes uniformly by $0.5$ scales every Euclidean distance by $0.5$. The relative distance ordering of all neighbours—and therefore the k-NN majority vote—remains completely unchanged.',
      '**(b) False:** At $k=1$, every training example is its own nearest neighbour ($d=0$), giving $100\\%$ training accuracy. Increasing $k$ forces points to vote with nearby neighbours (potentially from opposite classes), so training accuracy can only stay constant or decrease.',
    ],
  },
  {
    id: 'm2-q4',
    source: 'End-Sem Dec 2024 Q4',
    question:
      '1D dataset: $(0.5,-), (3.0,-), (4.5,+), (4.6,+), (4.9,+), (5.2,-), (5.3,-), (5.5,+), (7.0,-), (9.5,-)$. Classify $x = 5.0$ for $k = 1, 3, 5, 9$ using (i) majority voting and (ii) distance-weighted voting ($w = 1/d$).',
    answerSteps: [
      'Sorted distances from $5.0$: $4.9(0.1,+)$, $5.2(0.2,-)$, $5.3(0.3,-)$, $4.6(0.4,+)$, $4.5(0.5,+)$, $5.5(0.5,+)$, $3.0(2.0,-)$, $7.0(2.0,-)$, $0.5(4.5,-)$, $9.5(4.5,-)$.',
      '**(i) Majority Voting:** $k=1 \\to \\mathbf{+}$; $k=3 \\to \\mathbf{-}$ ($1+,2-$); $k=5 \\to \\mathbf{+}$ ($3+,2-$); $k=9 \\to \\mathbf{-}$ ($4+,5-$).',
      '**(ii) Distance-Weighted ($w=1/d$):** $k=1: w(+)=10 \\implies \\mathbf{+}$; $k=3: w(+)=10 > w(-)=5+3.33=8.33 \\implies \\mathbf{+}$; $k=5: w(+)=10+2.5+2=14.5 > 8.33 \\implies \\mathbf{+}$; $k=9: w(+)=16.5 > w(-)=8.33+0.5+0.5+0.22=9.56 \\implies \\mathbf{+}$.',
    ],
    examTip: 'Always compute 1/0.2 + 1/0.3 = 5 + 3.33 = 8.33 cleanly in intermediate steps.',
  },
  {
    id: 'm2-q5',
    source: 'Quiz Set A Q5',
    question:
      'Training points: $((1,1),-1), ((1,7),+1), ((3,3),+1), ((5,4),-1), ((2,5),-1)$. Classify $(3,6)$ with $k=3$, Manhattan distance.',
    answerSteps: [
      'Manhattan distances $|x-3|+|y-6|$: $(2,5)\\to 1+1=2\\,(-1)$; $(1,7)\\to 2+1=3\\,(+1)$; $(3,3)\\to 0+3=3\\,(+1)$; $(5,4)\\to 2+2=4\\,(-1)$; $(1,1)\\to 2+5=7\\,(-1)$.',
      'Top 3 closest neighbours: $(2,5)[-1]$, $(1,7)[+1]$, $(3,3)[+1]$. Majority ($2$ vs $1$) $\\implies \\mathbf{+1}$.',
    ],
  },
];

export const Module2KnnKmeans: React.FC<Props> = ({ isMastered, onToggleMastered }) => {
  // k-NN state
  const [pts, setPts] = useState<Pt2D[]>(OUTLIER_ISLAND_PTS);
  const [query, setQuery] = useState<{ x: number; y: number }>({ x: 2.5, y: 4.7 });
  const [kVal, setKVal] = useState<number>(1);
  const [metric, setMetric] = useState<'euclidean' | 'manhattan'>('euclidean');
  const [weighted, setWeighted] = useState<boolean>(false);
  const [scaleHalf, setScaleHalf] = useState<boolean>(false);
  const [clickTool, setClickTool] = useState<'query' | 'plus' | 'minus'>('query');

  // K-Means state
  const [kmK, setKmK] = useState<number>(3);
  const [centroids, setCentroids] = useState<Array<{ x: number; y: number }>>([
    { x: 2.0, y: 2.0 },
    { x: 4.5, y: 6.2 },
    { x: 6.5, y: 2.5 },
  ]);
  const [assignments, setAssignments] = useState<number[] | null>(null);
  const [kmStepPhase, setKmStepPhase] = useState<'init' | 'assigned' | 'updated'>('init');
  const [kmIter, setKmIter] = useState<number>(0);

  const scaleFactor = scaleHalf ? 0.5 : 1;

  const classifyPoint = useCallback(
    (qx: number, qy: number, excludeIdx = -1) => {
      const list = pts
        .map((p, idx) => {
          const dx = Math.abs(qx - p.x) * scaleFactor;
          const dy = Math.abs(qy - p.y) * scaleFactor;
          const d = metric === 'euclidean' ? Math.hypot(dx, dy) : dx + dy;
          return { idx, label: p.label, d, p };
        })
        .filter((item) => item.idx !== excludeIdx)
        .sort((a, b) => a.d - b.d);

      const kEff = Math.min(kVal, list.length);
      const topK = list.slice(0, kEff);
      let posScore = 0;
      let negScore = 0;
      topK.forEach((n) => {
        const w = weighted ? (n.d < 1e-6 ? 1e6 : 1 / n.d) : 1;
        if (n.label === 1) posScore += w;
        else negScore += w;
      });
      return {
        pred: (posScore >= negScore ? 1 : -1) as 1 | -1,
        posScore,
        negScore,
        topK,
      };
    },
    [pts, scaleFactor, metric, kVal, weighted]
  );

  // Grid cells for decision region visualization (32x32 over 0..8)
  const decisionCells = useMemo(() => {
    const cells: Array<{ gx: number; gy: number; label: 1 | -1 }> = [];
    const N = 32;
    const step = 8 / N;
    for (let ix = 0; ix < N; ix++) {
      for (let iy = 0; iy < N; iy++) {
        const cx = (ix + 0.5) * step;
        const cy = (iy + 0.5) * step;
        cells.push({ gx: ix, gy: iy, label: classifyPoint(cx, cy).pred });
      }
    }
    return cells;
  }, [classifyPoint]);

  const queryEval = useMemo(() => classifyPoint(query.x, query.y), [classifyPoint, query.x, query.y]);

  // Training accuracy (including point itself as 0-distance neighbour)
  const trainingAccuracy = useMemo(() => {
    let correct = 0;
    pts.forEach((p) => {
      const res = classifyPoint(p.x, p.y);
      if (res.pred === p.label) correct++;
    });
    return ((correct / pts.length) * 100).toFixed(1);
  }, [pts, classifyPoint]);

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 8;
    const py = (1 - (e.clientY - rect.top) / rect.height) * 8;
    const cx = Math.max(0.2, Math.min(7.8, Number(px.toFixed(2))));
    const cy = Math.max(0.2, Math.min(7.8, Number(py.toFixed(2))));
    if (clickTool === 'query') setQuery({ x: cx, y: cy });
    else if (clickTool === 'plus') setPts((prev) => [...prev, { x: cx, y: cy, label: 1 }]);
    else setPts((prev) => [...prev, { x: cx, y: cy, label: -1 }]);
  };

  // K-Means helpers
  const initRandomCentroids = (kCount = kmK) => {
    const fresh: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < kCount; i++) {
      fresh.push({
        x: Number((1.2 + Math.random() * 5.6).toFixed(2)),
        y: Number((1.2 + Math.random() * 5.4).toFixed(2)),
      });
    }
    setCentroids(fresh);
    setAssignments(null);
    setKmStepPhase('init');
    setKmIter(0);
  };

  const assignPoints = (cents = centroids) => {
    const next = KMEANS_POINTS.map((p) => {
      let best = 0;
      let bestD = Infinity;
      cents.forEach((c, idx) => {
        const d = Math.hypot(p.x - c.x, p.y - c.y);
        if (d < bestD) {
          bestD = d;
          best = idx;
        }
      });
      return best;
    });
    setAssignments(next);
    setKmStepPhase('assigned');
    return next;
  };

  const updateCentroids = (currAssign = assignments) => {
    const asg = currAssign ?? assignPoints();
    const next = centroids.map((old, cIdx) => {
      const members = KMEANS_POINTS.filter((_, i) => asg[i] === cIdx);
      if (members.length === 0) return old;
      const mx = members.reduce((s, p) => s + p.x, 0) / members.length;
      const my = members.reduce((s, p) => s + p.y, 0) / members.length;
      return { x: Number(mx.toFixed(3)), y: Number(my.toFixed(3)) };
    });
    setCentroids(next);
    setKmStepPhase('updated');
    setKmIter((v) => v + 1);
    return next;
  };

  const runKMeansToConvergence = () => {
    let currC = centroids;
    let currA = assignPoints(currC);
    for (let iter = 0; iter < 15; iter++) {
      const nextC = currC.map((old, cIdx) => {
        const members = KMEANS_POINTS.filter((_, i) => currA[i] === cIdx);
        if (members.length === 0) return old;
        return {
          x: members.reduce((s, p) => s + p.x, 0) / members.length,
          y: members.reduce((s, p) => s + p.y, 0) / members.length,
        };
      });
      const nextA = KMEANS_POINTS.map((p) => {
        let best = 0;
        let bestD = Infinity;
        nextC.forEach((c, idx) => {
          const d = Math.hypot(p.x - c.x, p.y - c.y);
          if (d < bestD) {
            bestD = d;
            best = idx;
          }
        });
        return best;
      });
      const unchanged = nextA.every((a, i) => a === currA[i]);
      currC = nextC;
      currA = nextA;
      if (unchanged) {
        setCentroids(currC);
        setAssignments(currA);
        setKmStepPhase('assigned');
        setKmIter((v) => v + iter + 1);
        return;
      }
    }
    setCentroids(currC);
    setAssignments(currA);
    setKmStepPhase('assigned');
  };

  const inertia = useMemo(() => {
    if (!assignments) return null;
    return KMEANS_POINTS.reduce((sum, p, i) => {
      const c = centroids[assignments[i]];
      if (!c) return sum;
      return sum + Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2);
    }, 0);
  }, [assignments, centroids]);

  return (
    <div>
      <SectionHeader
        badge="Module 2 • Post-Midsem Core"
        badgeTone="coral"
        title="K-Nearest Neighbours (k-NN) & K-Means Clustering"
        subtitle="Supervised instance-based classification & voting vs. unsupervised centroid partitioning."
        isMastered={isMastered}
        onToggleMastered={onToggleMastered}
      />

      {/* 2.1 k-NN Theory */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          2.1 K-Nearest Neighbours (k-NN)
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 12 }}>
          k-NN is a <strong>supervised, instance-based (lazy)</strong> algorithm that works for both{' '}
          <strong>classification</strong> and <strong>continuous regression</strong>. Given a query point,
          it computes distances to every training point, selects the <MathTex math="k" /> closest, and predicts via:
        </p>
        <div className="grid-2" style={{ marginBottom: 14 }}>
          <div className="card-subtle">
            <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>Majority Voting</div>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              Each of the <MathTex math="k" /> neighbours gets exactly <strong>1 vote</strong>. Ties can be broken by distance or choosing odd <MathTex math="k" />.
            </p>
          </div>
          <div className="card-subtle">
            <div style={{ fontWeight: 700, color: 'var(--teal)', marginBottom: 4 }}>
              Distance-Weighted Voting (<MathTex math="w_i = 1/d_i" />)
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              Each neighbour&apos;s vote is weighted by <MathTex math="w_i = \frac{1}{d_i}" />, so closer points carry far greater influence than distant neighbours.
            </p>
          </div>
        </div>

        <div className="grid-3">
          <div className="card-subtle">
            <strong style={{ color: 'var(--crimson)' }}>Small k (e.g. k = 1)</strong>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>
              Creates jagged boundaries with isolated &ldquo;islands&rdquo; around noisy points; highly sensitive to outliers (<strong>overfitting</strong>).
            </p>
          </div>
          <div className="card-subtle">
            <strong style={{ color: 'var(--teal)' }}>Moderate / Larger k</strong>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>
              Smooths the decision boundary and makes the model <strong>less sensitive to outliers</strong>.
            </p>
          </div>
          <div className="card-subtle">
            <strong style={{ color: 'var(--amber)' }}>Too Large k</strong>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>
              Over-smooths and ignores local structure (<strong>underfitting</strong>, tending toward the global majority class).
            </p>
          </div>
        </div>

        <Callout kind="trap" title="Two Classic k-NN Exam True/False Traps">
          <ul style={{ margin: '4px 0 0', paddingLeft: 18 }}>
            <li>
              <strong>&ldquo;As k increases from 1 to n, training accuracy always increases.&rdquo; → FALSE!</strong> At <MathTex math="k=1" />, training accuracy is <strong>100%</strong> (each point is its own nearest neighbour). Increasing <MathTex math="k" /> can only maintain or decrease training accuracy!
            </li>
            <li>
              <strong>&ldquo;Multiplying all attributes by 0.5 changes Euclidean k-NN.&rdquo; → FALSE!</strong> Uniform scaling scales all pairwise distances equally, preserving the exact neighbour ranking.
            </li>
          </ul>
        </Callout>
      </div>

      {/* Interactive k-NN Decision Boundary & Voting Lab */}
      <div className="lab-panel" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="badge badge-teal" style={{ marginBottom: 6 }}>
              Interactive k-NN Decision Boundary Lab
            </span>
            <h3 style={{ fontSize: 19, fontWeight: 700 }}>
              Watch Outlier Islands Disappear &amp; Inspect Training Accuracy
            </h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              className="btn btn-sm"
              onClick={() => {
                setPts(OUTLIER_ISLAND_PTS);
                setQuery({ x: 2.5, y: 4.7 });
                setKVal(1);
                setMetric('euclidean');
                setWeighted(false);
                setScaleHalf(false);
              }}
            >
              Preset: Dec 2025 Outlier Island
            </button>
            <button
              className="btn btn-sm"
              onClick={() => {
                setPts(QUIZ_Q5_PTS);
                setQuery({ x: 3, y: 6 });
                setKVal(3);
                setMetric('manhattan');
                setWeighted(false);
                setScaleHalf(false);
              }}
            >
              Preset: Quiz Set A Q5 (Manhattan)
            </button>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 14 }}>
          <div className="tab-group">
            {[1, 3, 5, 7].map((k) => (
              <button
                key={k}
                className={`tab-btn ${kVal === k ? 'active' : ''}`}
                onClick={() => setKVal(k)}
              >
                k = {k}
              </button>
            ))}
          </div>

          <div className="tab-group">
            <button
              className={`tab-btn ${metric === 'euclidean' ? 'active' : ''}`}
              onClick={() => setMetric('euclidean')}
            >
              Euclidean
            </button>
            <button
              className={`tab-btn ${metric === 'manhattan' ? 'active' : ''}`}
              onClick={() => setMetric('manhattan')}
            >
              Manhattan
            </button>
          </div>

          <button
            className={`btn btn-sm ${weighted ? 'btn-teal' : ''}`}
            onClick={() => setWeighted((v) => !v)}
          >
            Voting: {weighted ? 'Weighted (1/d)' : 'Majority'}
          </button>

          <button
            className={`btn btn-sm ${scaleHalf ? 'btn-primary' : ''}`}
            onClick={() => setScaleHalf((v) => !v)}
          >
            Scale Features ×0.5: {scaleHalf ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: 12.5, fontWeight: 600 }}>Click canvas to:</span>
              {(
                [
                  ['query', 'Move Query (★)'],
                  ['plus', 'Add +1 (Teal)'],
                  ['minus', 'Add -1 (Coral)'],
                ] as const
              ).map(([tool, label]) => (
                <button
                  key={tool}
                  className={`btn btn-sm ${clickTool === tool ? 'btn-primary' : ''}`}
                  onClick={() => setClickTool(tool)}
                >
                  {label}
                </button>
              ))}
            </div>

            <svg
              viewBox="0 0 320 320"
              onClick={handleCanvasClick}
              style={{
                width: '100%',
                maxWidth: 400,
                aspectRatio: '1/1',
                cursor: 'crosshair',
                borderRadius: 10,
                border: '1px solid var(--border-strong)',
                display: 'block',
              }}
            >
              {/* Background Decision Regions */}
              {decisionCells.map((c, idx) => (
                <rect
                  key={idx}
                  x={c.gx * 10}
                  y={310 - c.gy * 10}
                  width={10.2}
                  height={10.2}
                  fill={c.label === 1 ? 'rgba(15, 118, 110, 0.16)' : 'rgba(194, 65, 12, 0.16)'}
                />
              ))}

              {/* Lines to top-k neighbours */}
              {queryEval.topK.map((n) => (
                <line
                  key={`line-${n.idx}`}
                  x1={query.x * 40}
                  y1={320 - query.y * 40}
                  x2={n.p.x * 40}
                  y2={320 - n.p.y * 40}
                  stroke="var(--text)"
                  strokeWidth={1.3}
                  strokeDasharray="4 3"
                  opacity={0.65}
                />
              ))}

              {/* Training points */}
              {pts.map((p, i) => (
                <g key={i}>
                  <circle
                    cx={p.x * 40}
                    cy={320 - p.y * 40}
                    r={7.5}
                    fill={p.label === 1 ? '#0f766e' : '#c2410c'}
                    stroke="#fff"
                    strokeWidth={1.8}
                  />
                  <text
                    x={p.x * 40}
                    y={320 - p.y * 40 + 4}
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {p.label === 1 ? '+' : '−'}
                  </text>
                </g>
              ))}

              {/* Query point */}
              <g>
                <circle
                  cx={query.x * 40}
                  cy={320 - query.y * 40}
                  r={10}
                  fill={queryEval.pred === 1 ? '#0f766e' : '#c2410c'}
                  stroke="#facc15"
                  strokeWidth={3}
                />
                <text
                  x={query.x * 40}
                  y={320 - query.y * 40 + 3.5}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="11"
                  fontWeight="700"
                >
                  ★
                </text>
              </g>
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="grid-2" style={{ gap: 10 }}>
              <div className="card-subtle">
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Query Prediction</div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: queryEval.pred === 1 ? 'var(--teal)' : 'var(--coral)',
                  }}
                >
                  {queryEval.pred === 1 ? '+1 (Teal)' : '-1 (Coral)'}
                </div>
                <div className="mono" style={{ fontSize: 11.5, color: 'var(--text-soft)' }}>
                  Query ({(query.x * scaleFactor).toFixed(2)}, {(query.y * scaleFactor).toFixed(2)})
                </div>
              </div>
              <div className="card-subtle">
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Training Accuracy (k={kVal})</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>
                  {trainingAccuracy}%
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-soft)' }}>
                  {kVal === 1 ? '100% at k=1 always!' : 'Watch accuracy stay ≤ 100% as k grows'}
                </div>
              </div>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Point</th>
                    <th>Class</th>
                    <th>Dist</th>
                    <th>Weight</th>
                  </tr>
                </thead>
                <tbody>
                  {queryEval.topK.map((n, idx) => (
                    <tr key={n.idx}>
                      <td>#{idx + 1}</td>
                      <td className="mono">
                        ({(n.p.x * scaleFactor).toFixed(2)}, {(n.p.y * scaleFactor).toFixed(2)})
                      </td>
                      <td>
                        <span className={`badge ${n.label === 1 ? 'badge-teal' : 'badge-coral'}`}>
                          {n.label === 1 ? '+1' : '-1'}
                        </span>
                      </td>
                      <td className="mono">{n.d.toFixed(3)}</td>
                      <td className="mono">{weighted ? (n.d < 1e-6 ? '∞' : (1 / n.d).toFixed(2)) : '1.00'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card-subtle mono" style={{ fontSize: 12.5 }}>
              Vote Totals → +1: <strong>{queryEval.posScore.toFixed(2)}</strong> | −1:{' '}
              <strong>{queryEval.negScore.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 2.2 K-Means Clustering */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
          2.2 K-Means Clustering (Unsupervised)
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 12 }}>
          K-Means partitions <strong>unlabeled</strong> data into <MathTex math="K" /> cohesive clusters by minimizing the distance from each data point to its assigned cluster center using a 5-step iterative loop:
        </p>
        <ol style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14.5 }}>
          <li><strong>Choose <MathTex math="K" />:</strong> Specify the target number of clusters.</li>
          <li><strong>Initialize:</strong> Place <MathTex math="K" /> cluster centers randomly in feature space.</li>
          <li><strong>Measure:</strong> Compute distances from every data point to every center.</li>
          <li><strong>Assign:</strong> Assign each point to its closest cluster center.</li>
          <li><strong>Update &amp; Repeat:</strong> Recompute each center as the mean of its assigned points; repeat Steps 3–4 until assignments stop changing.</li>
        </ol>
      </div>

      {/* Interactive K-Means Stepper */}
      <div className="lab-panel" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="badge badge-accent" style={{ marginBottom: 6 }}>
              Interactive K-Means Stepper
            </span>
            <h3 style={{ fontSize: 19, fontWeight: 700 }}>
              Execute the 5-Step Algorithm Live (Iteration {kmIter})
            </h3>
          </div>
          <div className="tab-group">
            {[2, 3, 4].map((k) => (
              <button
                key={k}
                className={`tab-btn ${kmK === k ? 'active' : ''}`}
                onClick={() => {
                  setKmK(k);
                  initRandomCentroids(k);
                }}
              >
                K = {k}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          <button className="btn btn-sm" onClick={() => initRandomCentroids(kmK)}>
            <RotateCcw size={14} /> Step 2: Random Init Centers
          </button>
          <button className="btn btn-sm btn-primary" onClick={() => assignPoints()}>
            <StepForward size={14} /> Step 3–4: Measure &amp; Assign Points
          </button>
          <button
            className="btn btn-sm btn-teal"
            disabled={!assignments}
            onClick={() => updateCentroids()}
          >
            <StepForward size={14} /> Step 5: Move Centroids to Mean
          </button>
          <button className="btn btn-sm" onClick={runKMeansToConvergence}>
            <Play size={14} /> Auto-Converge
          </button>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <svg
            viewBox="0 0 360 280"
            style={{
              width: '100%',
              background: 'var(--bg)',
              border: '1px solid var(--border-strong)',
              borderRadius: 10,
            }}
          >
            {/* Assignment links */}
            {assignments &&
              KMEANS_POINTS.map((p, idx) => {
                const c = centroids[assignments[idx]];
                if (!c) return null;
                return (
                  <line
                    key={`link-${idx}`}
                    x1={p.x * 42}
                    y1={270 - p.y * 34}
                    x2={c.x * 42}
                    y2={270 - c.y * 34}
                    stroke={CLUSTER_COLORS[assignments[idx] % CLUSTER_COLORS.length]}
                    strokeWidth={1.3}
                    opacity={0.45}
                  />
                );
              })}

            {/* Data points */}
            {KMEANS_POINTS.map((p, idx) => {
              const cIdx = assignments ? assignments[idx] : -1;
              const fill = cIdx >= 0 ? CLUSTER_COLORS[cIdx % CLUSTER_COLORS.length] : 'var(--text-soft)';
              return (
                <circle
                  key={`pt-${idx}`}
                  cx={p.x * 42}
                  cy={270 - p.y * 34}
                  r={6.5}
                  fill={fill}
                  stroke="#fff"
                  strokeWidth={1.6}
                />
              );
            })}

            {/* Centroids */}
            {centroids.map((c, cIdx) => (
              <g key={`cent-${cIdx}`}>
                <rect
                  x={c.x * 42 - 9}
                  y={270 - c.y * 34 - 9}
                  width={18}
                  height={18}
                  rx={4}
                  fill={CLUSTER_COLORS[cIdx % CLUSTER_COLORS.length]}
                  stroke="#fff"
                  strokeWidth={2.5}
                />
                <text
                  x={c.x * 42}
                  y={270 - c.y * 34 + 4}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="11"
                  fontWeight="800"
                >
                  C{cIdx + 1}
                </text>
              </g>
            ))}
          </svg>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="card-subtle">
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Current Algorithm Phase</div>
              <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>
                {kmStepPhase === 'init' && 'Centroids Initialized — Click "Measure & Assign Points"'}
                {kmStepPhase === 'assigned' && 'Points Assigned to Nearest Center — Click "Move Centroids"'}
                {kmStepPhase === 'updated' && 'Centroids Moved to Cluster Means — Repeat Assign Step!'}
              </div>
            </div>
            <div className="card-subtle">
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                Within-Cluster Sum of Squared Distances (Inertia)
              </div>
              <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: 'var(--teal)' }}>
                {inertia !== null ? inertia.toFixed(2) : 'Assign points first'}
              </div>
            </div>
            <div className="card-subtle mono" style={{ fontSize: 12.5 }}>
              {centroids.map((c, i) => (
                <div key={i}>
                  C{i + 1}: ({c.x.toFixed(2)}, {c.y.toFixed(2)})
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <PracticeQABlock questions={M2_QUESTIONS} />
    </div>
  );
};
