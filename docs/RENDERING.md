# Rendering — Markdown to Editorial Interface

**Documentation baseline: v2.0.0**

## 1. Purpose

This document explains how an insight moves from a Markdown file to the visible article list and reader. It separates content responsibilities from presentation responsibilities so that article authors do not need to understand the full React component tree to write an insight, and frontend contributors do not need to duplicate article content in code.

## 2. Rendering pipeline

![Content rendering pipeline](assets/diagrams/content-to-reader-architecture.svg)

1. An author creates or updates a Markdown file in a dimension's `insights/` directory.
2. The existing serverless endpoint reads the file as text.
3. The endpoint includes the Markdown string in the dimension collection JSON.
4. The frontend receives the collection through `loadInsightCollection`.
5. The selected article's Markdown is supplied to ReactMarkdown.
6. ReactMarkdown creates React elements according to its parser and component mappings.
7. The page components and CSS determine the final editorial layout.

The API does not convert Markdown to HTML. The frontend owns Markdown rendering.

## 3. Article list versus article reader

The Insights route has two states:

### List state

The list state is designed for scanning. It presents article titles, date information, excerpts, match details and actions to open an article. The local search filters the current dimension's collection.

### Reader state

The reader state presents one selected article. The reader can render Markdown headings, paragraphs, lists, code blocks, links and images through ReactMarkdown and the configured component mapping. The surrounding interface provides section navigation, reading progress, article paging and image enlargement.

The list and reader use the same fetched collection. Selecting an article does not create a new API request.

## 4. Section-based presentation

The reader identifies level-two Markdown headings as section boundaries so it can create section navigation and present content in a structured reading layout. The current implementation uses a string split based on a newline followed by `## `.

This is a presentation convenience, not a complete Markdown parser. It assumes the heading marker is a real Markdown heading. A heading-looking line inside a fenced code block could be mistaken for a section boundary. Authors should avoid relying on such a line being preserved as a code example until the section parser is made fence-aware.

The section structure should not change the semantic meaning of the article. It is a reader presentation layer over the original Markdown text.

## 5. ReactMarkdown and component mappings

`InsightsPage.jsx` supplies component mappings for selected Markdown elements. These mappings allow the application to:

- open article links in a new browsing context with appropriate relationship attributes;
- render article images through the custom image component;
- provide an accessible button to open the image viewer;
- render code blocks with a focusable container;
- wrap tables in a horizontally navigable region when table elements are produced by the Markdown parser.

A component mapping only controls how an element is rendered after the parser produces that element. It does not automatically add parser extensions. For example, GFM table syntax requires the relevant Markdown parser plugin to be configured before a table mapping can receive a table node.

## 6. Images

### Storage

Public article images are stored under:

```text
client/public/images/
```

A Markdown reference uses a public-root path, for example:

```md
![Description of the evidence](/images/images-from-learning/example.png)
```

The referenced file must exist at the matching path under `client/public/`.

### Presentation

The custom image component provides a constrained preview and an interaction to open the image viewer. The viewer supports closing with the keyboard and returning focus to the triggering control. Images should include useful alt text; filenames are not a substitute for descriptive alternative text.

### Documentation screenshots

Current UI screenshots belong under `docs/assets/screenshots/`. They are distinct from article evidence under `client/public/images/` and historical debugging evidence. Do not place a documentation screenshot path in an insight unless the image is also intentionally part of the public article content.

## 7. Code examples and links

Code blocks should preserve the author's source text. Any preprocessing that transforms ordinary prose links must avoid changing fenced code blocks. When documenting a rendering transformation, distinguish between the raw Markdown source and the rendered output.

Code examples should specify a language where practical:

````md
```java
System.out.println("Hello");
```
````

## 8. CSS and editorial layout

Markdown describes document structure. CSS and React components determine presentation, including:

- typography and content width;
- section spacing and separators;
- code block appearance;
- image preview sizing;
- responsive layout;
- focus states and interaction feedback;
- motion and reduced-motion behaviour.

This separation allows the visual design to evolve without rewriting every insight file.

## 9. Rendering quality principles

- Preserve the author's meaning and code.
- Do not convert untrusted Markdown into arbitrary HTML.
- Keep images within the reading column and provide an enlargement path.
- Ensure code remains selectable and readable on narrow screens.
- Make wide tables navigable without forcing the whole page to overflow.
- Keep heading hierarchy meaningful.
- Test long articles, short articles, articles with images, and articles with code.
- Verify the result in a browser; Markdown source alone cannot reveal layout defects.

## 10. Known implementation boundaries

This document describes the current rendering approach, not an assertion that every Markdown extension is enabled. The active ReactMarkdown plugin configuration determines which Markdown extensions are supported. A custom table wrapper does not itself enable GitHub Flavored Markdown. Similarly, section splitting is a lightweight string operation and is not a complete Markdown AST transformation.
