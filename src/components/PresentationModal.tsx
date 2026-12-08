import React, { useState } from 'react';
import { X, Copy, Check, Printer } from 'lucide-react';
import { NotebookEntry, ThinkTalkState } from './ActivityNotebook';
import { ResourceIcon } from './ResourceIcon';

interface PresentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: NotebookEntry[];
  thinkTalk: ThinkTalkState;
}

export const PresentationModal: React.FC<PresentationModalProps> = ({
  isOpen,
  onClose,
  entries,
  thinkTalk,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyText = async () => {
    const lines = [
      `[초등 5학년 과학 · 실험관찰 60쪽 활동 2 발표 자료]`,
      thinkTalk.studentName ? `발표자: ${thinkTalk.studentName}` : '',
      '',
      '1. 자원을 효율적으로 이용하는 다른 방법',
      ...(entries.length > 0
        ? entries.map((item, idx) => `  ${idx + 1}) ${item.fullSentence}`)
        : ['  (아직 기록된 조사 내용이 없습니다.)']),
      '',
      '2. 생각 톡 — 자원을 효율적으로 이용하면 계속 이용할 수 있을까요?',
      `  선택: ${
        thinkTalk.choice === 'no'
          ? '계속 이용하기 어려워요'
          : thinkTalk.choice === 'yes'
            ? '계속 이용할 수 있어요'
            : '미선택'
      }`,
      thinkTalk.reason ? `  까닭: ${thinkTalk.reason}` : '',
      '',
      thinkTalk.pledge ? `3. 나의 실천 다짐: ${thinkTalk.pledge}` : '',
    ].filter((l) => l !== '');

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="실험관찰 활동 2 발표 화면"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Modal Top Controls */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 no-print">
          <div className="text-xs text-slate-500">
            <span>발표 모드</span>
            <span aria-hidden="true"> · </span>
            <span>실험관찰 60쪽 활동 2</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyText}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-teal-700" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? '복사 완료!' : '내용 복사'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              인쇄하기
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="발표 화면 닫기"
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Presentation Content */}
        <div className="p-6 sm:p-10 space-y-8">
          <div className="border-b border-slate-200 pb-6">
            <p className="text-sm font-semibold text-teal-700">
              초등 5학년 과학 · 4. 자원과 에너지
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 tracking-tight">
              자원을 효율적으로 이용하는 방법 조사 발표
            </h2>
            {thinkTalk.studentName && (
              <p className="text-base text-slate-600 mt-2 font-medium">
                발표자: <span className="text-slate-900">{thinkTalk.studentName}</span>
              </p>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              1. 내가 조사한 자원을 효율적으로 이용하는 방법
            </h3>

            {entries.length === 0 ? (
              <p className="text-base text-slate-500 py-4">
                아직 조사 노트에 작성된 내용이 없어요. 발표 화면을 닫고 자원 도감에서 조사한 내용을 담아 보세요.
              </p>
            ) : (
              <ol className="space-y-4">
                {entries.map((entry, idx) => (
                  <li
                    key={entry.id}
                    className="p-5 bg-[#F8FAFC] border border-slate-200 rounded-xl flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      {entry.resourceId ? (
                        <ResourceIcon id={entry.resourceId} className="w-8 h-8" />
                      ) : (
                        <span className="text-base font-bold text-teal-700 tabular-nums font-display">
                          {idx + 1}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-teal-700 mb-1">
                        조사 방법 {idx + 1} · {entry.target}
                      </p>
                      <p className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
                        {entry.fullSentence}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="pt-6 border-t border-slate-200 space-y-3">
            <h3 className="text-lg font-bold text-slate-900">
              2. 생각 톡 · 자원을 계속 이용할 수 있을까요?
            </h3>
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <p className="text-base font-bold text-teal-800">
                {thinkTalk.choice === 'no'
                  ? '나의 생각: 계속 이용하기 어려워요.'
                  : thinkTalk.choice === 'yes'
                    ? '나의 생각: 계속 이용할 수 있어요.'
                    : '나의 생각을 아직 선택하지 않았어요.'}
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                {thinkTalk.reason.trim()
                  ? thinkTalk.reason
                  : '자원을 재사용하고 재활용하는 과정에서도 자원과 에너지가 쓰이고 오염 물질이 발생하기 때문에 한계가 있어요.'}
              </p>
            </div>
          </div>

          {thinkTalk.pledge.trim() && (
            <div className="pt-6 border-t border-slate-200 space-y-2">
              <h3 className="text-lg font-bold text-slate-900">3. 나의 실천 다짐</h3>
              <p className="text-lg font-medium text-slate-800 leading-relaxed">
                “{thinkTalk.pledge}”
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
