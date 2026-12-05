export type SectionId =
  | 'overview'
  | 'm1-distances'
  | 'm2-knn-kmeans'
  | 'm3-decision-trees'
  | 'm4-viz-design'
  | 'm5-data-prep'
  | 'm6-stats-plots'
  | 'numericals'
  | 'tf-drill'
  | 'formula-vault';

export interface NavSectionMeta {
  id: SectionId;
  shortLabel: string;
  title: string;
  group: 'overview' | 'post-midsem' | 'pre-midsem' | 'exam-prep';
  weightNote: string;
  keywords: string[];
}

export const NAV_SECTIONS: NavSectionMeta[] = [
  {
    id: 'overview',
    shortLabel: 'Syllabus & 50/50 Strategy',
    title: 'CSDC0207 End-Sem Command Center',
    group: 'overview',
    weightNote: 'Exam Rules & Roadmap',
    keywords: ['syllabus', 'exam rule', 'pca excluded', 'weightage', '50/50', 'ppdac'],
  },
  {
    id: 'm1-distances',
    shortLabel: 'M1: Distance Measures & Metrics',
    title: 'Distance Measures & Metric Properties',
    group: 'post-midsem',
    weightNote: 'High Weightage',
    keywords: [
      'metric',
      'euclidean',
      'squared euclidean',
      'manhattan',
      'minkowski',
      'chebyshev',
      'cosine',
      'mahalanobis',
      'covariance',
      'hamming',
      'smc',
      'jaccard',
      'triangle inequality',
      'bag of words',
    ],
  },
  {
    id: 'm2-knn-kmeans',
    shortLabel: 'M2: k-NN & K-Means Clustering',
    title: 'K-Nearest Neighbours & K-Means Clustering',
    group: 'post-midsem',
    weightNote: 'High Weightage',
    keywords: [
      'knn',
      'k-nn',
      'majority voting',
      'distance-weighted',
      '1/d',
      'voronoi',
      'outlier',
      'overfitting',
      'underfitting',
      'training accuracy',
      'scaling',
      'k-means',
      'clustering',
      'centroid',
    ],
  },
  {
    id: 'm3-decision-trees',
    shortLabel: 'M3: Decision Trees & Entropy',
    title: 'Decision Trees: Entropy, Gini & Information Gain',
    group: 'post-midsem',
    weightNote: 'High Weightage',
    keywords: [
      'decision tree',
      'entropy',
      'gini',
      'information gain',
      'id3',
      'greedy',
      'np-hard',
      'playtennis',
      'adhmed',
      'netflix',
      'continuous threshold',
      'stopping criteria',
    ],
  },
  {
    id: 'm4-viz-design',
    shortLabel: 'M4: Tufte, Gestalt & History',
    title: 'Visualization Design, Perception & Historical Plots',
    group: 'post-midsem',
    weightNote: 'High Weightage',
    keywords: [
      'tufte',
      'data-ink',
      'chartjunk',
      'small multiples',
      'spaghetti',
      'cleveland',
      'mcgill',
      'weber',
      'stroop',
      'pre-attentive',
      'gestalt',
      'pragnanz',
      'proximity',
      'similarity',
      'continuity',
      'closure',
      'enclosure',
      'figure-ground',
      'connectedness',
      'common fate',
      'nightingale',
      'coxcomb',
      'minard',
      'napoleon',
      'john snow',
      'cholera',
    ],
  },
  {
    id: 'm5-data-prep',
    shortLabel: 'M5: Data Types & Feature Eng.',
    title: 'Data Types, Scales, Encoding & Preprocessing',
    group: 'pre-midsem',
    weightNote: 'Pre-Midsem Foundation',
    keywords: [
      'nominal',
      'ordinal',
      'interval',
      'ratio',
      'one-hot',
      'equilateral',
      'binary encoding',
      'log2',
      'binning',
      'equal-width',
      'equal-frequency',
      'min-max',
      'z-score',
      'decimal scaling',
      'mcar',
      'mar',
      'mnar',
      'outliers',
    ],
  },
  {
    id: 'm6-stats-plots',
    shortLabel: 'M6: Stats, Plots & Correlations',
    title: 'Descriptive Stats, Distributions, Plots & Correlations',
    group: 'pre-midsem',
    weightNote: 'Pre-Midsem Foundation',
    keywords: [
      'skewness',
      'mean',
      'median',
      'mode',
      'boxplot',
      '5-number',
      'iqr',
      '1.5 iqr',
      'linear transformation',
      'histogram',
      'frequency polygon',
      'ogive',
      'truncated axis',
      'area principle',
      'pearson',
      'spearman',
      'kendall',
      'point-biserial',
      'anscombe',
      'causation',
    ],
  },
  {
    id: 'numericals',
    shortLabel: '10 Long-Type Numericals',
    title: '10 Most Important Long-Type Exam Numericals',
    group: 'exam-prep',
    weightNote: 'Full Step Proofs',
    keywords: [
      'netflix',
      'c9',
      'mahalanobis',
      '1d knn',
      'adhmed',
      '5d covariance',
      'cosine',
      'bag of words',
      't3 q12',
      't3 q13',
      'spearman',
      'kendall',
      'y = -5x + 2',
      'api version',
    ],
  },
  {
    id: 'tf-drill',
    shortLabel: 'True/False + Justification Drill',
    title: 'Rapid-Fire True / False + Justification Exam Simulator',
    group: 'exam-prep',
    weightNote: '18 Trick Questions',
    keywords: ['true', 'false', 'justification', 'quiz', 'trap', 'end-sem'],
  },
  {
    id: 'formula-vault',
    shortLabel: 'Formula & Trap Vault',
    title: 'Complete Formula Sheet & Exam Trap Vault',
    group: 'exam-prep',
    weightNote: 'Last-Minute Sheet',
    keywords: ['formula', 'cheat sheet', 'summary', 'trap', 'proof'],
  },
];

export interface LongNumericalStep {
  title: string;
  body: string;
}

export interface LongNumerical {
  id: number;
  title: string;
  source: string;
  marks: string;
  category: 'Post-Midsem' | 'Pre-Midsem' | 'Hybrid';
  problem: string;
  tableData?: {
    headers: string[];
    rows: string[][];
  };
  steps: LongNumericalStep[];
  finalSummary: string;
}

