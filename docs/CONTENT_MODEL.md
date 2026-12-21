# Content Model — Dimensions, Insights and Evidence

**Documentation baseline: v2.0.0**

## 1. Purpose

This document defines where insight content lives and how the repository organizes it. It is intended for anyone adding, revising, moving or reviewing an article.

## 2. Source of truth

Markdown files under `client/public/insights/` are the canonical source for article content.

The standard structure is:

```text
client/public/insights/
└── <dimension-slug>/
    ├── README.md
    └── insights/
        ├── YYYY-MM-DD-short-descriptive-title.md
        └── ...
```

The API reads Markdown files from the `insights/` directory for the requested dimension. A dimension-level `README.md` is repository documentation and is not the article collection returned by the current endpoint.

## 3. Dimension identifiers

Each dimension has a stable slug used in:

- the directory name;
- the API request path;
- the React Router parameter;
- the dimension metadata maps.

The display title is separate. Do not change a slug merely to adjust capitalization or punctuation in the display title. A slug change must be coordinated across the content directory, metadata, routes and any links or references.

## 4. Article filenames

The current filename convention is:

```text
YYYY-MM-DD-short-descriptive-title.md
```

The API derives the article title from the filename by removing the Markdown extension. The frontend title formatter removes a leading date prefix and converts hyphen-separated words into a readable title. The date formatter uses the filename prefix when it matches the expected date convention.

Authoring rules:

1. Use one `.md` extension.
2. Use a valid date prefix when the article should display a date.
3. Use a concise, descriptive, hyphen-separated title.
4. Avoid duplicate filenames within the same dimension.
5. Do not encode the display title in a separate React page.

## 5. Recommended article structure

An insight is not required to follow a rigid essay template, but a useful article often answers these questions:

1. **Context:** What problem, exercise, observation or decision triggered the insight?
2. **Observation:** What was actually seen in code, output, behaviour or evidence?
3. **Reasoning:** Which assumption or mental model was examined?
4. **Insight:** What understanding emerged?
5. **System relevance:** Where does the lesson matter beyond the original example?
6. **Evidence:** Which code, screenshot, output or diagram helps the reader verify it?
7. **Takeaway:** What should the reader remember or apply?

The structure should serve the insight. Do not add empty headings merely to satisfy a template.

## 6. Evidence and image references

Store public article images under `client/public/images/`. Use descriptive filenames and reference them from Markdown with a root-relative public path.

Example:

```md
![The terminal output after the corrected request](/images/development-and-debugging-screenshots/example-output.png)
```

Before publishing an image reference, verify:

- the file exists;
- the path matches the exact filename and case;
- the image is relevant to the adjacent explanation;
- the alt text describes the meaningful evidence;
- the image does not expose credentials, tokens, private contact details or other secrets.

Historical debugging screenshots should retain their historical context. A screenshot showing an earlier UI is evidence of an earlier state, not a current product screenshot.

## 7. Dimension metadata ownership

Dimension overview presentation is maintained in frontend metadata:

- `client/src/dimensionInfo.js` contains human-readable dimension information and overview copy.
- `client/src/dimensionMeta.js` contains ordering and compact display metadata.

The dimension directory's `README.md` is not automatically the source for the overview page. When changing a dimension's title or overview description, inspect and update the appropriate frontend metadata deliberately.

## 8. Content retrieval contract

The existing endpoint is:

```text
GET /api/insights/:dimension
```

It returns a JSON array. Each item includes:

- `title`: filename-derived title identifier;
- `category`: dimension slug;
- `content`: full Markdown source string.

The frontend loads a dimension collection and selects an article from that collection. Do not create a separate article endpoint or duplicate article content in a component for ordinary content additions.

## 9. Content review checklist

Before merging a content change:

- [ ] The article is in the correct dimension's `insights/` directory.
- [ ] The filename follows the date/title convention and ends in one `.md`.
- [ ] The Markdown heading hierarchy is coherent.
- [ ] Code fences are balanced and specify languages where useful.
- [ ] Links are valid and relevant.
- [ ] Every image path resolves to an existing public asset.
- [ ] Image alt text communicates the relevant evidence.
- [ ] No credentials, tokens or private data are exposed.
- [ ] The article is understandable without relying on an unexplained screenshot.
- [ ] The rendered article has been checked in the browser when it contains unusual Markdown or complex media.
