import "@/features/hero/written.css";

// Writes a text letter by letter, once, each time it mounts or its text changes.
// The parent sets the pace: a short name needs a wider gap than a sentence to be seen writing.

const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

type WrittenTextProps = {
  text: string;
  gap: number; // ms between two letters
};

export function WrittenText({ text, gap }: WrittenTextProps) {
  let index = 0;
  return (
    <>
      {/* Read once, whole, by screen readers; the letters below are only for the eye. */}
      <span className="sr-only">{text}</span>
      {/* Keyed by the text: a new language writes the sentence again. */}
      <span key={text} aria-hidden="true">
        {Array.from(segmenter.segment(text), ({ segment }, position) =>
          // Spaces stay plain text, so lines wrap as usual.
          segment.trim() === "" ? (
            segment
          ) : (
            <span
              key={position}
              className="written-letter"
              style={{ animationDelay: `${index++ * gap}ms` }}
            >
              {segment}
            </span>
          ),
        )}
      </span>
    </>
  );
}
