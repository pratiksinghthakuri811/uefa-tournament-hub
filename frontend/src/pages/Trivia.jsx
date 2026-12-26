import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import { TRIVIA_QUESTIONS } from "../data/tournamentData";

const TRIVIA_SCORE_KEY = "ucl_hub_trivia_best";

export default function Trivia() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem(TRIVIA_SCORE_KEY) || 0);
    } catch {
      return 0;
    }
  });

  const currentQuestion = TRIVIA_QUESTIONS[currentIndex];
  const hasAnswered = selectedIndex !== null;

  function handleSelectOption(index) {
    if (hasAnswered) return;
    setSelectedIndex(index);
    if (index === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (currentIndex + 1 < TRIVIA_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      return;
    }

    const updatedBest = Math.max(bestScore, score);
    setBestScore(updatedBest);
    try {
      localStorage.setItem(TRIVIA_SCORE_KEY, String(updatedBest));
    } catch {
      // Ignore storage errors
    }
    setFinished(true);
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setFinished(false);
  }

  const rankLabel =
    score === 5
      ? "European Champion"
      : score >= 3
        ? "Knockout Analyst"
        : "Group Stage Supporter";

  return (
    <section className="py-10 sm:py-12">
      <Container className="max-w-5xl">
        <div className="flex flex-col justify-between gap-3 border-b border-ucl-border pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-accent uppercase">
              Matchday Broadcast Quiz
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ucl-text sm:text-3xl">
              UEFA Champions League Trivia
            </h1>
          </div>
          <div className="flex items-center gap-4 text-xs tabular-nums">
            <span className="text-ucl-muted">
              Best Score:{" "}
              <strong className="text-ucl-accent">
                {bestScore}/{TRIVIA_QUESTIONS.length}
              </strong>
            </span>
          </div>
        </div>

        {finished ? (
          <div className="mt-6 rounded-lg border border-ucl-border bg-ucl-surface p-6 sm:p-8">
            <p className="text-xs font-bold tracking-wider text-ucl-accent uppercase">
              Final Whistle Summary
            </p>
            <h2 className="mt-3 text-2xl font-extrabold text-ucl-text tabular-nums">
              You scored {score} out of {TRIVIA_QUESTIONS.length}
            </h2>
            <p className="mt-1 text-sm text-ucl-muted">
              Broadcast Rank:{" "}
              <span className="font-bold text-ucl-accent">{rankLabel}</span>
            </p>

            <div className="mt-6">
              <Button type="button" onClick={handleRestart}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Play Another Round</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-lg border border-ucl-border bg-ucl-surface p-6 shadow-[0_1px_2px_rgba(21,23,28,0.04)]">
            <div className="flex items-center justify-between text-xs tabular-nums">
              <span className="font-bold tracking-wider text-ucl-accent uppercase">
                Question {currentIndex + 1} of {TRIVIA_QUESTIONS.length}
              </span>
              <span className="text-ucl-muted">
                Current Score: <strong className="text-ucl-text">{score}</strong>
              </span>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ucl-bg">
              <div
                className="h-full bg-ucl-accent transition-all"
                style={{
                  width: `${((currentIndex + 1) / TRIVIA_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="mt-5 text-lg font-bold text-ucl-text">
              {currentQuestion.question}
            </h2>

            <div className="mt-5 space-y-2.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedIndex === idx;
                const isCorrect = idx === currentQuestion.correctIndex;

                let style =
                  "border-ucl-border bg-ucl-surface text-ucl-text hover:border-ucl-muted";
                if (hasAnswered) {
                  if (isCorrect) {
                    style =
                      "border-emerald-400 bg-emerald-50 text-emerald-800";
                  } else if (isSelected) {
                    style = "border-red-300 bg-red-50 text-ucl-live";
                  } else {
                    style =
                      "border-ucl-border bg-ucl-bg text-ucl-muted opacity-75";
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex w-full items-center justify-between rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer disabled:cursor-default ${style}`}
                  >
                    <span>{option}</span>
                    {hasAnswered && isCorrect && (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <XCircle
                        className="h-4 w-4 shrink-0 text-ucl-live"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-ucl-border pt-4 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-ucl-muted">
                  {currentQuestion.fact}
                </p>
                <Button
                  type="button"
                  onClick={handleNext}
                  className="shrink-0"
                >
                  {currentIndex + 1 < TRIVIA_QUESTIONS.length
                    ? "Next Question"
                    : "View Final Score"}
                </Button>
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
