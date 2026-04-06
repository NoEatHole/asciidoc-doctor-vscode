export interface ParsedMatch {
  type: string;
  value: string;
  line: number;
  start: number;
  end: number;
}

const INCLUDE_RE = /include::(.+?)\[/g;
const IMAGE_RE = /image::(.+?)\[/g;
const ANCHOR_RE = /\[\[(.+?)\]\]/g;
const XREF_RE = /xref:(.+?)(?:#(.+?))?\[/g;

export function parseText(text: string): ParsedMatch[] {
  const matches: ParsedMatch[] = [];

  const lines = text.split("\n");

  lines.forEach((line, lineIndex) => {
    let m: RegExpExecArray | null;

    while ((m = INCLUDE_RE.exec(line))) {
      matches.push({
        type: "include",
        value: m[1],
        line: lineIndex,
        start: m.index,
        end: m.index + m[0].length,
      });
    }

    while ((m = IMAGE_RE.exec(line))) {
      matches.push({
        type: "image",
        value: m[1],
        line: lineIndex,
        start: m.index,
        end: m.index + m[0].length,
      });
    }

    while ((m = ANCHOR_RE.exec(line))) {
      matches.push({
        type: "anchor",
        value: m[1],
        line: lineIndex,
        start: m.index,
        end: m.index + m[0].length,
      });
    }

    while ((m = XREF_RE.exec(line))) {
      matches.push({
        type: "xref",
        value: m[1],
        line: lineIndex,
        start: m.index,
        end: m.index + m[0].length,
      });
    }
  });

  return matches;
}