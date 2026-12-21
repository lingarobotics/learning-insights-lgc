# Architecture — Learn With Linga

**Documentation baseline: v2.0.0**

## 1. Architectural intent

Learn With Linga is a Markdown-first publication with a React reading interface. Its architecture separates authored content, collection retrieval, frontend interaction, and presentation. The design avoids creating a separate page or API resource for every article.

The governing pipeline is:

```text
Markdown files → Existing Serverless API → React frontend → Markdown rendering
```

This pipeline is a deliberate constraint, not an incidental implementation detail. Product improvements should work within it unless a future architecture decision explicitly changes the boundary.

## 2. Architectural principles

1. **Markdown is canonical content.** Article text is maintained in files, not copied into React components or a database.
2. **The API returns a dimension collection.** The current endpoint reads all Markdown files for the requested dimension and returns them as one JSON collection.
3. **Article selection is a frontend responsibility.** The frontend selects an article from the collection already retrieved for the current dimension.
4. **Search reuses existing retrieval.** Global search can request the twelve existing dimension collections after submission; local search filters one loaded collection.
5. **Presentation is separate from content.** React components and CSS control the editorial reading experience without requiring content-specific page implementations.
6. **Deployment includes content files.** The serverless function must have access to the Markdown files at runtime.

## 3. System boundaries

### Content boundary

Canonical insight files live under:

```text
client/public/insights/<dimension-slug>/insights/*.md
```

Each dimension directory may also contain a `README.md` used as repository-side explanatory material. The current API reads the `insights/` subdirectory for article collection responses. Dimension titles, descriptions, focus areas, and display metadata are maintained in frontend metadata modules rather than being dynamically generated from those README files.

Images referenced by article Markdown are stored under `client/public/images/` and are served as public static assets. Markdown image references use public-root paths such as `/images/...`.

### API boundary

The existing function is:

```text
GET /api/insights/:dimension
```

Implementation:

```text
api/insights/[dimension].js
```

The handler validates the dimension slug, resolves the corresponding `client/public/insights/<slug>/insights` directory, reads Markdown files, orders the files, and returns an array of objects with this shape:

```json
[
  {
    "title": "filename-without-md-extension",
    "category": "dimension-slug",
    "content": "完整 Markdown source as a string"
  }
]
```

The `content` value is Markdown source, not pre-rendered HTML. The frontend is responsible for rendering it. The endpoint is dimension-scoped; it is not an individual-article endpoint.

### Frontend boundary

The React application owns:

- page routing;
- dimension directory and overview presentation;
- collection loading and session-memory caching;
- article list filtering;
- global keyword search orchestration;
- article selection and reader state;
- Markdown component mapping;
- image viewer interactions;
- responsive layout and motion.

### Hosting boundary

Vercel serves the built Vite application and executes the existing serverless function. The root Vercel configuration is responsible for the build/output settings, API route mapping, and inclusion of Markdown files in the function bundle.

## 4. Runtime architecture

![Content-to-reader architecture](docs/assets/diagrams/content-to-reader-architecture.svg)

The request lifecycle for a dimension is:

1. The reader opens `/dimension/:name/insights`.
2. `InsightsPage` requests the selected dimension through `loadInsightCollection(name)`.
3. `insightCollections.js` checks its in-memory collection cache and reuses an in-flight request when one exists.
4. If no cached or in-flight collection exists, the frontend requests `/api/insights/:dimension`.
5. The serverless function reads the dimension's Markdown files and returns the collection JSON.
6. The frontend stores the successful collection in memory and updates the page.
7. The reader sees the article list. Selecting an item changes the reader state; it does not call a new article endpoint.
8. The selected article's Markdown is rendered by ReactMarkdown with the page's component mappings and CSS.

## 5. Search architecture

### Global search

`HomeInsightSearch` orchestrates global search. A submitted query causes the frontend to request the twelve dimension collections using the same `loadInsightCollection` function. The collection cache prevents repeated successful retrieval within the current application session and shares requests already in progress.

The search then matches the query against article titles, dimension identifiers/display names, and Markdown text. The search is literal and case-insensitive. It does not use semantic retrieval, embeddings, a database, or an external search provider.

### Local search

The Insights page filters the currently loaded dimension collection. It does not request other dimensions. The distinction is intentional: Home provides cross-dimension discovery, while the Insights page provides within-dimension narrowing.

## 6. Frontend route architecture

| Route | Page / purpose |
|---|---|
| `/` | Home discovery directory and global search. |
| `/dimensions` | Secondary dimension switcher. |
| `/dimension/:name` | Dimension overview. |
| `/dimension/:name/insights` | Dimension archive and selected article reader. |
| `/why-this-exists` | Publication philosophy. |
| `/how-to-use-insights` | Reading guide. |

`App.jsx` defines the routes. React Router provides navigation and route state. The application also keys the route wrapper by pathname so a pathname change receives a fresh page subtree. Query-only changes do not represent a different pathname.

## 7. Key frontend modules

| Module | Responsibility |
|---|---|
| `client/src/App.jsx` | Router, route declarations, shared application composition, app-mounted notification. |
| `client/src/pages/Home.jsx` | Publication introduction, dimension directory, global search placement. |
| `client/src/pages/DimensionsPage.jsx` | Secondary dimension switcher and current-dimension state. |
| `client/src/pages/DimensionPage.jsx` | Dimension overview, context, View Insights and Switch Dimension actions. |
| `client/src/pages/InsightsPage.jsx` | Collection loading, local search, article list, selected reader, section navigation and image viewer. |
| `client/src/components/HomeInsightSearch.jsx` | Submit-driven cross-dimension search and result navigation. |
| `client/src/insightCollections.js` | Existing API retrieval, in-flight request sharing and successful collection cache. |
| `client/src/insightSearch.js` | Literal keyword matching, title/date formatting and excerpts. |
| `client/src/dimensionInfo.js` | Human-readable dimension titles and overview copy. |
| `client/src/dimensionMeta.js` | Dimension ordering and compact display metadata. |
| `client/src/components/SiteChrome.jsx` | Shared header, footer and mobile navigation. |
| `client/src/components/EngineeringCursor.jsx` | Fine-pointer paper-plane cursor enhancement. |
| `client/src/startup.js` | Startup splash lifecycle and app-readiness notification. |

## 8. Explicit non-goals and protected boundaries

The current architecture does not include:

- a database for insight content;
- a CMS or WYSIWYG authoring interface;
- a second content backend;
- a dedicated search server or search API;
- one API endpoint per article;
- AI or semantic search;
- a client-side replacement for the serverless content endpoint.

A frontend enhancement must not silently introduce one of these. If a proposed feature cannot be implemented within the existing architecture, document the limitation and obtain an explicit architecture decision before changing the boundary.

## 9. Operational constraints

- Dimension slugs must match the directory names and frontend metadata keys.
- The API must validate slugs before filesystem resolution.
- Markdown files must be included in the deployed serverless function bundle.
- Public image references must resolve to files under `client/public/`.
- The root Vercel project configuration must remain aligned with the repository's build layout.
- The API response contract must remain consistent with the frontend collection loader.

## 10. Change discipline

When changing this system, identify which boundary is affected: content, API, frontend state, rendering, or deployment. Prefer the smallest change that solves the user-facing requirement. Update the relevant diagram and documentation when the change alters a route, response contract, content location, or lifecycle.
