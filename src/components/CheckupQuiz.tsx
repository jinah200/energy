import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { QUICK_QUIZZES } from '../data/resources';

export const CheckupQuiz: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [blank1, setBlank1] = useState('');
  const [blank2, setBlank2] = useState('');
  const [blankChecked, setBlankChecked] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUICK_QUIZZES.filter((q) => {
    const selected = answers[q.id];
    return q.options.some((o) => o.id === selected && o.isCorrect);
  }).length;

  const isBlank1Correct = blank1.trim() === '소비';
  const isBlank2Correct = blank2.trim() === '재활용';

  const handleSelectOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setBlank1('');
    setBlank2('');
    setBlankChecked(false);
  };

  return (
    <section
      id="checkup"
      aria-label="스스로 확인해요"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
    >
      <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>과학 105쪽 · 스스로 확인해요</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              정답 {correctCount} / {QUICK_QUIZZES.length}문제
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tracking-tight">
            조사한 내용을 퀴즈로 확인해 봐요
          </h2>
        </div>

        {(answeredCount > 0 || blankChecked) && (
          <button
            type="button"
            onClick={handleResetQuiz}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            다시 풀기
          </button>
        )}
      </div>

      <div className="p-6 space-y-8">
        {/* Textbook p.105 Fill-in-the-blank */}
        <div className="p-5 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">교과서 105쪽 빈칸 채우기</h3>
            <span className="text-xs text-slate-500">힌트: 소비 / 재활용</span>
          </div>

          <div className="text-base sm:text-lg text-slate-800 leading-loose flex flex-wrap items-center gap-y-2">
            <span>자원을 효율적으로 이용하려면 불필요한&nbsp;</span>
            <input
              type="text"
              value={blank1}
              onChange={(e) => {
                setBlank1(e.target.value);
                setBlankChecked(false);
              }}
              placeholder="빈칸 1"
              aria-label="교과서 빈칸 1"
              className="w-24 px-2.5 py-1 mx-1 text-center text-base font-bold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600"
            />
            <span>을(를) 하지 않고, 자원을 재사용하거나&nbsp;</span>
            <input
              type="text"
              value={blank2}
              onChange={(e) => {
                setBlank2(e.target.value);
                setBlankChecked(false);
              }}
              placeholder="빈칸 2"
              aria-label="교과서 빈칸 2"
              className="w-24 px-2.5 py-1 mx-1 text-center text-base font-bold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600"
            />
            <span>합니다.</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setBlankChecked(true)}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              정답 확인하기
            </button>

            {blankChecked && (
              <div className="flex items-center gap-2 text-sm font-semibold">
                {isBlank1Correct && isBlank2Correct ? (
                  <span className="text-teal-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    정답이에요! 불필요한 ‘소비’를 줄이고 ‘재활용’해요.
                  </span>
                ) : (
                  <span className="text-amber-800 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-amber-600" />
                    다시 확인해 볼까요? 정답은 ‘소비’, ‘재활용’이에요.
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 4 Investigation Quizzes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {QUICK_QUIZZES.map((quiz, idx) => {
            const selectedOptionId = answers[quiz.id];
            const selectedOption = quiz.options.find((o) => o.id === selectedOptionId);

            return (
              <div
                key={quiz.id}
                className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="text-xs text-slate-500">
                    <span className="font-bold text-teal-700 tabular-nums font-display">
                      0{idx + 1}.
                    </span>{' '}
                    <span>{quiz.itemTitle}</span>
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900 leading-snug">
                    {quiz.question}
                  </h3>

                  <div className="space-y-2 pt-1">
                    {quiz.options.map((option) => {
                      const isPicked = selectedOptionId === option.id;
                      const showRight = isPicked && option.isCorrect;
                      const showWrong = isPicked && !option.isCorrect;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectOption(quiz.id, option.id)}
                          className={`w-full text-left px-3.5 py-3 rounded-xl border text-sm transition-colors flex items-start gap-2.5 ${
                            showRight
                              ? 'bg-teal-50 border-teal-500 text-teal-950 font-semibold'
                              : showWrong
                                ? 'bg-amber-50 border-amber-400 text-amber-950 font-semibold'
                                : 'bg-[#F8FAFC] border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300'
                          }`}
                        >
                          <span className="shrink-0 mt-0.5">
                            {showRight ? (
                              <CheckCircle2 className="w-4 h-4 text-teal-700" />
                            ) : showWrong ? (
                              <XCircle className="w-4 h-4 text-amber-700" />
                            ) : (
                              <span className="inline-block w-4 h-4 rounded-full border border-slate-400" />
                            )}
                          </span>
                          <span className="leading-snug">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedOption && (
                  <div
                    className={`p-3.5 rounded-lg text-xs leading-relaxed border ${
                      selectedOption.isCorrect
                        ? 'bg-teal-50/70 border-teal-200 text-teal-900'
                        : 'bg-amber-50/70 border-amber-200 text-amber-900'
                    }`}
                  >
                    <span className="font-bold mr-1">
                      {selectedOption.isCorrect ? '정답입니다:' : '힌트:'}
                    </span>
                    {selectedOption.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