export const LONG_NUMERICALS: LongNumerical[] = [
  {
    id: 1,
    title: 'Netflix Churn: Decision Tree + Euclidean & Mahalanobis Distance-Weighted 3-NN',
    source: 'End-Sem Dec 2025 Q6',
    marks: '12 Marks',
    category: 'Post-Midsem',
    problem:
      'Using the 8 historical subscribers (C1–C8): (a) Build a Decision Tree using Entropy & Information Gain and classify **C9 = (Middle, Low, Low)**. (b) Encode `Age Group` (Young=0, Middle=1, Senior=2), `Usage Level` (Low=0, Medium=1, High=2), `Support Calls` (Low=0, High=1), and `Renew?` (Yes=1, No=0), then classify **C9 = (1, 0, 0)** using 3-NN with Euclidean and Mahalanobis distance-weighted voting ($w_i = 1/d_i$). (c) Compare the methods.',
    tableData: {
      headers: ['ID', 'Age Group', 'Usage Level', 'Support Calls', 'Encoded (A, U, S)', 'Renew?'],
      rows: [
        ['C1', 'Young', 'High', 'Low', '(0, 2, 0)', 'Yes (1)'],
        ['C2', 'Young', 'Medium', 'High', '(0, 1, 1)', 'No (0)'],
        ['C3', 'Middle', 'High', 'Low', '(1, 2, 0)', 'Yes (1)'],
        ['C4', 'Middle', 'Low', 'High', '(1, 0, 1)', 'No (0)'],
        ['C5', 'Senior', 'Medium', 'Low', '(2, 1, 0)', 'Yes (1)'],
        ['C6', 'Senior', 'Low', 'High', '(2, 0, 1)', 'No (0)'],
        ['C7', 'Young', 'Low', 'Low', '(0, 0, 0)', 'No (0)'],
        ['C8', 'Middle', 'Medium', 'Low', '(1, 1, 0)', 'Yes (1)'],
        ['C9 (Test)', 'Middle', 'Low', 'Low', '(1, 0, 0)', '?'],
      ],
    },
    steps: [
      {
        title: 'Part (a) Step 1 — Root Entropy H(S)',
        body: 'In $S$ ($n=8$), there are **4 Yes** and **4 No**: $$H(S) = -\\frac{4}{8}\\log_2\\frac{4}{8} - \\frac{4}{8}\\log_2\\frac{4}{8} = 1.0\\text{ bit}$$',
      },
      {
        title: 'Part (a) Step 2 — Information Gain for Each Attribute',
        body:
          '**Usage Level**: Low $[0+, 3-]$ ($H=0$), Medium $[2+, 1-]$ ($H=0.9183$), High $[2+, 0-]$ ($H=0$). $$IG(S, \\text{Usage}) = 1.0 - \\frac{3}{8}(0) - \\frac{3}{8}(0.9183) - \\frac{2}{8}(0) = \\mathbf{0.6556}$$ **Support Calls**: Low $[4+, 1-]$ ($H=0.7219$), High $[0+, 3-]$ ($H=0$). $$IG(S, \\text{Support}) = 1.0 - \\frac{5}{8}(0.7219) - \\frac{3}{8}(0) = 0.5488$$ **Age Group**: Young $[1+, 2-]$ ($H=0.9183$), Middle $[2+, 1-]$ ($H=0.9183$), Senior $[1+, 1-]$ ($H=1.0$). $$IG(S, \\text{Age}) = 1.0 - \\frac{3}{8}(0.9183) - \\frac{3}{8}(0.9183) - \\frac{2}{8}(1.0) = 0.0613$$ Therefore, **Root = Usage Level** (highest $IG = 0.6556$).',
      },
      {
        title: 'Part (a) Step 3 — Recursive Splits & Prediction for C9',
        body: 'Under `Usage = Low`, all 3 records (C4, C6, C7) are pure **No**. Under `Usage = High`, all 2 records (C1, C3) are pure **Yes**. Under `Usage = Medium`, splitting on `Support Calls` yields pure leaves: `High` $\\to$ **No** (C2) and `Low` $\\to$ **Yes** (C5, C8). Since **C9 = (Middle, Low, Low)** has `Usage Level = Low`, the Decision Tree classifies C9 as **No**.',
      },
      {
        title: 'Part (b) Step 1 — 3-NN with Euclidean Distance-Weighted Voting',
        body:
          'Distances from $C9 = (1, 0, 0)$: $C1(0,2,0) \\to \\sqrt{5} = 2.2361$ (Yes); $C2(0,1,1) \\to \\sqrt{3} = 1.7321$ (No); $C3(1,2,0) \\to 2.0000$ (Yes); **$C4(1,0,1) \\to 1.0000$ (No, $w=1.0$)**; $C5(2,1,0) \\to \\sqrt{2} = 1.4142$ (Yes); $C6(2,0,1) \\to \\sqrt{2} = 1.4142$ (No); **$C7(0,0,0) \\to 1.0000$ (No, $w=1.0$)**; **$C8(1,1,0) \\to 1.0000$ (Yes, $w=1.0$)**. Top 3 neighbours: C4 (No), C7 (No), C8 (Yes). Weight for **No** $= 1.0 + 1.0 = \\mathbf{2.0} >$ **Yes** ($1.0$) $\\implies$ **No**.',
      },
      {
        title: 'Part (b) Step 2 — Sample Covariance Matrix S & Inverse S⁻¹',
        body:
          'Sample means $\\bar{\\mathbf{x}} = (0.875, 0.875, 0.375)$. Dividing cross-products by $n - 1 = 7$: $$S = \\begin{pmatrix} 0.6964 & -0.1607 & 0.0536 \\\\ -0.1607 & 0.6964 & -0.2321 \\\\ 0.0536 & -0.2321 & 0.2679 \\end{pmatrix}, \\quad S^{-1} = \\begin{pmatrix} 1.5167 & 0.35 & 0 \\\\ 0.35 & 2.10 & 1.75 \\\\ 0 & 1.75 & 5.25 \\end{pmatrix}$$',
      },
      {
        title: 'Part (b) Step 3 — Mahalanobis 3-NN Distance-Weighted Voting',
        body:
          'Using $d_M(\\mathbf{x}, \\mathbf{c}_9) = \\sqrt{(\\mathbf{x}-\\mathbf{c}_9)^T S^{-1} (\\mathbf{x}-\\mathbf{c}_9)}$: **$C7(0,0,0): d_M = \\mathbf{1.2315}$ (No, $w = 0.8120$)**; **$C8(1,1,0): d_M = \\mathbf{1.4491}$ (Yes, $w = 0.6901$)**; **$C5(2,1,0): d_M = \\mathbf{2.0777}$ (Yes, $w = 0.4813$)**. (Others: $C4: 2.2913$, $C6: 2.6013$, $C3: 2.8983$, $C1: 2.9183$, $C2: 3.4157$.) Top 3 are C7 (No), C8 (Yes), C5 (Yes). Weight for **Yes** $= 0.6901 + 0.4813 = \\mathbf{1.1714} >$ **No** ($0.8120$) $\\implies$ **Yes**.',
      },
      {
        title: 'Part (c) — Method Comparison',
        body:
          'Decision Tree and Euclidean 3-NN predict **No**, whereas Mahalanobis 3-NN predicts **Yes**. Why? `Support Calls` has much smaller variance ($0.2679$) and negative correlation with `Usage Level` ($-0.2321$), so $S^{-1}_{33} = 5.25$ heavily penalizes C4 (which differs on Support Calls: High vs Low) and brings C5 (Low Support Calls, Yes) into the top 3.',
      },
    ],
    finalSummary: 'Decision Tree: No | Euclidean 3-NN: No | Mahalanobis 3-NN: Yes (due to Support Calls scale & correlation)',
  },
  {
    id: 2,
    title: '1D k-NN: Majority Voting vs. Distance-Weighted Voting (w = 1/d)',
    source: 'End-Sem Dec 2024 Q4',
    marks: '5 Marks',
    category: 'Post-Midsem',
    problem:
      'Given 1D training points $(0.5,-), (3.0,-), (4.5,+), (4.6,+), (4.9,+), (5.2,-), (5.3,-), (5.5,+), (7.0,-), (9.5,-)$, classify query point $x = 5.0$ for $k = 1, 3, 5, 9$ using (i) majority voting and (ii) distance-weighted voting ($w = 1/d$). Explain your inference.',
    steps: [
      {
        title: 'Step 1 — Compute & Sort Distances from x = 5.0',
        body:
          'Sorted by $d = |5.0 - x_i|$: `4.9 (+, d=0.1)`, `5.2 (-, d=0.2)`, `5.3 (-, d=0.3)`, `4.6 (+, d=0.4)`, `4.5 (+, d=0.5)`, `5.5 (+, d=0.5)`, `3.0 (-, d=2.0)`, `7.0 (-, d=2.0)`, `0.5 (-, d=4.5)`, `9.5 (-, d=4.5)`.',
      },
      {
        title: 'Step 2 — (i) Majority Voting (k = 1, 3, 5, 9)',
        body:
          '**$k=1$**: $\\{4.9(+)\\}$ $\\implies \\mathbf{+}$ | **$k=3$**: $\\{4.9(+), 5.2(-), 5.3(-)\\}$ ($1+, 2-$) $\\implies \\mathbf{-}$ | **$k=5$**: First 4 are $\\{4.9(+), 5.2(-), 5.3(-), 4.6(+)\\}$ and 5th is a tie at $d=0.5$ between $4.5(+)$ and $5.5(+)$, both $+$! ($3+, 2-$) $\\implies \\mathbf{+}$ | **$k=9$**: Excludes one of $0.5(-)$ or $9.5(-)$, leaving all 4 $+$ and 5 $-$ ($4+, 5-$) $\\implies \\mathbf{-}$.',
      },
      {
        title: 'Step 3 — (ii) Distance-Weighted Voting (w = 1/d)',
        body:
          'Weights $1/d$: $4.9(+)\\to 10.0$, $5.2(-)\\to 5.0$, $5.3(-)\\to 3.33$, $4.6(+)\\to 2.5$, $4.5(+)\\to 2.0$, $5.5(+)\\to 2.0$, $3.0(-)\\to 0.5$, $7.0(-)\\to 0.5$, $0.5(-)\\to 0.22$.\n- **$k=1$**: $w(+) = 10.0 > 0 \\implies \\mathbf{+}$\n- **$k=3$**: $w(+) = 10.0 > w(-) = 5.0 + 3.33 = \\mathbf{8.33} \\implies \\mathbf{+}$\n- **$k=5$**: $w(+) = 10.0 + 2.5 + 2.0 = \\mathbf{14.5} > w(-) = 8.33 \\implies \\mathbf{+}$\n- **$k=9$**: $w(+) = 14.5 + 2.0 = \\mathbf{16.5} > w(-) = 8.33 + 0.5 + 0.5 + 0.22 = \\mathbf{9.56} \\implies \\mathbf{+}$',
      },
      {
        title: 'Step 4 — Inference',
        body:
          'Unweighted majority voting flips erratically (`+`, `-`, `+`, `-`) as $k$ grows because distant `-` points outnumber nearby `+` points. Distance-weighted voting stays consistently **+** across every $k$ because the closest neighbour $4.9$ ($d=0.1$, $w=10$) dominates faraway points.',
      },
    ],
    finalSummary: 'Majority: (+, -, +, -) | Distance-Weighted: (+, +, +, +)',
  },
  {
    id: 3,
    title: 'Decision Tree Construction: AdhMed Healthcare Dataset',
    source: 'End-Sem Dec 2024 Q5',
    marks: '10 Marks',
    category: 'Post-Midsem',
    problem:
      'Given 8 patients (Anil–Harshad) with features `PriorAdh`, `DailyDose`, `Rem`, `CareSup` and target `AdhMed` (5 Yes, 3 No): (i) Find Entropy and Gini Impurity of `AdhMed`. (ii) Identify the root attribute. (iii) Build the complete tree. (iv) Predict `Uday(Y,Y,Y,Y)`, `Vinay(N,Y,N,Y)`, and `Wasim(Y,Y,N,N)`. (v) Explain how continuous attributes are handled.',
    steps: [
      {
        title: 'Step 1 — Root Entropy & Gini Impurity of AdhMed',
        body:
          'Target counts: $5\\text{ Yes},\\; 3\\text{ No}$ ($n=8$). $$H(\\text{AdhMed}) = -\\frac{5}{8}\\log_2\\frac{5}{8} - \\frac{3}{8}\\log_2\\frac{3}{8} = \\mathbf{0.9544\\text{ bits}}$$ $$\\text{Gini}(\\text{AdhMed}) = 1 - \\left(\\frac{5}{8}\\right)^2 - \\left(\\frac{3}{8}\\right)^2 = 1 - \\frac{34}{64} = \\mathbf{0.4688}$$',
      },
      {
        title: 'Step 2 — Root Selection & Complete Decision Tree',
        body:
          'Evaluating Information Gain across the 4 features selects **CareSup** as the root attribute (highest Information Gain). Splitting further on **DailyDose** produces completely pure leaves:\n- If `CareSup = Yes (1)` $\\to$ test `DailyDose`: `Yes (1)` $\\implies$ **No (0)**; `No (0)` $\\implies$ **Yes (1)**.\n- If `CareSup = No (0)` $\\to$ test `DailyDose`: `Yes (1)` $\\implies$ **Yes (1)**; `No (0)` $\\implies$ **No (0)**.',
      },
      {
        title: 'Step 3 — Predictions for Uday, Vinay & Wasim',
        body:
          '- **Uday** (`PriorAdh=Y, DailyDose=Y, Rem=Y, CareSup=Y`): `CareSup=Y` $\\to$ `DailyDose=Y` $\\implies$ **No**\n- **Vinay** (`PriorAdh=N, DailyDose=Y, Rem=N, CareSup=Y`): `CareSup=Y` $\\to$ `DailyDose=Y` $\\implies$ **No**\n- **Wasim** (`PriorAdh=Y, DailyDose=Y, Rem=N, CareSup=N`): `CareSup=N` $\\to$ `DailyDose=Y` $\\implies$ **Yes**',
      },
      {
        title: 'Step 4 — Handling Continuous Attributes',
        body:
          'Sort the continuous feature values in ascending order, locate candidate split thresholds (midpoints between adjacent values where class label changes), evaluate binary threshold splits (e.g. $x \\le t$ vs $x > t$), and select the threshold yielding the **maximum Information Gain** (or minimum Gini impurity).',
      },
    ],
    finalSummary: 'H = 0.9544 | Gini = 0.4688 | Root: CareSup | Uday: No, Vinay: No, Wasim: Yes',
  },
  {
    id: 4,
    title: 'Metric Proofs & 5D Central Tendency + Sample Covariance Matrix S',
    source: 'End-Sem Dec 2025 Q5c & Q5d',
    marks: '7 Marks',
    category: 'Post-Midsem',
    problem:
      '(a) Prove whether Mahalanobis, Euclidean, and Squared Euclidean distances are valid metrics. (b) For 6 points in $\\mathbb{R}^5$: $(1,1,1,0,0), (-3,-3,-3,0,0), (2,2,2,0,0), (0,0,0,-1,-1), (0,0,0,2,2), (0,0,0,-1,-1)$, find the sample central tendency (mean & median vectors) and dispersion (sample covariance matrix $S$).',
    steps: [
      {
        title: 'Part (a) — Metric Axiom Proofs',
        body:
          '1. **Euclidean ($L_2$) — VALID METRIC**: Non-negativity ($\\sqrt{\\sum (x_i-y_i)^2} \\ge 0$), Identity ($=0 \\iff x_i=y_i\\;\\forall i$), Symmetry ($|x_i-y_i|=|y_i-x_i|$), and Triangle Inequality (holds by Minkowski inequality).\n2. **Squared Euclidean ($d^2$) — NOT A METRIC**: Violates the Triangle Inequality. Counterexample in 1D: $p=0, q=1, z=2 \\implies d^2(0,2) = (2-0)^2 = \\mathbf{4} > d^2(0,1) + d^2(1,2) = 1^2 + 1^2 = \\mathbf{2}$.\n3. **Mahalanobis — VALID METRIC**: Since covariance matrix $S$ (and $S^{-1}$) is symmetric positive definite, $S^{-1} = L^T L$, so $d_M(\\mathbf{x}, \\mathbf{y}) = \\|L(\\mathbf{x}-\\mathbf{y})\\|_2$ — which is Euclidean distance after an invertible linear whitening transform, preserving all 4 metric axioms.',
      },
      {
        title: 'Part (b) — 5D Central Tendency Vectors',
        body:
          '- **Sample Mean Vector** $\\bar{\\mathbf{x}}$: Every column sums to $0$ ($1-3+2+0+0+0=0$ and $0+0+0-1+2-1=0$), so $\\bar{\\mathbf{x}} = \\mathbf{(0, 0, 0, 0, 0)}$.\n- **Component-wise Median Vector** $\\mathbf{m}$: Cols 1–3 sorted: $\\{-3, 0, 0, 0, 1, 2\\} \\implies \\frac{0+0}{2}=0$. Cols 4–5 sorted: $\\{-1, -1, 0, 0, 0, 2\\} \\implies \\frac{0+0}{2}=0$. Thus $\\mathbf{m} = \\mathbf{(0, 0, 0, 0, 0)}$.',
      },
      {
        title: 'Part (b) — 5×5 Sample Covariance Matrix S',
        body:
          'Since $\\bar{\\mathbf{x}} = \\mathbf{0}$ and $n - 1 = 5$: $S = \\frac{1}{5} X^T X$.\n- For columns $1, 2, 3$: $\\frac{1^2 + (-3)^2 + 2^2}{5} = \\frac{14}{5} = \\mathbf{2.8}$ (all pairwise covariances inside $\\{1,2,3\\}$ also equal $2.8$).\n- For columns $4, 5$: $\\frac{(-1)^2 + 2^2 + (-1)^2}{5} = \\frac{6}{5} = \\mathbf{1.2}$ (covariance between cols 4 and 5 is also $1.2$).\n- Cross-block covariances between $\\{1,2,3\\}$ and $\\{4,5\\}$ are all $0$.\n$$S = \\begin{pmatrix} 2.8 & 2.8 & 2.8 & 0 & 0 \\\\ 2.8 & 2.8 & 2.8 & 0 & 0 \\\\ 2.8 & 2.8 & 2.8 & 0 & 0 \\\\ 0 & 0 & 0 & 1.2 & 1.2 \\\\ 0 & 0 & 0 & 1.2 & 1.2 \\end{pmatrix}$$',
      },
    ],
    finalSummary: 'Euclidean & Mahalanobis: Metrics | Squared Euclidean: Fails Triangle Inequality | Mean = Median = (0,0,0,0,0)',
  },
  {
    id: 5,
    title: 'Cosine Distance + Bag-of-Words Euclidean Distance',
    source: 'End-Sem Dec 2025 Q3b & Q3c',
    marks: '6 Marks',
    category: 'Post-Midsem',
    problem:
      '(a) Explain what cosine distance has to do with cosines, compute cosine distances between $\\mathbf{v}_1=(1,0,0)$, $\\mathbf{v}_2=(1,4,5)$, and $\\mathbf{v}_3=(10,0,0)$, then divide each vector by its Euclidean length and explain how relative distances change. (b) Give the bag-of-words representation of "to be or not to be", query "be", and their Euclidean distance.',
    steps: [
      {
        title: 'Part (a) — Geometric Link & Cosine Distances',
        body:
          'From the dot-product identity $\\mathbf{x}\\cdot\\mathbf{y} = \\|\\mathbf{x}\\|\\|\\mathbf{y}\\|\\cos\\theta$, cosine similarity is $\\cos\\theta = \\frac{\\mathbf{x}\\cdot\\mathbf{y}}{\\|\\mathbf{x}\\|\\|\\mathbf{y}\\|}$ and cosine distance is $d_{\\cos} = 1 - \\cos\\theta$.\n- **$\\mathbf{v}_1$ vs $\\mathbf{v}_3$**: $\\cos\\theta = \\frac{10}{1\\cdot 10} = \\mathbf{1} \\implies d_{\\cos} = \\mathbf{0}$ (same direction, $\\theta = 0^\\circ$).\n- **$\\mathbf{v}_1$ vs $\\mathbf{v}_2$**: $\\cos\\theta = \\frac{1}{1\\cdot \\sqrt{1+16+25}} = \\frac{1}{\\sqrt{42}} \\approx \\mathbf{0.1543} \\implies d_{\\cos} = 1 - 0.1543 = \\mathbf{0.8457}$.\n- **$\\mathbf{v}_3$ vs $\\mathbf{v}_2$**: $\\cos\\theta = \\frac{10}{10\\cdot \\sqrt{42}} = \\frac{1}{\\sqrt{42}} \\approx \\mathbf{0.1543} \\implies d_{\\cos} = \\mathbf{0.8457}$.',
      },
      {
        title: 'Part (a) — Effect of Unit Normalization',
        body:
          'Dividing by Euclidean length yields $\\mathbf{v}_1\'=(1,0,0)$, $\\mathbf{v}_2\'=(1/\\sqrt{42}, 4/\\sqrt{42}, 5/\\sqrt{42})$, and $\\mathbf{v}_3\'=(1,0,0)$. Relative cosine distances **do not change at all** because cosine distance depends strictly on the angle $\\theta$ between vectors, never on their magnitudes.',
      },
      {
        title: 'Part (b) — Bag-of-Words & Euclidean Distance',
        body:
          'Ordered vocabulary: `[to, be, or, not]`.\n- Sentence `"to be or not to be"` $\\to \\mathbf{s} = (2, 2, 1, 1)$.\n- Query `"be"` $\\to \\mathbf{q} = (0, 1, 0, 0)$.\n- Euclidean distance: $$d(\\mathbf{s}, \\mathbf{q}) = \\sqrt{(2-0)^2 + (2-1)^2 + (1-0)^2 + (1-0)^2} = \\sqrt{4+1+1+1} = \\mathbf{\\sqrt{7} \\approx 2.65}$$',
      },
    ],
    finalSummary: 'd_cos(v1,v3)=0, d_cos(v1,v2)=0.8457 (invariant to length scaling) | BoW Euclidean = √7 ≈ 2.65',
  },
  {
    id: 6,
    title: 'Multi-Metric User Comparison & Binary Similarity (Hamming, SMC, Jaccard)',
    source: 'Tutorial T3 Q12',
    marks: 'Tutorial Full Question',
    category: 'Post-Midsem',
    problem:
      '(a) For users $U_1=(4, 30, 2)$, $U_2=(5, 20, 1)$, and $U_3=(1, 45, 0)$ representing `(logins/week, mins/session, purchases)`, compute Euclidean distance, Manhattan distance, and Cosine similarity for every pair, and explain why they disagree. (b) For binary vectors $x=10110010$ and $y=10011010$, compute Hamming distance, SMC, and Jaccard.',
    steps: [
      {
        title: 'Part (a) — Pairwise Euclidean, Manhattan & Cosine',
        body:
          '- **$U_1 \\text{–} U_2$**: Euclidean $= \\sqrt{1^2+10^2+1^2} = \\sqrt{102} = \\mathbf{10.10}$; Manhattan $= 1+10+1 = \\mathbf{12}$; Cosine $= \\frac{20+600+2}{\\sqrt{920}\\sqrt{426}} = \\frac{622}{626.03} = \\mathbf{0.9936}$.\n- **$U_1 \\text{–} U_3$**: Euclidean $= \\sqrt{3^2+15^2+2^2} = \\sqrt{238} = \\mathbf{15.43}$; Manhattan $= 3+15+2 = \\mathbf{20}$; Cosine $= \\frac{4+1350+0}{\\sqrt{920}\\sqrt{2026}} = \\frac{1354}{1365.25} = \\mathbf{0.9918}$.\n- **$U_2 \\text{–} U_3$**: Euclidean $= \\sqrt{4^2+25^2+1^2} = \\sqrt{642} = \\mathbf{25.34}$; Manhattan $= 4+25+1 = \\mathbf{30}$; Cosine $= \\frac{5+900+0}{\\sqrt{426}\\sqrt{2026}} = \\frac{905}{929.02} = \\mathbf{0.9741}$.',
      },
      {
        title: 'Part (a) — Why They Disagree & The Fix',
        body:
          'Minutes per session ($20\\text{–}45$) has a much larger numeric range than purchases ($0\\text{–}2$), completely dominating Euclidean and Manhattan distances while Cosine focuses only on vector orientation. **Fix:** Min–Max normalize or Z-score standardize all features before computing distance.',
      },
      {
        title: 'Part (b) — Binary Similarity (x = 10110010, y = 10011010)',
        body:
          'Comparing bit-by-bit across 8 positions: $f_{11} = 3$ (positions 1,4,7), $f_{00} = 3$ (positions 2,6,8), $f_{10} = 1$ (pos 3), $f_{01} = 1$ (pos 5).\n- **Hamming Distance** $= f_{10} + f_{01} = \\mathbf{2}$\n- **Simple Matching Coefficient (SMC)** $= \\frac{f_{11}+f_{00}}{8} = \\frac{3+3}{8} = \\mathbf{0.75}$\n- **Jaccard Coefficient** $= \\frac{f_{11}}{f_{11}+f_{10}+f_{01}} = \\frac{3}{3+1+1} = \\mathbf{0.60}$\n- **Why Jaccard > SMC for sparse data**: In sparse binary vectors (most attributes are 0), SMC artificially inflates similarity via $0\\text{–}0$ matches; Jaccard ignores $0\\text{–}0$ pairs.',
      },
    ],
    finalSummary: 'Scale dominates mins/session | Hamming=2, SMC=0.75, Jaccard=0.60',
  },
  {
    id: 7,
    title: 'Mean Imputation, Min–Max, Z-Score & Effect of Normalization on Distance',
    source: 'Tutorial T3 Q13',
    marks: 'Tutorial Full Question',
    category: 'Hybrid',
    problem:
      'Given 5 records $R_1..R_5$ with `Age = [25, 35, 45, 30, 50]` and `Income = [30, 60, 90, missing, 120]`: (a) Impute missing income using the mean and critique it. (b) Min–Max normalize both features to $[0,1]$. (c) Find Z-scores of $R_2$. (d) Compare Euclidean distances $d(R_1, R_2)$ and $d(R_1, R_3)$ before and after normalization.',
    steps: [
      {
        title: 'Step (a) — Mean Imputation & Critique',
        body:
          'Mean of observed Income: $\\bar{I} = \\frac{30+60+90+120}{4} = \\mathbf{75.0}$, so $R_4 = (30, 75)$.\n**Drawback:** Mean imputation artificially shrinks variance and ignores correlation with Age (at Age 30, Income linearly sits closer to 45 than 75). **Better alternatives:** Linear regression or k-NN imputation.',
      },
      {
        title: 'Step (b) — Min–Max Normalization to [0, 1]',
        body:
          'Formula: $x\' = \\frac{x - \\min}{\\max - \\min}$.\n- **Age** ($\\min=25, \\max=50, \\text{range}=25$): $[\\mathbf{0.0,\\; 0.4,\\; 0.8,\\; 0.2,\\; 1.0}]$.\n- **Income** ($\\min=30, \\max=120, \\text{range}=90$): $[\\mathbf{0.0,\\; 0.3333,\\; 0.6667,\\; 0.5,\\; 1.0}]$.',
      },
      {
        title: 'Step (c) — Z-Scores for R2 (35, 60) Using Sample SD',
        body:
          '- **Age**: $\\bar{x} = 37$, sample SD $s = \\sqrt{\\frac{(-12)^2+(-2)^2+8^2+(-7)^2+13^2}{4}} = 10.3682 \\implies z_{\\text{Age}} = \\frac{35 - 37}{10.3682} = \\mathbf{-0.1929}$.\n- **Income**: $\\bar{x} = 75$, sample SD $s = \\sqrt{\\frac{(-45)^2+(-15)^2+15^2+0^2+45^2}{4}} = 33.5410 \\implies z_{\\text{Inc}} = \\frac{60 - 75}{33.5410} = \\mathbf{-0.4472}$.',
      },
      {
        title: 'Step (d) — Euclidean Distances Before vs. After',
        body:
          '- **Before Normalization**: $d(R_1, R_2) = \\sqrt{10^2 + 30^2} = \\mathbf{31.62}$, $d(R_1, R_3) = \\sqrt{20^2 + 60^2} = \\mathbf{63.25}$ (dominated by Income).\n- **After Min–Max**: $d(R_1, R_2) = \\sqrt{0.4^2 + 0.3333^2} = \\mathbf{0.5207}$, $d(R_1, R_3) = \\sqrt{0.8^2 + 0.6667^2} = \\mathbf{1.0414}$ (both features contribute proportionally).',
      },
    ],
    finalSummary: 'Imputed R4=(30,75) | Z(R2)=(-0.1929, -0.4472) | d(R1,R2): 31.62 → 0.5207',
  },
  {
    id: 8,
    title: "Spearman's Rank Correlation (ρ) & Kendall's Tau (τ)",
    source: 'Lecture Notes UNIT-I Part 1.3.1',
    marks: 'Pre-Midsem Numerical',
    category: 'Pre-Midsem',
    problem:
      'For 10 students\' ranked scores in Statistics and Science given as rank pairs $(R_{\\text{Stat}}, R_{\\text{Sci}})$: $(4,7), (2,2), (10,10), (1,3), (7,4), (8,8), (9,9), (3,6), (6,5), (5,1)$, compute both Spearman\'s $\\rho$ and Kendall\'s $\\tau$.',
    steps: [
      {
        title: "Step 1 — Rank Differences & Spearman's ρ",
        body:
          'Differences $d_i = R_{\\text{Stat}} - R_{\\text{Sci}}$: $-3, 0, 0, -2, +3, 0, 0, -3, +1, +4$.\nSquared differences $d_i^2$: $9, 0, 0, 4, 9, 0, 0, 9, 1, 16 \\implies \\sum d_i^2 = \\mathbf{48}$.\n$$\\rho = 1 - \\frac{6 \\sum d_i^2}{n(n^2 - 1)} = 1 - \\frac{6 \\times 48}{10(100 - 1)} = 1 - \\frac{288}{990} = \\mathbf{0.7091 \\approx 0.71}$$ (Strong positive rank correlation.)',
      },
      {
        title: "Step 2 — Concordant & Discordant Pairs for Kendall's τ",
        body:
          'Sort pairs by $R_{\\text{Sci}}$ from 1 to 10: `5, 2, 1, 7, 6, 3, 4, 8, 9, 10` (values of $R_{\\text{Stat}}$).\nCount pairs $(i < j)$ with $R_{\\text{Stat},i} < R_{\\text{Stat},j}$ (concordant $n_c$) vs $R_{\\text{Stat},i} > R_{\\text{Stat},j}$ (discordant $n_d$): total pairs $= \\binom{10}{2} = 45$; **$n_c = 35$, $n_d = 10$**.\n$$\\tau = \\frac{n_c - n_d}{\\frac{1}{2}n(n-1)} = \\frac{35 - 10}{45} = \\frac{25}{45} = \\mathbf{0.5556 \\approx 0.556}$$ (Moderate positive rank correlation.)',
      },
    ],
    finalSummary: 'Spearman ρ = 0.71 | Kendall τ = 0.556 (nc=35, nd=10)',
  },
  {
    id: 9,
    title: 'Linear Transform Proof (Y = -5X + 2) & Outlier Robustness',
    source: 'End-Sem Dec 2025 Q5a + Tutorial T2 Q9',
    marks: 'Exam Proof + Numerical',
    category: 'Pre-Midsem',
    problem:
      '(a) Prove mathematically (without using an example) that $Y = -5X + 2$ has a perfect negative linear relationship with $X$. (b) For the dataset $\\{42, 45, 47, 44, 46, 43, 45, 44, 46, 210\\}$, compute Mean, Median, Population SD, and IQR with and without the outlier `210`.',
    steps: [
      {
        title: 'Part (a) — Algebraic Proof for ρ(X, Y) = -1',
        body:
          'Given $Y = -5X + 2$ (with $\\text{Var}(X) > 0$):\n1. $\\text{Var}(Y) = \\text{Var}(-5X + 2) = (-5)^2\\text{Var}(X) = 25\\,\\text{Var}(X)$.\n2. $\\text{Cov}(X, Y) = \\text{Cov}(X, -5X + 2) = -5\\,\\text{Cov}(X, X) = -5\\,\\text{Var}(X)$.\n3. Substitute into Pearson correlation: $$\\rho(X, Y) = \\frac{\\text{Cov}(X, Y)}{\\sqrt{\\text{Var}(X)\\cdot\\text{Var}(Y)}} = \\frac{-5\\,\\text{Var}(X)}{\\sqrt{\\text{Var}(X) \\cdot 25\\,\\text{Var}(X)}} = \\frac{-5\\,\\text{Var}(X)}{5\\,\\text{Var}(X)} = \\mathbf{-1}$$',
      },
      {
        title: 'Part (b) — Statistics With vs. Without Outlier 210',
        body:
          'Sorted data: $42, 43, 44, 44, 45, 45, 46, 46, 47, 210$.\n- **With 210 ($n=10$)**: Mean $= \\frac{612}{10} = \\mathbf{61.2}$; Median $= \\frac{45+45}{2} = \\mathbf{45.0}$; Population SD $= \\mathbf{49.62}$; $Q_1 = 44, Q_3 = 46 \\implies \\text{IQR} = \\mathbf{2.0}$.\n- **Without 210 ($n=9$)**: Mean $= \\frac{402}{9} = \\mathbf{44.67}$; Median $= \\mathbf{45.0}$; Population SD $= \\mathbf{1.49}$; $Q_1 = 43.5, Q_3 = 46 \\implies \\text{IQR} = \\mathbf{2.5}$.\n**Conclusion:** `(Median, IQR)` is robust to outliers, whereas `(Mean, SD)` is dramatically distorted ($44.67 \\to 61.2$ and $1.49 \\to 49.62$).',
      },
    ],
    finalSummary: 'ρ(X,-5X+2) = -1 | Outlier pulls Mean 44.67→61.2 & Pop SD 1.49→49.62 while Median stays 45',
  },
  {
    id: 10,
    title: 'Box Plot 5-Number Summary, 1.5×IQR Outlier Rule & Version Comparison',
    source: 'Tutorial T3 Q1',
    marks: 'Tutorial Full Question',
    category: 'Pre-Midsem',
    problem:
      'API Version A response times (ms): `118, 124, 131, 127, 122, 135, 129, 140, 126, 133, 121, 138, 125, 130, 128, 176`. (a) Find the 5-number summary and IQR. (b) Check for outliers using the $1.5 \\times \\text{IQR}$ rule. (c) Compare with Version B (`Min=112, Q1=120, Med=126, Q3=133, Max=150`) and choose a client-facing summary metric.',
    steps: [
      {
        title: 'Step (a) — Sort, 5-Number Summary & IQR',
        body:
          'Sorted ($n=16$): `118, 121, 122, 124, 125, 126, 127, 128 | 129, 130, 131, 133, 135, 138, 140, 176`.\n- **Min** $= \\mathbf{118}$\n- **$Q_1$** (median of lower 8) $= \\frac{124+125}{2} = \\mathbf{124.5}$\n- **Median** $= \\frac{128+129}{2} = \\mathbf{128.5}$\n- **$Q_3$** (median of upper 8) $= \\frac{133+135}{2} = \\mathbf{134.0}$\n- **Max** $= \\mathbf{176}$\n- **IQR** $= 134.0 - 124.5 = \\mathbf{9.5}$',
      },
      {
        title: 'Step (b) — Outlier Fences (1.5 × IQR Rule)',
        body:
          '- Lower fence $= Q_1 - 1.5(\\text{IQR}) = 124.5 - 14.25 = \\mathbf{110.25}$ (no values below $110.25$).\n- Upper fence $= Q_3 + 1.5(\\text{IQR}) = 134.0 + 14.25 = \\mathbf{148.25}$.\n- Since $176 > 148.25$, **176 ms is an outlier**. The upper whisker stops at the largest non-outlier value, **140 ms**.',
      },
      {
        title: 'Step (c) — Comparison & Client Metric Choice',
        body:
          'Version B has a lower center (median $126$ vs $128.5$), slightly wider spread (IQR $13$ vs $9.5$), and no extreme outliers ($\\max = 150$), making Version B more predictable at the tail. For Version A, report the **Median (128.5 ms)** rather than the Mean because the $176\\text{ ms}$ outlier pulls the mean upward.',
      },
    ],
    finalSummary: '5-Num: (118, 124.5, 128.5, 134.0, 176) | IQR=9.5 | Outlier: 176 (Upper whisker=140)',
  },
];

