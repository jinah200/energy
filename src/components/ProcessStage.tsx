import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  BookmarkPlus,
  Magnet,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Recycle,
  RefreshCw,
} from 'lucide-react';
import { ProcessStep, ResourceItem } from '../data/resources';
import { ResourceIcon } from './ResourceIcon';

interface ProcessStageProps {
  resource: ResourceItem;
  isSavedInNotebook: boolean;
  onAddToNotebook: (resource: ResourceItem) => void;
  onJumpToNotebook: () => void;
}

const StepGraphic: React.FC<{ step: ProcessStep; resourceId: string; accent: string }> = ({
  step,
  resourceId,
  accent,
}) => {
  switch (step.visualType) {
    case 'sort':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
          <rect x="20" y="76" width="240" height="8" rx="4" fill="#E2E8F0" />
          {/* Bin 1 */}
          <rect x="44" y="34" width="52" height="44" rx="6" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
          <rect x="40" y="28" width="60" height="8" rx="3" fill="#0D9488" />
          <text x="70" y="61" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="600">
            비우기
          </text>
          {/* Arrow */}
          <path d="M106 56h18" stroke={accent} strokeWidth="2.4" strokeLinecap="round" className="animate-flow-line" />
          {/* Bin 2 */}
          <rect x="132" y="34" width="52" height="44" rx="6" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2" />
          <rect x="128" y="28" width="60" height="8" rx="3" fill="#0284C7" />
          <text x="158" y="61" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="600">
            라벨 제거
          </text>
          {/* Arrow */}
          <path d="M194 56h18" stroke={accent} strokeWidth="2.4" strokeLinecap="round" className="animate-flow-line" />
          {/* Bin 3 */}
          <rect x="218" y="34" width="44" height="44" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <path d="M232 56l5 5 11-11" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="140" y="104" textAnchor="middle" fill="#475569" fontSize="11">
            물질별로 깨끗하게 나누어 배출해요
          </text>
        </svg>
      );
    case 'collect':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
          <rect x="24" y="74" width="232" height="10" rx="5" fill="#CBD5E1" />
          <circle cx="48" cy="79" r="3" fill="#64748B" />
          <circle cx="140" cy="79" r="3" fill="#64748B" />
          <circle cx="232" cy="79" r="3" fill="#64748B" />
          {/* Optical sensor */}
          <rect x="116" y="14" width="48" height="22" rx="6" fill="#0F172A" />
          <path d="M126 36L114 72h52L154 36H126Z" fill={accent} fillOpacity="0.16" />
          <text x="140" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
            선별기
          </text>
          {/* Items moving */}
          <rect x="52" y="54" width="24" height="18" rx="4" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <rect x="128" y="54" width="24" height="18" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
          <rect x="204" y="54" width="24" height="18" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <path d="M84 63h36M160 63h36" stroke={accent} strokeWidth="2.2" className="animate-flow-line" />
          <text x="140" y="105" textAnchor="middle" fill="#475569" fontSize="11">
            같은 재질과 색깔끼리 정밀하게 골라내요
          </text>
        </svg>
      );
    case 'shred':
    case 'pulp':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
          {/* Tank */}
          <rect x="44" y="24" width="84" height="58" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" />
          <path d="M52 54c12-6 22 6 34 0s22 6 34 0" stroke="#38BDF8" strokeWidth="2.4" fill="none" />
          <rect x="64" y="34" width="10" height="10" rx="2" fill={accent} opacity="0.7" />
          <rect x="82" y="38" width="9" height="9" rx="2" fill={accent} opacity="0.5" />
          <rect x="98" y="32" width="10" height="10" rx="2" fill={accent} opacity="0.8" />
          <text x="86" y="74" textAnchor="middle" fill="#0369A1" fontSize="10.5" fontWeight="600">
            {step.visualType === 'pulp' ? '물에 풀기(해리)' : '분쇄 · 세척'}
          </text>
          <path d="M138 53h28" stroke={accent} strokeWidth="2.6" className="animate-flow-line" />
          {/* Pellets / Pulp output */}
          <rect x="174" y="24" width="76" height="58" rx="8" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
          <circle cx="194" cy="44" r="5" fill="#14B8A6" />
          <circle cx="212" cy="40" r="5" fill="#0D9488" />
          <circle cx="228" cy="46" r="5" fill="#14B8A6" />
          <circle cx="202" cy="56" r="5" fill="#0F766E" />
          <circle cx="220" cy="57" r="5" fill="#14B8A6" />
          <text x="212" y="74" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="600">
            {step.visualType === 'pulp' ? '천연 펄프' : '재생 펠릿'}
          </text>
          <text x="140" y="105" textAnchor="middle" fill="#475569" fontSize="11">
            {step.visualType === 'pulp'
              ? '비닐 코팅을 걸러내고 깨끗한 펄프만 얻어요'
              : '깨끗한 조각(플레이크)과 알갱이(펠릿)로 바꿔요'}
          </text>
        </svg>
      );
    case 'melt':
    case 'compress':
    case 'energy':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
          <rect x="38" y="24" width="90" height="58" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
          <path
            d="M83 36c6 8 9 14 4 21-2.5 3.5-8.5 3.5-10-1-1.5-4 1-10 6-20Z"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="1.6"
          />
          <text x="83" y="74" textAnchor="middle" fill="#B45309" fontSize="10.5" fontWeight="600">
            {step.visualType === 'compress'
              ? '열 감용(부피 축소)'
              : step.visualType === 'energy'
                ? '발효 · 정제'
                : '고온 용융'}
          </text>
          <path d="M138 53h28" stroke="#D97706" strokeWidth="2.6" className="animate-flow-line" />
          <rect x="174" y="24" width="72" height="58" rx="10" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
          <rect x="190" y="40" width="40" height="20" rx="4" fill="#94A3B8" stroke="#334155" strokeWidth="1.6" />
          <text x="210" y="74" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="600">
            재생 원료
          </text>
          <text x="140" y="105" textAnchor="middle" fill="#475569" fontSize="11">
            {step.visualType === 'compress'
              ? '공기를 빼고 단단한 원료 덩어리로 줄여요'
              : '뜨거운 열이나 가공으로 새 원료로 거듭나요'}
          </text>
        </svg>
      );
    case 'magnet':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
          {/* Magnet U */}
          <path
            d="M118 18v18a22 22 0 0 0 44 0V18"
            fill="none"
            stroke="#DC2626"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <rect x="113.5" y="14" width="9" height="7" fill="#94A3B8" />
          <rect x="157.5" y="14" width="9" height="7" fill="#94A3B8" />
          {/* Pulled Iron Can */}
          <rect x="128" y="46" width="24" height="14" rx="3" fill="#CBD5E1" stroke="#334155" strokeWidth="1.8" />
          <text x="140" y="56" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700">
            철 캔
          </text>
          {/* Belt */}
          <rect x="26" y="76" width="228" height="8" rx="4" fill="#CBD5E1" />
          {/* Aluminum Can continuing */}
          <rect x="206" y="59" width="32" height="15" rx="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          <text x="222" y="70" textAnchor="middle" fill="#0369A1" fontSize="8.5" fontWeight="700">
            알루미늄
          </text>
          <text x="140" y="105" textAnchor="middle" fill="#475569" fontSize="11">
            아래 자석 실험기에서 직접 자석을 켜고 실험해 보세요!
          </text>
        </svg>
      );
    case 'wash':
    case 'reuse':
    case 'reduce':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
          <circle cx="92" cy="52" r="28" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
          <text x="92" y="56" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="700">
            {step.visualType === 'reduce' ? '줄이기' : step.visualType === 'wash' ? '깨끗이 세척' : '다시 쓰기'}
          </text>
          <path d="M128 52h28" stroke="#0D9488" strokeWidth="2.6" className="animate-flow-line" />
          <rect x="164" y="26" width="76" height="52" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <path d="M192 52l7 7 15-15" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="140" y="105" textAnchor="middle" fill="#475569" fontSize="11">
            에너지를 아끼며 자원을 오래오래 활용해요
          </text>
        </svg>
      );
    case 'product':
    default:
      return (
        <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
          <rect x="34" y="24" width="212" height="60" rx="12" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
          <circle cx="80" cy="54" r="18" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.8" />
          <path d="M73 54l5 5 10-10" stroke="#0D9488" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="166" y="49" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">
            새 자원으로 재탄생!
          </text>
          <text x="166" y="67" textAnchor="middle" fill="#0F766E" fontSize="10.5">
            {resourceId === 'pet-bottle'
              ? '옷 · 신발 · 에코백 완성'
              : resourceId === 'paper-carton'
                ? '화장지 · 키친타월 완성'
                : resourceId === 'glass-bottle'
                  ? '새 유리병 · 건축 자재 완성'
                  : '생활 속 유용한 제품으로 완성'}
          </text>
          <text x="140" y="106" textAnchor="middle" fill="#475569" fontSize="11">
            쓰레기는 줄고 지구의 소중한 자원은 지켜져요
          </text>
        </svg>
      );
  }
};

