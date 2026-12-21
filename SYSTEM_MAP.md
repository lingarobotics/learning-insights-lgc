# System Map — Learn With Linga

**Documentation baseline: v2.0.0**

## 1. Purpose

This document is a navigational map of the repository and runtime. It answers three practical questions:

- Where does a piece of content or behaviour live?
- Which component or layer is responsible for it?
- How does a reader action travel through the application?

It complements [Architecture](ARCHITECTURE.md), which explains why the boundaries exist, and [UX and Navigation](docs/UX_AND_NAVIGATION.md), which explains the reader journey.

## 2. Runtime system map

![Runtime content flow](docs/assets/diagrams/content-to-reader-architecture.svg)

```text
client/public/insights/<dimension>/insights/*.md
                 │
                 ▼
       api/insights/[dimension].js
                 │
          JSON collection
                 │
                 ▼
 client/src/insightCollections.js
                 │
       React page and state
                 │
                 ▼
 client/src/pages/InsightsPage.jsx
                 │
        ReactMarkdown + mappings
                 │
                 ▼
       Editorial reader interface
```

## 3. Repository responsibility map

| Location | Responsibility | Change it when... |
|---|---|---|
| `api/insights/[dimension].js` | Reads and returns one dimension's Markdown collection. | The existing API's validation, file discovery, ordering or response contract changes intentionally. |
| `client/public/insights/` | Canonical Markdown content, organized by dimension. | An insight is added, revised, renamed or moved. |
| `client/public/images/` | Public image assets referenced by content or UI. | A Markdown image or interface asset is added or replaced. |
| `client/src/pages/` | Route-level page composition and user journeys. | Page purpose, route-level interaction or page state changes. |
| `client/src/components/` | Reusable interface elements. | Shared navigation, search, cursor, reveal or image-viewer behaviour changes. |
| `client/src/dimensionInfo.js` | Dimension display titles and descriptive copy. | A dimension's title, description, focus or expectations change. |
| `client/src/dimensionMeta.js` | Dimension order and compact metadata. | Dimension numbering/order or glyph metadata changes. |
| `client/src/insightCollections.js` | Collection retrieval and frontend memory cache. | Fetch lifecycle or cache semantics change. |
| `client/src/insightSearch.js` | Keyword matching and excerpt helpers. | Matching rules, title/date formatting or excerpt behaviour changes. |
| `client/src/startup.js` | Startup splash lifecycle. | Startup readiness or splash behaviour changes. |
| `client/src/redesign.css` and `client/src/index.css` | Editorial design system and global styling. | Layout, responsive rules, animation or visual tokens change. |
| `vercel.json` | Production build, output, function bundling and route handling. | Hosting or API routing configuration changes. |

## 4. Route map

![Reader navigation journey](docs/assets/diagrams/ux-navigation-flow.svg)

| URL | Page | Main next action |
|---|---|---|
| `/` | Home | Browse a dimension or submit a global search. |
| `/dimensions` | Dimensions switcher | Select a dimension. |
| `/dimension/:name` | Dimension overview | View Insights or Switch Dimension. |
| `/dimension/:name/insights` | Insights list / reader | Search locally, open an article, or switch dimension. |
| `/why-this-exists` | Philosophy | Return to Home or use shared navigation. |
| `/how-to-use-insights` | Reading guide | Return to Home or use shared navigation. |

## 5. Search request map

![Search journey](docs/assets/diagrams/search-flow.svg)

### Home global search

```text
Reader submits query
        ↓
HomeInsightSearch
        ↓
loadInsightCollection() for each dimension
        ↓
GET /api/insights/:dimension (existing endpoint)
        ↓
Cached collections returned to Home search
        ↓
Literal keyword matching
        ↓
Result list and excerpt
        ↓
Navigate to dimension Insights route with article state
```

### Insights local search

```text
Dimension collection already loaded
        ↓
Reader types a local query
        ↓
findInsightMatches(currentCollection, query, dimensionNames)
        ↓
Filtered list, count, excerpt and highlight
```

The local path does not fetch other dimensions. The global path does not run on every keystroke; it runs after submission.

## 6. Page ownership

### Home

`Home.jsx` composes the hero/introduction, global search, twelve-dimension directory, and supporting publication sections. It is the primary discovery page.

### Dimensions

`DimensionsPage.jsx` is a compact secondary switcher. The `from` query parameter identifies the current dimension so the interface can mark it and provide a return action.

### Dimension overview

`DimensionPage.jsx` resolves the route slug against the dimension metadata. It presents the dimension's description and focus information. The two intended actions are View Insights and Switch Dimension.

### Insights list and reader

`InsightsPage.jsx` loads the collection for the route dimension, displays the list, filters it locally, selects an article, and renders the selected Markdown. It also owns the reader's section navigation, reading progress, image viewer, and previous/next article navigation.

## 7. Asset map

- Article evidence and diagrams: `client/public/images/`.
- Markdown content: `client/public/insights/`.
- Documentation diagrams: `docs/assets/diagrams/`.
- Current UI screenshots: `docs/assets/screenshots/`.

Documentation screenshots must represent the current UI version and should not be confused with historical debugging screenshots. Keep the latter in their existing evidence locations.

## 8. How to trace a behaviour

For a user-visible behaviour, follow this sequence:

1. Find the route in `App.jsx`.
2. Identify the owning page under `client/src/pages/`.
3. Follow imported components and helper modules.
4. For content, trace `loadInsightCollection` to the API handler.
5. For rendering, trace the ReactMarkdown component mapping and CSS selectors.
6. For production behaviour, inspect the root `vercel.json` and deployment documentation.

This map is intended to reduce exploratory time without replacing code inspection.
