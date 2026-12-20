// Presentation-only: ordinal numbers and glyphs for the existing dimension slugs.
export const dimensionMeta = {
  frontend: { no: "01", glyph: "</>" },
  "programming-software-engineering": { no: "02", glyph: "{ }" },
  dsa: { no: "03", glyph: "O(n)" },
  projects: { no: "04", glyph: "src/" },
  "failures-and-fixes": { no: "05", glyph: "!=" },
  "professional-communication": { no: "06", glyph: "\" \"" },
  dbms: { no: "07", glyph: "SQL" },
  nosql: { no: "08", glyph: "{:}" },
  "reasons-behind-thoughts": { no: "09", glyph: "why?" },
  "ai-ml": { no: "10", glyph: "f(x)" },
  "cloud-concepts": { no: "11", glyph: "::" },
  "meta-learning": { no: "12", glyph: "//" },
};

export const dimensionOrder = Object.keys(dimensionMeta);
