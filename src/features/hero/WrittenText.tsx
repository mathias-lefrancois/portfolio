"use client";

import { useState } from "react";
import "@/features/hero/written.css";

// Writes a text letter by letter, once, each time it mounts or its text changes.
// The parent sets the pace: a short name needs a wider gap than a sentence to be seen writing.

const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

type WrittenTextProps = {
  text: string;
  gap: number; // ms between two letters
};

export function WrittenText({ text, gap }: WrittenTextProps) {
  // Keyed by the text: a new language starts a fresh writing.
  return <Letters key={text} text={text} gap={gap} />;
}

function Letters({ text, gap }: WrittenTextProps) {
  const [written, setWritten] = useState<boolean>(false);
  // Once written, plain text again: split letters lose the font's kerning.
  if (written) {
    return text;
  }
  const parts = Array.from(segmenter.segment(text), ({ segment }) => segment);
  const lastLetter = parts.findLastIndex((part) => part.trim() !== "");
  let index = 0;
  return (
    <>
      {/* Read once, whole, by screen readers; the letters below are only for the eye. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {parts.map((part, position) =>
          // Spaces stay plain text, so lines wrap as usual.
          part.trim() === "" ? (
            part
          ) : (
            <span
              key={position}
              className="written-letter"
              style={{ animationDelay: `${index++ * gap}ms` }}
              onAnimationEnd={
                position === lastLetter
                  ? (event) => {
                      if (event.animationName === "written-rise") {
                        setWritten(true);
                      }
                    }
                  : undefined
              }
            >
              {part}
            </span>
          ),
        )}
      </span>
    </>
  );
}
