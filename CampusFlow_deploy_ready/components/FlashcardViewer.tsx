"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

type Props = {
  flashcards: { question: string; answer: string }[];
};

function FlipCard({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative cursor-pointer"
      style={{ perspective: "1000px", minHeight: "200px" }}
      onClick={() => setFlipped((f) => !f)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
      aria-label={flipped ? `Answer: ${answer}` : `Question: ${question}`}
    >
      <div
        className="relative w-full h-full transition-transform duration-[600ms] ease-in-out"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          minHeight: "200px",
        }}
      >
        {/* Front — Question */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#B37AD4] to-[#CAA9F3] p-5 text-white shadow-lg"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div>
            <span className="inline-block rounded-md bg-white/20 px-2 py-0.5 text-xs font-black uppercase tracking-wider backdrop-blur-sm">
              Q:
            </span>
            <p className="mt-3 text-sm font-semibold leading-relaxed">
              {question}
            </p>
          </div>
          <div className="flex items-center justify-between">
            {index === 0 && !flipped && (
              <span className="text-[10px] font-medium text-white/70 animate-pulse">
                Click to flip →
              </span>
            )}
            <RotateCcw
              size={14}
              className="ml-auto text-white/50"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Back — Answer */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#206ABC] to-[#7997E6] p-5 text-white shadow-lg"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div>
            <span className="inline-block rounded-md bg-white/20 px-2 py-0.5 text-xs font-black uppercase tracking-wider backdrop-blur-sm">
              A:
            </span>
            <p className="mt-3 text-sm font-semibold leading-relaxed">
              {answer}
            </p>
          </div>
          <RotateCcw
            size={14}
            className="ml-auto text-white/50"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

export default function FlashcardViewer({ flashcards }: Props) {
  if (!flashcards || flashcards.length === 0) {
    return (
      <p className="text-sm italic text-[#7997E6] dark:text-[#CAA9F3]">
        No flashcards generated yet.
      </p>
    );
  }

  return (
    <div className="mt-4">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#B37AD4]">
        Generated Flashcards ({flashcards.length})
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {flashcards.map((fc, i) => (
          <FlipCard
            key={i}
            question={fc.question}
            answer={fc.answer}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
