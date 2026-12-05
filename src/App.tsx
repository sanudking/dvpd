import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { NAV_SECTIONS, type SectionId } from './data/syllabusData';
import { OverviewSection } from './sections/OverviewSection';
import { Module1Distances } from './sections/Module1Distances';
import { Module2KnnKmeans } from './sections/Module2KnnKmeans';
import { Module3DecisionTrees } from './sections/Module3DecisionTrees';
import { Module4VizDesign } from './sections/Module4VizDesign';
import { Module5DataPrep } from './sections/Module5DataPrep';
import { Module6StatsPlots } from './sections/Module6StatsPlots';
import { LongNumericalsSection } from './sections/LongNumericalsSection';
import { TrueFalseDrillSection } from './sections/TrueFalseDrillSection';
import { FormulaVaultSection } from './sections/FormulaVaultSection';

type TfEntry = { choice: boolean | null; selfGrade: 'full' | 'miss' | null; userReason: string };

export function App() {
  const [activeId, setActiveId] = useState<SectionId>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('dvpd-theme') as 'light' | 'dark') || 'light';
  });

  const [mastered, setMastered] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('dvpd-mastered') || '{}');
    } catch {
      return {};
    }
  });

  const [tfResults, setTfResults] = useState<Record<string, TfEntry>>(() => {
    try {
      return JSON.parse(localStorage.getItem('dvpd-tf') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dvpd-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('dvpd-mastered', JSON.stringify(mastered));
  }, [mastered]);

  useEffect(() => {
    localStorage.setItem('dvpd-tf', JSON.stringify(tfResults));
  }, [tfResults]);

  const navigate = (id: SectionId) => {
    setActiveId(id);
    setSidebarOpen(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMastered = (id: SectionId) => {
    setMastered((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return NAV_SECTIONS.filter(
      (s) =>
        s.shortLabel.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const tfScore = useMemo(() => {
    const entries = Object.values(tfResults);
    const attempted = entries.filter((e) => e.choice !== null).length;
    const correct = entries.filter((e) => e.selfGrade === 'full').length;
    return { attempted, correct };
  }, [tfResults]);

  const currentIdx = NAV_SECTIONS.findIndex((s) => s.id === activeId);
  const prevSection = currentIdx > 0 ? NAV_SECTIONS[currentIdx - 1] : null;
  const nextSection = currentIdx < NAV_SECTIONS.length - 1 ? NAV_SECTIONS[currentIdx + 1] : null;

  const coreModules = NAV_SECTIONS.filter(
    (s) => s.group === 'post-midsem' || s.group === 'pre-midsem'
  );
  const masteredCount = coreModules.filter((m) => mastered[m.id]).length;

  const groups: Array<{ key: 'overview' | 'post-midsem' | 'pre-midsem' | 'exam-prep'; label: string }> = [
    { key: 'overview', label: 'Start Here' },
    { key: 'post-midsem', label: 'Part 1: Post-Midsem Core' },
    { key: 'pre-midsem', label: 'Part 2: Pre-Midsem Essentials' },
    { key: 'exam-prep', label: 'Exam Mastery Labs' },
  ];

  return (
    <div className="app-shell">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            zIndex: 35,
          }}
        />
      )}

      {/* Left Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div style={{ padding: '20px 18px 14px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15 }}>
              <GraduationCap size={20} color="var(--accent)" />
              <span>CSDC0207 • DVPD</span>
            </div>
            <button
              className="btn btn-sm mobile-menu-btn"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close navigation"
            >
              <X size={15} />
            </button>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
            50/50 End-Sem Mastery Studio
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-soft)', marginBottom: 4 }}>
            <span>Core Modules Mastered</span>
            <span className="mono">{masteredCount}/{coreModules.length}</span>
          </div>
          <div style={{ height: 5, borderRadius: 99, background: 'var(--border)', overflow: 'hidden' }}>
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

        <nav style={{ padding: '12px 12px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {groups.map((grp) => (
            <div key={grp.key}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--text-soft)',
                  padding: '0 10px 6px',
                }}
              >
                {grp.label}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {NAV_SECTIONS.filter((s) => s.group === grp.key).map((sec) => (
                  <button
                    key={sec.id}
                    className={`nav-item ${activeId === sec.id ? 'active' : ''}`}
                    onClick={() => navigate(sec.id)}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {sec.shortLabel}
                    </span>
                    {mastered[sec.id] && <CheckCircle2 size={15} color="var(--teal)" style={{ flexShrink: 0 }} />}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="main-area">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
            <button
              className="btn btn-sm mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={16} />
            </button>

            <div style={{ position: 'relative', flex: 1, maxWidth: 420 }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 11,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-soft)',
                }}
              />
              <input
                type="text"
                placeholder="Jump to topic (e.g. Mahalanobis, Gestalt, C9, Ogive, Entropy)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '7px 12px 7px 34px',
                  borderRadius: 8,
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-elevated)',
                  fontSize: 13.5,
                }}
              />
              {searchMatches.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    left: 0,
                    right: 0,
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 10,
                    boxShadow: 'var(--shadow-md)',
                    padding: 6,
                    zIndex: 50,
                  }}
                >
                  {searchMatches.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => navigate(m.id)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '8px 10px',
                        border: 'none',
                        borderRadius: 6,
                        background: 'transparent',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13.5 }}>{m.shortLabel}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{m.title}</div>
                      </div>
                      <span className="badge badge-accent">{m.weightNote}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              className="badge badge-amber"
              style={{ display: 'none' }}
            >
              Show steps &amp; proofs
            </span>
            <button
              className="btn btn-sm"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              title="Toggle light/dark study theme"
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              <span>{theme === 'light' ? 'Dark' : 'Paper'}</span>
            </button>
          </div>
        </header>

        <main className="content-container">
          {activeId === 'overview' && (
            <OverviewSection onNavigate={navigate} mastered={mastered} tfScore={tfScore} />
          )}
          {activeId === 'm1-distances' && (
            <Module1Distances
              isMastered={!!mastered['m1-distances']}
              onToggleMastered={() => toggleMastered('m1-distances')}
            />
          )}
          {activeId === 'm2-knn-kmeans' && (
            <Module2KnnKmeans
              isMastered={!!mastered['m2-knn-kmeans']}
              onToggleMastered={() => toggleMastered('m2-knn-kmeans')}
            />
          )}
          {activeId === 'm3-decision-trees' && (
            <Module3DecisionTrees
              isMastered={!!mastered['m3-decision-trees']}
              onToggleMastered={() => toggleMastered('m3-decision-trees')}
            />
          )}
          {activeId === 'm4-viz-design' && (
            <Module4VizDesign
              isMastered={!!mastered['m4-viz-design']}
              onToggleMastered={() => toggleMastered('m4-viz-design')}
            />
          )}
          {activeId === 'm5-data-prep' && (
            <Module5DataPrep
              isMastered={!!mastered['m5-data-prep']}
              onToggleMastered={() => toggleMastered('m5-data-prep')}
            />
          )}
          {activeId === 'm6-stats-plots' && (
            <Module6StatsPlots
              isMastered={!!mastered['m6-stats-plots']}
              onToggleMastered={() => toggleMastered('m6-stats-plots')}
            />
          )}
          {activeId === 'numericals' && (
            <LongNumericalsSection
              isMastered={!!mastered['numericals']}
              onToggleMastered={() => toggleMastered('numericals')}
            />
          )}
          {activeId === 'tf-drill' && (
            <TrueFalseDrillSection
              tfResults={tfResults}
              onUpdateTf={(id, val) => setTfResults((prev) => ({ ...prev, [id]: val }))}
              onResetTf={() => setTfResults({})}
            />
          )}
          {activeId === 'formula-vault' && <FormulaVaultSection />}

          {/* Footer Prev/Next Navigation */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 12,
              marginTop: 42,
              paddingTop: 22,
              borderTop: '1px solid var(--border)',
              flexWrap: 'wrap',
            }}
          >
            {prevSection ? (
              <button className="btn" onClick={() => navigate(prevSection.id)}>
                <ArrowLeft size={15} />
                Prev: {prevSection.shortLabel}
              </button>
            ) : (
              <div />
            )}
            {nextSection && (
              <button className="btn btn-primary" onClick={() => navigate(nextSection.id)}>
                Next: {nextSection.shortLabel}
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
