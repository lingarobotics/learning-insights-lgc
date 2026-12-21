const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function markdownToPlainText(markdown = "") {
  return markdown
    .replace(/```[^\n]*/g, "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<\/?[a-zA-Z][^>]*>/g, " ")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s{0,3}>\s?/gm, "")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/\*+|`+|~~/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function containsKeyword(text, term) {
  return new RegExp(escapeRegExp(term), "i").test(text);
}

export function splitByKeyword(text, term) {
  return text.split(new RegExp(`(${escapeRegExp(term)})`, "gi"));
}

export function keywordExcerpt(text, term, radius = 80) {
  const match = new RegExp(escapeRegExp(term), "i").exec(text);
  if (!match) return null;

  const matchEnd = match.index + match[0].length;
  let start = Math.max(0, match.index - radius);
  let end = Math.min(text.length, matchEnd + radius);

  if (start > 0) {
    const space = text.indexOf(" ", start);
    if (space !== -1 && space < match.index) start = space + 1;
  }

  if (end < text.length) {
    const space = text.lastIndexOf(" ", end);
    if (space > matchEnd) end = space;
  }

  return {
    text: text.slice(start, end),
    leading: start > 0,
    trailing: end < text.length,
  };
}