export const ProcessStage: React.FC<ProcessStageProps> = ({
  resource,
  isSavedInNotebook,
  onAddToNotebook,
  onJumpToNotebook,
}) => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [glassMode, setGlassMode] = useState<'recycle' | 'reuse'>('recycle');

  // Interactive Magnet Mini-lab state
  const [magnetOn, setMagnetOn] = useState(true);
  const [beltRunning, setBeltRunning] = useState(false);
  const [sortedResult, setSortedResult] = useState<'idle' | 'sorted' | 'mixed'>('idle');

  const steps =
    resource.interactiveMode === 'glass-dual' && glassMode === 'reuse' && resource.altSteps
      ? resource.altSteps
      : resource.steps;

  // Reset step index when resource or mode changes
  useEffect(() => {
    setActiveStepIdx(0);
    setIsPlaying(false);
    setSortedResult('idle');
    setBeltRunning(false);
  }, [resource.id, glassMode]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  const currentStep = steps[activeStepIdx] ?? steps[0];

  const handleRunMagnetTest = () => {
    setBeltRunning(true);
    setSortedResult('idle');
    window.setTimeout(() => {
      setBeltRunning(false);
      setSortedResult(magnetOn ? 'sorted' : 'mixed');
    }, 850);
  };

  return (
    <section
      id="process-lab"
      aria-label="재활용 과정 단계별 탐구"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
    >
      {/* Top Resource Banner */}
      <div className="px-6 py-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
            <ResourceIcon id={resource.id} className="w-10 h-10" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{resource.sourceLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{resource.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{resource.strategies.join(' / ')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5 tracking-tight">
              {resource.name}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">{resource.subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {resource.interactiveMode === 'glass-dual' && (
            <div
              role="group"
              aria-label="유리병 처리 경로 선택"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setGlassMode('recycle')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  glassMode === 'recycle'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Recycle className="w-3.5 h-3.5" />
                녹여서 재활용
              </button>
              <button
                type="button"
                onClick={() => setGlassMode('reuse')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  glassMode === 'reuse'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                씻어서 재사용
              </button>
            </div>
          )}

          {isSavedInNotebook ? (
            <button
              type="button"
              onClick={onJumpToNotebook}
              className="px-4 py-2.5 text-sm font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              활동 2 노트에 담김 · 노트 보기
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onAddToNotebook(resource)}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <BookmarkPlus className="w-4 h-4" />
              실험관찰 활동 2에 담기
            </button>
          )}
        </div>
      </div>

      {/* Two-Zone Sandbox Split: Left Interactive Visual Stage (62%) + Right Concept Deck (38%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* LEFT ZONE: Interactive Process Stage */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-6 bg-[#F8FAFC]">
          {/* Pipeline Step Selector Bar */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500">
                단계별 순환 과정 · 각 단계를 눌러 살펴보세요
              </span>
              <span className="text-xs font-medium text-slate-600 tabular-nums font-display">
                {activeStepIdx + 1} / {steps.length} 단계
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {steps.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                const isPassed = idx < activeStepIdx;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStepIdx(idx);
                    }}
                    className={`text-left p-3 rounded-xl border transition-all min-h-[68px] ${
                      isActive
                        ? 'bg-white border-teal-600 ring-2 ring-teal-600/15'
                        : isPassed
                          ? 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          : 'bg-slate-100/70 border-slate-200/80 text-slate-600 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className={`text-xs font-bold tabular-nums font-display ${
                          isActive ? 'text-teal-700' : 'text-slate-500'
                        }`}
                      >
                        0{step.stepNumber}
                      </span>
                      {isActive && <ArrowRight className="w-3.5 h-3.5 text-teal-600" />}
                    </div>
                    <p
                      className={`text-xs font-semibold leading-snug ${
                        isActive ? 'text-slate-900' : 'text-slate-700'
                      }`}
                    >
                      {step.shortLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive SVG Diagram Canvas */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-teal-700 tabular-nums">
                  {currentStep.stepNumber}단계 · {currentStep.shortLabel}
                </p>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">{currentStep.title}</h3>
              </div>
            </div>

            <div className="bg-[#F8FAFC] border border-slate-100 rounded-lg py-3 px-2">
              <StepGraphic step={currentStep} resourceId={resource.id} accent={resource.accentHex} />
            </div>

            <p className="text-[15px] leading-relaxed text-slate-700">{currentStep.description}</p>

            <div className="pt-3 border-t border-slate-100 flex items-start gap-2.5 text-sm text-slate-700">
              <Sparkles className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <p>
                <span className="font-semibold text-slate-900">핵심 포인트: </span>
                {currentStep.keyAction}
              </p>
            </div>
          </div>

          {/* Special Interactive Magnet Mini-Lab for Metal Cans */}
          {resource.interactiveMode === 'magnet' && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500">실험관찰 3번 생각 톡 연계 체험</p>
                  <h4 className="text-base font-bold text-slate-900 flex items-center gap-2 mt-0.5">
                    <Magnet className="w-4 h-4 text-red-600" />
                    섞여 있는 철 캔과 알루미늄 캔 분리 실험
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMagnetOn((prev) => !prev);
                      setSortedResult('idle');
                    }}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      magnetOn
                        ? 'bg-red-50 text-red-800 border-red-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    자석 상태: {magnetOn ? '켜짐 (ON)' : '꺼짐 (OFF)'}
                  </button>
                  <button
                    type="button"
                    onClick={handleRunMagnetTest}
                    disabled={beltRunning}
                    className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {beltRunning ? '분리 중...' : '캔 흘려보내기'}
                  </button>
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center items-center">
                  <div className="p-3 bg-white border border-slate-200 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">투입구 (섞인 캔)</p>
                    <p className="text-sm font-bold text-slate-800">철 캔 + 알루미늄 캔</p>
                  </div>

                  <div
                    className={`p-3 rounded-lg border transition-all ${
                      magnetOn ? 'bg-red-50/70 border-red-200' : 'bg-slate-100 border-slate-200'
                    }`}
                  >
                    <p className="text-xs font-semibold text-slate-600 mb-1">자석 선별 구간</p>
                    <p className={`text-sm font-bold ${magnetOn ? 'text-red-700' : 'text-slate-500'}`}>
                      {magnetOn ? '자석 켜짐 · 철 캔 끌어당김' : '자석 꺼짐 · 그대로 통과'}
                    </p>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">분리 결과</p>
                    {sortedResult === 'idle' && (
                      <p className="text-sm font-medium text-slate-500">
                        {beltRunning ? '컨베이어 이동 중...' : '‘캔 흘려보내기’를 눌러보세요'}
                      </p>
                    )}
                    {sortedResult === 'sorted' && (
                      <p className="text-xs font-bold text-teal-700 leading-snug">
                        분리 성공! 철 캔은 자석 쪽으로, 알루미늄 캔은 아래 통으로 나뉘었어요.
                      </p>
                    )}
                    {sortedResult === 'mixed' && (
                      <p className="text-xs font-bold text-amber-700 leading-snug">
                        분리 실패 · 자석이 꺼져 있어서 철 캔과 알루미늄 캔이 섞인 채 떨어졌어요.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Playback Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (activeStepIdx >= steps.length - 1 && !isPlaying) {
                    setActiveStepIdx(0);
                    setIsPlaying(true);
                  } else {
                    setIsPlaying((prev) => !prev);
                  }
                }}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? '일시정지' : '과정 자동 재생'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStepIdx(0);
                }}
                className="px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                처음으로
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStepIdx((prev) => Math.max(0, prev - 1));
                }}
                disabled={activeStepIdx === 0}
                className="px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                이전
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
                }}
                disabled={activeStepIdx === steps.length - 1}
                className="px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-1"
              >
                다음
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT ZONE: Concept & Activity 2 Investigation Summary Deck */}
        <div className="lg:col-span-5 p-6 bg-white flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-2">한눈에 보는 자원 이용 방법</h3>
              <p className="text-[15px] leading-relaxed text-slate-700">{resource.summary}</p>
            </div>

            <div className="pt-5 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 mb-2.5">다시 태어나는 새 제품 · 활용</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {resource.rebornProducts.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-slate-700 bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 mb-2">올바른 분리배출 · 실천 방법</h3>
              <p className="text-sm leading-relaxed text-slate-600">{resource.howToSeparate}</p>
            </div>

            <div className="pt-5 border-t border-slate-100 space-y-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1.5">알아두면 좋은 과학 사실</h3>
                <p className="text-sm leading-relaxed text-slate-600">{resource.funFact}</p>
              </div>

              <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-amber-900 mb-0.5">생각 톡 힌트 · 재활용에도 한계가 있어요</p>
                  <p className="text-xs leading-relaxed text-amber-900/90">{resource.energyLimitNote}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity 2 Sentence Preview Box */}
          <div className="pt-5 border-t border-slate-200">
            <p className="text-xs font-semibold text-slate-500 mb-1.5">
              실험관찰 활동 2 정리 문장 예시
            </p>
            <p className="text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3.5 leading-relaxed">
              “{resource.notebookDraft.fullSentence}”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
