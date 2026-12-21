import { dimensionInfo } from "./dimensionInfo";
import { dimensionMeta } from "./dimensionMeta";

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function formatInsightTitle(title) {
  if (!title) return "";

  return title
    .replace(/^\d{4}-\d{2}-\d{2}-/, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatInsightDate(title) {
  const match = title?.match(/\d{4}-\d{2}-\d{2}/);

  if (!match) return null;

  const [year, month, day] = match[0].split("-");

  return `${day}-${month}-${year}`;
}

export function dimensionSearchNames(slug) {
  return [
    dimensionMeta[slug]?.no,
    dimensionInfo[slug]?.title,
    slug,
    slug.replace(/-/g, " "),
  ].filter(Boolean);
}

export function findInsightMatches(insights, term, dimensionNames) {
  return insights.reduce((matches, item, index) => {
    const title = formatInsightTitle(item.title);
    const inTitle = containsKeyword(title, term);
    const inDimension = dimensionNames.some((name) => containsKeyword(name, term));
    const excerpt = keywordExcerpt(markdownToPlainText(item.content), term);

    if (!inTitle && !inDimension && !excerpt) return matches;

    const where = [
      inTitle && "title",
      inDimension && "dimension",
      excerpt && "article text",
    ].filter(Boolean);

    matches.push({
      item,
      index,
      title,
      date: formatInsightDate(item.title),
      excerpt,
      where,
    });
    return matches;
  }, []);
}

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
