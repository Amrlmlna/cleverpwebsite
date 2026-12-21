import { Fragment, type CSSProperties } from "react";

// Preserve real spaces for wrapping, copying and accessible names. Keeping
// each word intact also preserves kerning and ligatures inside the word.
export default function Words({ children, start = 0 }: { children: string; start?: number }) {
  const words = children.trim().split(/\s+/);
  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 ? " " : null}
      <span data-word="" style={{ "--word": i + start } as CSSProperties}>
        {word}
      </span>
    </Fragment>
  ));
}