export interface TrueFalseItem {
  id: string;
  source: string;
  topic: string;
  statement: string;
  answer: boolean;
  justification: string;
  trapNote: string;
}

export const TRUE_FALSE_QUESTIONS: TrueFalseItem[] = [
  {
    id: 'tf1',
    source: 'End-Sem Dec 2025',
    topic: 'k-NN',
    statement: 'Increasing $k$ makes a k-NN model less sensitive to outliers.',
    answer: true,
    justification:
      'With larger $k$, predictions average or vote over a broader neighbourhood, so a single noisy or mislabeled outlier cannot dominate its local Voronoi region the way it does at $k=1$.',
    trapNote: 'Remember: too large a $k$ can still underfit by ignoring local patterns.',
  },
  {
    id: 'tf2',
    source: 'End-Sem Dec 2025',
    topic: 'Decision Trees',
    statement:
      'If a feature in a decision tree split is purely binary, the maximum entropy of the training data subset before the split is $1.0$, regardless of the target class probability distribution.',
    answer: false,
    justification:
      'Entropy $H(S) = -\\sum p_c \\log_2 p_c$ depends strictly on the target class distribution in subset $S$ (not the number of values of the splitting feature). Even if a binary feature is used, if the target has $3+$ classes max entropy is $\\log_2 C > 1$, and for a skewed binary target (e.g. $90\\%/10\\%$), $H(S) = 0.469 < 1.0$.',
    trapNote: 'Exam Favourite: Never confuse feature arity with target class entropy!',
  },
  {
    id: 'tf3',
    source: 'Quiz Set A Q6(a)',
    topic: 'k-NN & Scaling',
    statement: 'Results of Euclidean k-NN change if every attribute is multiplied by $0.5$.',
    answer: false,
    justification:
      'Multiplying every feature by a positive constant $c = 0.5$ scales every Euclidean distance uniformly by $0.5$. Because every pairwise distance is scaled by the same factor, the nearest-neighbour ranking and majority vote remain identical.',
    trapNote: 'Uniform scaling preserves order; non-uniform scaling across different features changes rankings!',
  },
  {
    id: 'tf4',
    source: 'Quiz Set A Q6(b)',
    topic: 'k-NN Accuracy',
    statement: 'As $k$ increases from $1$ to $n$, training accuracy always increases.',
    answer: false,
    justification:
      'At $k = 1$, every training point is its own nearest neighbour ($d=0$), yielding $100\\%$ training accuracy (assuming consistent labels). As $k$ increases, neighbours from opposing classes enter the vote, so training accuracy can only stay flat or decrease.',
    trapNote: 'Training error goes UP as $k$ increases; validation/test accuracy may improve up to an optimal $k$.',
  },
  {
    id: 'tf5',
    source: 'End-Sem Dec 2025',
    topic: 'Distance Metrics',
    statement: 'Squared Euclidean distance qualifies as a valid mathematical metric.',
    answer: false,
    justification:
      'Squared Euclidean distance violates the Triangle Inequality. Counterexample in 1D: for $p=0, q=1, z=2$, $d^2(0,2) = 4 > d^2(0,1) + d^2(1,2) = 1 + 1 = 2$.',
    trapNote: 'Non-negativity, Identity, and Symmetry all hold—only Triangle Inequality fails!',
  },
  {
    id: 'tf6',
    source: 'End-Sem Dec 2025',
    topic: 'Distance Metrics',
    statement: 'Mahalanobis distance is a valid mathematical metric.',
    answer: true,
    justification:
      'Because the inverse covariance matrix $S^{-1}$ is positive definite, Mahalanobis distance equals Euclidean distance after linearly transforming coordinates to be uncorrelated with unit variance; invertible linear transforms preserve all four metric axioms.',
    trapNote: 'Special case: when $S = I$, Mahalanobis reduces directly to Euclidean distance.',
  },
  {
    id: 'tf7',
    source: 'Course Notes',
    topic: 'Distance Metrics',
    statement: 'Manhattan distance between two points is always strictly greater than their Euclidean distance.',
    answer: false,
    justification:
      'Manhattan distance is always **greater than or equal to** ($\\ge$) Euclidean distance, NOT strictly greater. Equality holds whenever the two points differ along at most one coordinate axis (e.g. $(1,2)$ and $(4,2)$ both have distance $3$).',
    trapNote: 'Watch the word "strictly"—always check boundary/equality cases!',
  },
  {
    id: 'tf8',
    source: 'End-Sem Dec 2025',
    topic: 'Cosine Distance',
    statement: 'Dividing vectors by their Euclidean length changes the relative cosine distances between them.',
    answer: false,
    justification:
      'Cosine similarity $\\cos\\theta = \\frac{\\mathbf{x}\\cdot\\mathbf{y}}{\\|\\mathbf{x}\\|\\|\\mathbf{y}\\|}$ already normalizes by vector magnitudes, measuring only the angle $\\theta$. Scaling vectors to unit length leaves all angles and cosine distances unchanged.',
    trapNote: 'In contrast, unit normalization CAN dramatically change Euclidean distances!',
  },
  {
    id: 'tf9',
    source: 'Tutorial T3 / Notes',
    topic: 'Binary Similarity',
    statement: 'For sparse binary vectors where most entries are $0$, Simple Matching Coefficient (SMC) is preferred over Jaccard Coefficient.',
    answer: false,
    justification:
      'Jaccard is preferred over SMC for sparse binary data because Jaccard ignores $0\\text{–}0$ matches ($\\frac{f_{11}}{f_{11}+f_{10}+f_{01}}$), whereas SMC counts $0\\text{–}0$ matches and makes unrelated sparse vectors look artificially similar.',
    trapNote: 'Sparse binary (market basket / doc presence) = Jaccard.',
  },
  {
    id: 'tf10',
    source: 'Pre-Midsem / Notes',
    topic: 'Encoding',
    statement: 'One-Hot Encoding is ideal for ordinal categories such as Mild, Moderate, and Severe because it preserves ranking.',
    answer: false,
    justification:
      'One-Hot Encoding places `{Mild, Moderate, Severe}` at the vertices of an equilateral triangle with equal pairwise distance $\\sqrt{2}$, completely destroying the inherent ordering.',
    trapNote: 'Use Ordinal Encoding for ordered categories and One-Hot for nominal categories.',
  },
  {
    id: 'tf11',
    source: 'Pre-Midsem / Notes',
    topic: 'Scales of Measurement',
    statement: '$40^\\circ\\text{C}$ is twice as hot as $20^\\circ\\text{C}$ because Celsius is a Ratio scale.',
    answer: false,
    justification:
      'Celsius ($^\\circ\\text{C}$) is an **Interval** scale with an arbitrary zero ($0^\\circ\\text{C}$ is freezing water, not absence of thermal energy), so ratios are invalid. Only Kelvin (true zero) supports temperature ratios.',
    trapNote: 'Interval = differences only; Ratio = true zero + meaningful ratios.',
  },
  {
    id: 'tf12',
    source: 'Course Notes',
    topic: 'Visualization & Stats',
    statement: 'If two datasets have identical means, variances, Pearson correlation $r$, and regression lines, they must have similar scatter plot shapes.',
    answer: false,
    justification:
      '**Anscombe\'s Quartet** demonstrates four datasets with virtually identical summary statistics ($\\bar{x}=9, \\bar{y}=7.5, r=0.816$, regression $y=3+0.5x$) that exhibit completely different patterns (linear, curved, outlier-driven, vertical).',
    trapNote: 'Always visualize data alongside summary statistics!',
  },
  {
    id: 'tf13',
    source: 'Course Notes',
    topic: 'Decision Trees',
    statement: 'ID3/C4.5 decision trees guarantee finding the globally optimal smallest tree via Information Gain.',
    answer: false,
    justification:
      'Finding the globally optimal decision tree is **NP-hard**, so decision tree learners use a **greedy heuristic**—picking the locally best Information Gain split at each node without backtracking.',
    trapNote: 'Greedy = locally optimal at each step, not globally optimal.',
  },
  {
    id: 'tf14',
    source: 'Course Notes',
    topic: 'Tufte & Perception',
    statement: 'According to Cleveland & McGill\'s perceptual ranking, angle (pie charts) allows more accurate quantitative comparison than length or position along a common scale.',
    answer: false,
    justification:
      'Cleveland & McGill\'s hierarchy ranks **Position along a common scale $>$ Nonaligned scale $>$ Length $>$ Angle/Slope $>$ Area $>$ Color/Volume**. Bar charts outperform pie charts for accurate comparison.',
    trapNote: 'Encode the most critical quantitative variable with position on a common scale.',
  },
  {
    id: 'tf15',
    source: 'Course Notes',
    topic: 'Historical Plots',
    statement: 'Florence Nightingale\'s 1858 Coxcomb diagram accurately encodes mortality magnitudes strictly in direct linear proportion to wedge radius.',
    answer: false,
    justification:
      'In a polar Coxcomb/rose diagram, wedge **area scales with the square of the radius** ($A \\propto r^2$), which visually exaggerates larger values and can mislead area comparisons.',
    trapNote: 'Contribution: proved disease caused far more Crimean deaths than battle wounds; Limitation: $r^2$ area scaling.',
  },
  {
    id: 'tf16',
    source: 'Pre-Midsem / Notes',
    topic: 'Missing Values',
    statement: 'Deleting rows with MNAR (Missing Not at Random) values produces an unbiased estimate of the population mean.',
    answer: false,
    justification:
      'Under **MNAR**, missingness depends on the unobserved value itself (e.g. severe patients drop out or extreme high earners refuse to report income), so listwise deletion systematically biases estimates.',
    trapNote: 'MCAR $\\to$ safe to delete; MAR $\\to$ impute from observed features; MNAR $\\to$ model missingness.',
  },
  {
    id: 'tf17',
    source: 'Course Notes',
    topic: 'Linear Transformations',
    statement: 'Adding a constant $+b$ to every value in a dataset increases the Mean by $b$ and increases the Standard Deviation by $b$.',
    answer: false,
    justification:
      'For $Y = aX + b$, Mean and Median shift to $a\\mu + b$, whereas spread measures (SD, IQR, Range) scale strictly by $|a|$ and are completely unaffected by the shift $+b$.',
    trapNote: 'Variance scales by $a^2$; SD, IQR, Range scale by $|a|$.',
  },
  {
    id: 'tf18',
    source: 'Course Notes',
    topic: 'Distributions & Skewness',
    statement: 'In a strongly right-skewed distribution, the Mean is typically larger than the Median, which is larger than the Mode.',
    answer: true,
    justification:
      'High-value observations in the long right tail pull the sensitive arithmetic Mean upward toward the tail, while the Median resists extreme values and the Mode stays at the main peak: $\\text{Mean} > \\text{Median} > \\text{Mode}$.',
    trapNote: 'Mnemonic: Mean follows the skew tail (Right skew $\\implies$ Mean on the right/largest).',
  },
];

