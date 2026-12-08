import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Presentation,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Edit3,
  Check,
  RotateCcw,
} from 'lucide-react';
import { ResourceIcon } from './ResourceIcon';

export interface NotebookEntry {
  id: string;
  resourceId?: string;
  target: string;
  method: string;
  outcome: string;
  fullSentence: string;
}

export interface ThinkTalkState {
  choice: 'yes' | 'no' | null;
  reason: string;
  pledge: string;
  studentName: string;
}

interface ActivityNotebookProps {
  entries: NotebookEntry[];
  thinkTalk: ThinkTalkState;
  onAddCustomEntry: (entry: Omit<NotebookEntry, 'id'>) => void;
  onUpdateEntry: (id: string, sentence: string) => void;
  onDeleteEntry: (id: string) => void;
  onUpdateThinkTalk: (patch: Partial<ThinkTalkState>) => void;
  onResetAll: () => void;
  onOpenPresentation: () => void;
  onJumpToExplorer: () => void;
}

export const ActivityNotebook: React.FC<ActivityNotebookProps> = ({
  entries,
  thinkTalk,
  onAddCustomEntry,
  onUpdateEntry,
  onDeleteEntry,
  onUpdateThinkTalk,
  onResetAll,
  onOpenPresentation,
  onJumpToExplorer,
}) => {
  const [target, setTarget] = useState('');
  const [method, setMethod] = useState('');
  const [outcome, setOutcome] = useState('');
  const [showWriteHint, setShowWriteHint] = useState(false);
  const [showThinkAnswer, setShowThinkAnswer] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const previewSentence =
    target.trim() || method.trim() || outcome.trim()
      ? `${target.trim() || '[자원]'}을(를) ${method.trim() || '[처리 방법]'} ${outcome.trim() || '[새 제품/활용]'}.`
      : '';

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!target.trim() || !outcome.trim()) return;
    const cleanMethod = method.trim() || '분리수거하고 재활용하여';
    const fullSentence = `${target.trim()}을(를) ${cleanMethod} ${outcome.trim()}.`;
    onAddCustomEntry({
      target: target.trim(),
      method: cleanMethod,
      outcome: outcome.trim(),
      fullSentence,
    });
    setTarget('');
    setMethod('');
    setOutcome('');
  };

  const startEditing = (entry: NotebookEntry) => {
    setEditingId(entry.id);
    setEditingText(entry.fullSentence);
  };

  const commitEdit = (id: string) => {
    if (editingText.trim()) {
      onUpdateEntry(id, editingText.trim());
    }
    setEditingId(null);
    setEditingText('');
  };

  return (
    <section
      id="activity-2"
      aria-label="실험관찰 60쪽 활동 2 작성 노트"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>실험관찰 60쪽 연계</span>
            <span aria-hidden="true">·</span>
            <span>4. 자원과 에너지 (5차시)</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">기록한 방법 {entries.length}개</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tracking-tight">
            활동 2. 자원을 효율적으로 이용하는 다른 방법 조사 노트
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            위 자원 도감에서 조사한 내용을 담거나 직접 문장을 완성해 실험관찰 책에 옮겨 쓰고 발표해 보세요.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                정말 초기화할까요?
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                취소
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-3.5 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              노트 비우기
            </button>
          )}

          <button
            type="button"
            onClick={onOpenPresentation}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Presentation className="w-4 h-4" />
            발표 화면 열기
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: Activity 2 Recorded List + Builder */}
        <div className="lg:col-span-7 p-6 space-y-6">
          {/* Recorded Entries List */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-base font-bold text-slate-900">
                2. 내가 조사한 자원 이용 방법 ({entries.length}개)
              </h3>
              <button
                type="button"
                onClick={() => setShowWriteHint((prev) => !prev)}
                className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showWriteHint ? '작성 도움말 닫기' : '작성 도움말 보기'}
              </button>
            </div>

            {showWriteHint && (
              <div className="mb-4 p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 space-y-1.5">
                <p className="font-semibold text-slate-900">실험관찰 2번 잘 쓰는 요령</p>
                <p>
                  ‘<strong>어떤 자원을</strong> → <strong>어떻게 처리해서</strong> →{' '}
                  <strong>무엇으로 만드는지</strong>’가 드러나게 2가지 이상 쓰면 발표할 때 친구들이 이해하기 쉬워요.
                </p>
                <p className="text-xs text-slate-500 pt-1">
                  예) “페트병, 폐플라스틱을 분리수거하여 섬유로 만들어 옷이나 신발을 만든다.” / “유리병을 분리수거하여
                  세척해서 사용하거나 녹여서 유리로 만든다.”
                </p>
              </div>
            )}

            {entries.length === 0 ? (
              <div className="p-8 bg-[#F8FAFC] border border-dashed border-slate-300 rounded-xl text-center space-y-3">
                <p className="text-sm font-semibold text-slate-800">
                  아직 조사 노트에 담긴 방법이 없어요.
                </p>
                <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                  위쪽 자원 도감에서 궁금한 포장재나 자원을 살펴본 뒤{' '}
                  <strong className="text-slate-900">‘실험관찰 활동 2에 담기’</strong>를 누르거나, 아래 입력 칸에 직접
                  써 보세요.
                </p>
                <button
                  type="button"
                  onClick={onJumpToExplorer}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 rounded-lg transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  자원 도감에서 찾아보기
                </button>
              </div>
            ) : (
              <ol className="space-y-3">
                {entries.map((entry, idx) => (
                  <li
                    key={entry.id}
                    className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl flex items-start gap-3.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                      {entry.resourceId ? (
                        <ResourceIcon id={entry.resourceId} className="w-6 h-6" />
                      ) : (
                        <span className="text-xs font-bold text-teal-700 tabular-nums font-display">
                          {idx + 1}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                        <span className="font-semibold text-slate-700 tabular-nums">조사 {idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{entry.target}</span>
                      </div>

                      {editingId === entry.id ? (
                        <div className="space-y-2">
                          <textarea
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            rows={2}
                            className="w-full text-sm text-slate-900 bg-white border border-teal-500 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                          />
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => commitEdit(entry.id)}
                              className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" />
                              저장
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg"
                            >
                              취소
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-[15px] text-slate-900 leading-relaxed font-medium">
                          {entry.fullSentence}
                        </p>
                      )}
                    </div>

                    {editingId !== entry.id && (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditing(entry)}
                          aria-label={`조사 ${idx + 1} 수정`}
                          className="p-2 text-slate-500 hover:text-slate-900 hover:bg-white rounded-lg transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteEntry(entry.id)}
                          aria-label={`조사 ${idx + 1} 삭제`}
                          className="p-2 text-slate-500 hover:text-red-600 hover:bg-white rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* Direct Custom Entry Builder */}
          <form onSubmit={handleSubmitCustom} className="pt-6 border-t border-slate-200 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900">직접 조사한 방법 추가하기</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                빈칸을 채우면 실험관찰 발표 문장으로 깔끔하게 정리돼요.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="custom-target" className="block text-xs font-semibold text-slate-700 mb-1">
                  1. 어떤 자원인가요?
                </label>
                <input
                  id="custom-target"
                  type="text"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="예: 우유팩, 폐타이어"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                />
              </div>

              <div>
                <label htmlFor="custom-method" className="block text-xs font-semibold text-slate-700 mb-1">
                  2. 어떻게 처리하나요?
                </label>
                <input
                  id="custom-method"
                  type="text"
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  placeholder="예: 깨끗이 씻어 분리수거한 뒤 녹여"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                />
              </div>

              <div>
                <label htmlFor="custom-outcome" className="block text-xs font-semibold text-slate-700 mb-1">
                  3. 무엇으로 바뀌나요?
                </label>
                <input
                  id="custom-outcome"
                  type="text"
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value)}
                  placeholder="예: 화장지나 운동장 바닥재를 만든다"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                />
              </div>
            </div>

            {previewSentence && (
              <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                <span className="font-semibold text-slate-800">미리보기: </span>
                {previewSentence}
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!target.trim() || !outcome.trim()}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-40 rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                조사 노트에 추가
              </button>
            </div>
          </form>
        </div>

        {/* Right: 생각 톡 & 함께 생각을 나눠요 */}
        <div className="lg:col-span-5 p-6 bg-[#F8FAFC] space-y-6">
          {/* 생각 톡 */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div>
              <p className="text-xs font-semibold text-teal-700">실험관찰 60쪽 · 생각 톡</p>
              <h3 className="text-base font-bold text-slate-900 mt-1">
                자원을 효율적으로 이용하면 자원을 계속 이용할 수 있을까요?
              </h3>
            </div>

            <div role="group" aria-label="생각 톡 선택" className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onUpdateThinkTalk({ choice: 'yes' })}
                className={`px-3 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                  thinkTalk.choice === 'yes'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                계속 이용할 수 있어요
              </button>
              <button
                type="button"
                onClick={() => onUpdateThinkTalk({ choice: 'no' })}
                className={`px-3 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                  thinkTalk.choice === 'no'
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                계속 이용하기 어려워요
              </button>
            </div>

            <div>
              <label htmlFor="think-reason" className="block text-xs font-semibold text-slate-700 mb-1.5">
                그렇게 생각한 까닭을 써 보세요
              </label>
              <textarea
                id="think-reason"
                rows={3}
                value={thinkTalk.reason}
                onChange={(e) => onUpdateThinkTalk({ reason: e.target.value })}
                placeholder="예: 자원을 재사용하고 재활용하는 과정에서도 물과 전기 같은 자원과 에너지가 쓰이고 오염 물질이 나오기 때문이에요."
                className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              />
            </div>

            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowThinkAnswer((prev) => !prev)}
                className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                {showThinkAnswer ? '교과서 핵심 숨기기' : '교과서 핵심 확인하기'}
              </button>

              {showThinkAnswer && (
                <div className="mt-3 p-3.5 bg-teal-50/70 border border-teal-200 rounded-lg text-xs text-teal-950 leading-relaxed space-y-1.5">
                  <p className="font-bold">핵심 정리: 계속 이용하기는 어려워요.</p>
                  <p>
                    자원을 재사용하거나 재활용하는 과정에서도 또 다른 자원과 에너지가 쓰이고 오염 물질이 발생하기
                    때문에 한계가 있어요. 따라서 재사용이나 재활용보다 먼저{' '}
                    <strong>불필요한 소비를 줄이고 꼭 필요한 만큼만 사용하는 것</strong>이 더 중요해요.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 함께 생각을 나눠요 & 발표자 정보 */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div>
              <p className="text-xs font-semibold text-slate-500">함께 생각을 나눠요 · 나의 실천 다짐</p>
              <h3 className="text-base font-bold text-slate-900 mt-0.5">
                자원을 효율적으로 이용하기 위한 나의 노력
              </h3>
            </div>

            <div>
              <label htmlFor="student-pledge" className="sr-only">
                실천 다짐
              </label>
              <textarea
                id="student-pledge"
                rows={2}
                value={thinkTalk.pledge}
                onChange={(e) => onUpdateThinkTalk({ pledge: e.target.value })}
                placeholder="예: 불필요한 물건은 사지 않고, 다회용 컵을 쓰며, 페트병 라벨을 떼어 올바르게 분리배출하겠다."
                className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              />
            </div>

            <div>
              <label htmlFor="student-name" className="block text-xs font-semibold text-slate-700 mb-1">
                발표자 이름 (선택)
              </label>
              <input
                id="student-name"
                type="text"
                value={thinkTalk.studentName}
                onChange={(e) => onUpdateThinkTalk({ studentName: e.target.value })}
                placeholder="예: 5학년 2반 김과학"
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
