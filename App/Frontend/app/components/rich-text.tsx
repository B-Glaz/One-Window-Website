import type { ReactNode } from "react";
import Markdoc from "@markdoc/markdoc";
import * as React from "react";
import type { RichText } from "../lib/content/blog";

const render = (item: RichText): ReactNode => Markdoc.renderers.react(item.node, React);

/** Paragraphs and bullet points written in the editor, with bold, italics and links kept. */
export function RichTextView({ paragraphs, bullets }: { paragraphs: RichText[]; bullets: RichText[] }) {
  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p key={`${index}-${paragraph.text}`}>{render(paragraph)}</p>
      ))}
      {bullets.length ? (
        <ul>
          {bullets.map((bullet, index) => (
            <li key={`${index}-${bullet.text}`}>{render(bullet)}</li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