export interface FormulaEntry {
  category: string;
  name: string;
  latex: string;
  whenToUse: string;
  examTrap?: string;
}

export const FORMULA_VAULT: FormulaEntry[] = [
  {
    category: 'Distance & Metrics',
    name: 'Euclidean ($L_2$) & Manhattan ($L_1$)',
    latex: 'd_2(\\mathbf{x},\\mathbf{y}) = \\sqrt{\\sum_{i=1}^n (x_i - y_i)^2}, \\qquad d_1(\\mathbf{x},\\mathbf{y}) = \\sum_{i=1}^n |x_i - y_i|',
    whenToUse: '$L_2$ for straight-line distance; $L_1$ for grid/taxicab paths & robustness to single-axis outliers.',
    examTrap: 'Always $d_1 \\ge d_2$; equality holds iff points differ on at most 1 coordinate axis.',
  },
  {
    category: 'Distance & Metrics',
    name: 'Minkowski ($L_p$) & Chebyshev ($L_\\infty$)',
    latex: 'D_p(\\mathbf{x},\\mathbf{y}) = \\left(\\sum_{i=1}^n |x_i - y_i|^p\\right)^{1/p}, \\qquad D_\\infty(\\mathbf{x},\\mathbf{y}) = \\max_i |x_i - y_i|',
    whenToUse: 'Unifies $L_1$ ($p=1$), $L_2$ ($p=2$), and Chebyshev ($p\\to\\infty$).',
    examTrap: 'Squared Euclidean ($p=2$ without root) is NOT a metric (fails triangle inequality).',
  },
  {
    category: 'Distance & Metrics',
    name: 'Cosine Similarity & Cosine Distance',
    latex: '\\cos\\theta = \\frac{\\mathbf{x}\\cdot\\mathbf{y}}{\\|\\mathbf{x}\\|\\|\\mathbf{y}\\|}, \\qquad d_{\\cos}(\\mathbf{x},\\mathbf{y}) = 1 - \\cos\\theta',
    whenToUse: 'Text/BoW or high-dim vectors where direction/angle matters rather than magnitude.',
    examTrap: 'Dividing vectors by Euclidean length does NOT change relative cosine distances.',
  },
  {
    category: 'Distance & Metrics',
    name: 'Mahalanobis Distance',
    latex: 'd_M(\\mathbf{x},\\mathbf{y}) = \\sqrt{(\\mathbf{x}-\\mathbf{y})^T S^{-1} (\\mathbf{x}-\\mathbf{y})}',
    whenToUse: 'Correlated features with unequal variances ($S$ = sample covariance matrix).',
    examTrap: 'Valid metric! Reduces to Euclidean if $S=I$, Weighted Euclidean if $S$ is diagonal.',
  },
  {
    category: 'Distance & Metrics',
    name: 'Binary Similarity (Hamming, SMC, Jaccard)',
    latex: '\\text{SMC} = \\frac{f_{11}+f_{00}}{f_{11}+f_{00}+f_{10}+f_{01}}, \\qquad J = \\frac{f_{11}}{f_{11}+f_{10}+f_{01}}',
    whenToUse: 'Jaccard for sparse binary data (ignores $0\\text{–}0$); SMC when $0$ and $1$ are equally informative.',
  },
  {
    category: 'k-NN & Decision Trees',
    name: 'Distance-Weighted k-NN Voting',
    latex: 'w_i = \\frac{1}{d(\\mathbf{x}_{\\text{query}}, \\mathbf{x}_i)}, \\qquad \\hat{y} = \\arg\\max_c \\sum_{i \\in N_k, y_i = c} w_i',
    whenToUse: 'Prevents distant neighbours in $k$ from overriding very close neighbours.',
  },
  {
    category: 'k-NN & Decision Trees',
    name: 'Entropy, Gini & Information Gain',
    latex: 'H(S) = -\\sum_{c} p_c \\log_2 p_c, \\quad \\text{Gini}(S) = \\sum_c p_c(1-p_c), \\quad IG(S,A) = H(S) - \\sum_v \\frac{|S_v|}{|S|}H(S_v)',
    whenToUse: 'Pick split attribute with maximum $IG(S,A)$ (greedy heuristic).',
    examTrap: 'Binary splitting feature does NOT cap target entropy at $1.0$ if target has $>2$ classes.',
  },
  {
    category: 'Pre-Midsem Stats & Prep',
    name: 'IQR Outlier Fences & Linear Transform',
    latex: '\\text{Fences}: [Q_1 - 1.5\\,\\text{IQR},\\; Q_3 + 1.5\\,\\text{IQR}], \\quad Y=aX+b \\implies \\mu_Y = a\\mu_X+b,\\; \\sigma_Y = |a|\\sigma_X',
    whenToUse: 'Detect outliers and transform summary statistics without recomputing raw data.',
  },
  {
    category: 'Pre-Midsem Stats & Prep',
    name: 'Normalization & Binary Encoding Width',
    latex: 'x_{\\text{mm}} = \\frac{x - \\min}{\\max - \\min}, \\quad z = \\frac{x-\\mu}{\\sigma}, \\quad x_{\\text{dec}} = \\frac{x}{10^k}, \\quad \\text{bits} = \\lceil \\log_2 C \\rceil',
    whenToUse: 'Always normalize before Euclidean/Manhattan/k-NN when feature scales differ.',
  },
  {
    category: 'Pre-Midsem Stats & Prep',
    name: "Spearman's ρ & Kendall's τ",
    latex: '\\rho = 1 - \\frac{6\\sum d_i^2}{n(n^2-1)}, \\qquad \\tau = \\frac{n_c - n_d}{\\frac{1}{2}n(n-1)}',
    whenToUse: 'Non-parametric rank correlation for ordinal or monotonic non-normal data.',
  },
];
