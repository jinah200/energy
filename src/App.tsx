import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  CheckCircle2,
  ArrowRight,
  BookmarkPlus,
  ExternalLink,
} from 'lucide-react';
import { RESOURCES, ResourceCategory, ResourceItem } from './data/resources';
import { ResourceIcon } from './components/ResourceIcon';
import { ProcessStage } from './components/ProcessStage';
import {
  ActivityNotebook,
  NotebookEntry,
  ThinkTalkState,
} from './components/ActivityNotebook';
import { PresentationModal } from './components/PresentationModal';
import { CheckupQuiz } from './components/CheckupQuiz';

const STORAGE_ENTRIES_KEY = 'kora_grade5_activity2_entries_v1';
const STORAGE_THINK_KEY = 'kora_grade5_thinktalk_v1';

const QUICK_SEARCH_TERMS = [
  '페트병',
  '유리병',
  '우유팩',
  '자석',
  '스티로폼',
  '비닐',
  '빗물',
  '옷·나눔',
];

const DEFAULT_THINK_TALK: ThinkTalkState = {
  choice: null,
  reason: '',
  pledge: '',
  studentName: '',
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ResourceCategory>('all');
  const [selectedResourceId, setSelectedResourceId] = useState<string>(RESOURCES[0].id);
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);

  const [entries, setEntries] = useState<NotebookEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_ENTRIES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage read error
    }
    return [];
  });

  const [thinkTalk, setThinkTalk] = useState<ThinkTalkState>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_THINK_KEY);
      if (saved) {
        return { ...DEFAULT_THINK_TALK, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage read error
    }
    return DEFAULT_THINK_TALK;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ENTRIES_KEY, JSON.stringify(entries));
    } catch {
      // ignore storage write error
    }
  }, [entries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_THINK_KEY, JSON.stringify(thinkTalk));
    } catch {
      // ignore storage write error
    }
  }, [thinkTalk]);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESOURCES.filter((item) => {
      const matchesCat = categoryFilter === 'all' || item.category === categoryFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const normalized = q.replace('·', ' ');
      const tokens = normalized.split(/\s+/).filter(Boolean);
      const haystack = [
        item.name,
        item.subtitle,
        item.summary,
        item.howToSeparate,
        ...item.keywords,
        ...item.rebornProducts,
      ]
        .join(' ')
        .toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [searchQuery, categoryFilter]);

  const selectedResource = useMemo(
    () => RESOURCES.find((r) => r.id === selectedResourceId) ?? RESOURCES[0],
    [selectedResourceId]
  );

  const savedResourceIds = useMemo(
    () => new Set(entries.map((e) => e.resourceId).filter(Boolean) as string[]),
    [entries]
  );

  const handleSelectResource = (resource: ResourceItem, shouldScroll = false) => {
    setSelectedResourceId(resource.id);
    if (shouldScroll) {
      document.getElementById('process-lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddResourceToNotebook = (resource: ResourceItem) => {
    if (savedResourceIds.has(resource.id)) return;
    const newEntry: NotebookEntry = {
      id: `entry-${resource.id}-${Date.now()}`,
      resourceId: resource.id,
      target: resource.notebookDraft.target,
      method: resource.notebookDraft.method,
      outcome: resource.notebookDraft.outcome,
      fullSentence: resource.notebookDraft.fullSentence,
    };
    setEntries((prev) => [...prev, newEntry]);
  };

  const handleAddCustomEntry = (entry: Omit<NotebookEntry, 'id'>) => {
    setEntries((prev) => [
      ...prev,
      {
        ...entry,
        id: `custom-${Date.now()}`,
      },
    ]);
  };

  const handleUpdateEntry = (id: string, fullSentence: string) => {
    setEntries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, fullSentence } : item))
    );
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateThinkTalk = (patch: Partial<ThinkTalkState>) => {
    setThinkTalk((prev) => ({ ...prev, ...patch }));
  };

  const handleResetNotebook = () => {
    setEntries([]);
    setThinkTalk(DEFAULT_THINK_TALK);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const packagingCount = RESOURCES.filter((r) => r.category === 'packaging').length;
  const everydayCount = RESOURCES.filter((r) => r.category === 'everyday').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FB] text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#explorer"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            자원 순환 탐구실
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="주요 학습 메뉴"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#explorer"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              자원 검색 도감
            </a>
            <a
              href="#process-lab"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              재활용 과정 실험
            </a>
            <a
              href="#activity-2"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              실험관찰 활동 2 ({entries.length})
            </a>
            <a
              href="#checkup"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              스스로 확인
            </a>
          </nav>

          {/* Zone 3: Single primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsPresentationOpen(true)}
              className="px-4 py-2 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              발표 화면 열기
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        {/* Hero + KORA Search Explorer Section */}
        <section id="explorer" aria-label="초등 5학년 자원 효율 이용 검색 도감" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Intro & Search Box */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  초등 5학년 과학 · 4. 자원과 에너지 · 실험관찰 60쪽 활동 2 탐구 도구
                </p>
                <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight mt-2">
                  자원을 효율적으로 이용하는 방법,
                  <br className="hidden sm:inline" /> 직접 찾아보고 정리해 봐요
                </h1>
                <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mt-3 max-w-2xl">
                  한국순환자원유통지원센터(KORA)의 포장재별 재활용 과정과 생활 속 자원 절약 방법을 초등학교 5학년
                  눈높이에 맞게 정리했어요. 궁금한 물건을 검색해 과정을 살펴보고, 실험관찰 2번 노트에 담아 발표해 보세요.
                </p>
              </div>

              {/* Search Input + Recommended Keyword Buttons */}
              <div className="space-y-3">
                <div className="relative">
                  <Search
                    className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <label htmlFor="resource-search" className="sr-only">
                    재활용할 포장재나 자원을 검색하세요
                  </label>
                  <input
                    id="resource-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="예: 페트병, 옷, 유리병, 우유팩, 화장지, 자석, 스티로폼, 빗물 검색..."
                    className="w-full pl-12 pr-11 py-3.5 text-base text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="검색어 지우기"
                      className="p-1.5 text-slate-400 hover:text-slate-700 absolute right-3 top-1/2 -translate-y-1/2 rounded-lg"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-500 mr-1">추천 검색어</span>
                  {QUICK_SEARCH_TERMS.map((term) => {
                    const isCurrent = searchQuery === term;
                    return (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setSearchQuery(isCurrent ? '' : term)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                          isCurrent
                            ? 'bg-teal-700 text-white border-teal-700'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        {term}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Science Textbook 3R Core Card (과학 105쪽) */}
            <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold text-teal-700">과학 105쪽 핵심 · 3단계 실천</p>
                <h2 className="text-lg font-bold text-slate-900 mt-1">
                  생활 속 자원을 효율적으로 이용하는 방법
                </h2>
              </div>

              <ol className="space-y-4">
                <li className="pb-3.5 border-b border-slate-100">
                  <p className="text-sm font-bold text-slate-900">01. 줄이기 (가장 중요!)</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    불필요한 소비를 하지 않고 꼭 필요한 만큼만 사용해요.
                  </p>
                </li>
                <li className="pb-3.5 border-b border-slate-100">
                  <p className="text-sm font-bold text-slate-900">02. 재사용하기</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    버리는 물건 중 쓸 수 있는 것은 고치거나 다른 사람과 바꿔 다시 써요.
                  </p>
                </li>
                <li>
                  <p className="text-sm font-bold text-slate-900">03. 재활용하기</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    그대로 쓸 수 없는 포장재는 물질별로 분리배출해 새 자원으로 만들어요.
                  </p>
                </li>
              </ol>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>참고: 한국순환자원유통지원센터</span>
                <a
                  href="https://www.kora.or.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teal-700 hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  kora.or.kr
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </aside>
          </div>

          {/* Category Filter Segmented Control + Result Count */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
            <div
              role="group"
              aria-label="자원 분류 선택"
              className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start"
            >
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                전체 자원 ({RESOURCES.length})
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('packaging')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === 'packaging'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                KORA 포장재 ({packagingCount})
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('everyday')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === 'everyday'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                생활 속 절약·재사용 ({everydayCount})
              </button>
            </div>

            <p className="text-xs text-slate-600 tabular-nums">
              검색 결과 <strong className="text-slate-900">{filteredResources.length}개</strong> · 카드를 눌러 재활용
              과정을 자세히 살펴보세요
            </p>
          </div>

          {/* Resource Cards Grid */}
          {filteredResources.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
              <p className="text-base font-bold text-slate-900">
                “{searchQuery}”에 대한 검색 결과를 찾지 못했어요.
              </p>
              <p className="text-sm text-slate-600">
                페트병, 유리병, 우유팩, 금속캔, 스티로폼, 비닐, 빗물 같은 단어로 다시 검색해 보세요.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors"
              >
                전체 자원 보기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {filteredResources.map((item) => {
                const isSelected = item.id === selectedResource.id;
                const isSaved = savedResourceIds.has(item.id);

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-4 flex flex-col justify-between gap-4 transition-all ${
                      isSelected
                        ? 'bg-white border-teal-600 ring-2 ring-teal-600/15'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectResource(item, true)}
                      className="text-left space-y-3 focus:outline-none group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="w-11 h-11 rounded-xl bg-[#F8FAFC] border border-slate-200/80 flex items-center justify-center shrink-0">
                          <ResourceIcon id={item.id} className="w-8 h-8" />
                        </div>
                        <span className="text-[11px] font-medium text-slate-500 text-right leading-tight">
                          {item.strategies.join(' · ')}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.subtitle}</p>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-2">
                          → {item.rebornProducts.slice(0, 2).join(', ')}
                        </p>
                      </div>
                    </button>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectResource(item, true)}
                        className={`text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 ${
                          isSelected ? 'text-teal-700' : 'text-slate-700 hover:text-teal-700'
                        }`}
                      >
                        {isSelected ? '과정 보는 중' : '과정 보기'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      {isSaved ? (
                        <button
                          type="button"
                          onClick={() => scrollToSection('activity-2')}
                          className="text-xs font-semibold text-teal-700 flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          담김
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddResourceToNotebook(item)}
                          className="text-xs font-semibold text-slate-600 hover:text-teal-700 flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          활동 2 담기
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Interactive Process Stage Sandbox */}
        <ProcessStage
          resource={selectedResource}
          isSavedInNotebook={savedResourceIds.has(selectedResource.id)}
          onAddToNotebook={handleAddResourceToNotebook}
          onJumpToNotebook={() => scrollToSection('activity-2')}
        />

        {/* Experiment & Observation p.60 Activity 2 Interactive Notebook */}
        <ActivityNotebook
          entries={entries}
          thinkTalk={thinkTalk}
          onAddCustomEntry={handleAddCustomEntry}
          onUpdateEntry={handleUpdateEntry}
          onDeleteEntry={handleDeleteEntry}
          onUpdateThinkTalk={handleUpdateThinkTalk}
          onResetAll={handleResetNotebook}
          onOpenPresentation={() => setIsPresentationOpen(true)}
          onJumpToExplorer={() => scrollToSection('explorer')}
        />

        {/* Science p.105 Check-up Quiz */}
        <CheckupQuiz />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="mt-8 border-t border-slate-200 bg-white no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            초등학교 5학년 과학 · 4. 자원과 에너지 (5차시) 학습 지원 웹앱 · 한국순환자원유통지원센터(KORA) 포장재별
            재활용 과정 참고
          </p>
          <p>작성한 실험관찰 활동 2 내용은 이 기기에 자동 저장됩니다.</p>
        </div>
      </footer>

      {/* Classroom Presentation Modal */}
      <PresentationModal
        isOpen={isPresentationOpen}
        onClose={() => setIsPresentationOpen(false)}
        entries={entries}
        thinkTalk={thinkTalk}
      />
    </div>
  );
}
