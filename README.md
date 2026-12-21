# Learn With Linga

**Engineering Insights Platform · Documentation baseline: v2.0.0**

> I learn. I understand. I extract the insight, so you do not waste time.

Learn With Linga is a Markdown-driven engineering insight publication. It preserves the reasoning, evidence, failures, corrections, and system-level realizations that emerge while learning and building. It is designed as an editorial reading experience over a structured collection of Markdown articles, not as a conventional tutorial catalogue, note-taking application, or content-management system.

The platform separates the writing format from the presentation layer: insight authors maintain Markdown files, the existing serverless API exposes a dimension's collection, and the React application presents that collection through a guided browsing and reading experience.

---

## 1. What the platform is for

Learn With Linga exists to preserve the understanding behind technical information. An insight may begin with a programming exercise, a debugging incident, an architectural decision, a deployment failure, or a change in how a concept is understood. The platform records the resulting realization in a form that can be revisited and connected to other engineering dimensions.

The publication emphasizes:

- **Understanding over memorization:** explain why a concept or implementation behaves as it does.
- **Reasoning over isolated answers:** preserve the path from observation to conclusion where it adds value.
- **Evidence over unsupported claims:** use screenshots, code, output, and concrete examples when they help establish the insight.
- **Transfer over repetition:** capture lessons that remain useful beyond the original exercise.
- **Editorial clarity:** make long-form technical material readable without turning every article into a separate hand-built page.

It is not intended to replace official documentation, API references, textbooks, or hands-on engineering work. It is a curated record of learning and engineering thought.

## 2. Current product experience

The current experience is organized around four primary page types and two supporting explanatory pages.

| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Introduces the publication, provides global insight search, and acts as the main directory for all twelve dimensions. |
| Dimensions | `/dimensions` | Provides a secondary dimension-switching interface. It is not the primary discovery directory. |
| Dimension overview | `/dimension/:name` | Explains one dimension and offers the two intended next actions: view its insights or switch dimensions. |
| Insights and reader | `/dimension/:name/insights` | Lists a dimension's articles, supports local search, and opens the selected article in the reading view. |
| Philosophy | `/why-this-exists` | Explains the reason the publication exists. |
| Reading guide | `/how-to-use-insights` | Explains how to navigate and interpret the insight collection. |

The Home page is the primary starting point. Its twelve-dimension table of contents links directly to each dimension overview. There is intentionally no Home navigation action that sends the reader to `/dimensions`; the Dimensions page remains available from the dimension-switching flow.

### Current page references

The following image paths are the **canonical screenshot names for the v2.0.0 documentation set**. Add fresh captures from the current application at these exact paths. The older `home-page-learn-with-linga-v1.png` image documents a previous design and should not be presented as a current v2.0.0 screenshot.

| Page/state | Documentation image path | Capture guidance |
|---|---|---|
| Home | `docs/assets/screenshots/home-page-v2.png` | Full desktop viewport showing hero and the beginning of the dimension directory. |
| Home dimension directory | `docs/assets/screenshots/home-dimension-index-v2.png` | Show all twelve entries if possible, or a clear representative crop. |
| Dimensions switcher | `docs/assets/screenshots/dimensions-page-v2.png` | Capture the secondary switcher, including the current-dimension state when reached from a dimension. |
| Dimension overview | `docs/assets/screenshots/dimension-overview-v2.png` | Include the dimension title, description, and both primary actions. |
| Insights list | `docs/assets/screenshots/insights-list-v2.png` | Capture a populated list and the local search control. |
| Insight reader | `docs/assets/screenshots/insight-reader-v2.png` | Capture a representative article with section navigation and content. |
| Home global search | `docs/assets/screenshots/home-global-search-v2.png` | Show results from more than one dimension. |
| Startup splash | `docs/assets/screenshots/startup-splash-v2.png` | Capture the technical editorial loading screen. |
| Mobile Home | `docs/assets/screenshots/home-mobile-v2.png` | Capture at the project's practical mobile preview size. |

These are documentation targets, not claims that the images are already present. Until current captures are added, do not link an old screenshot under a v2.0.0 caption.

## 3. The twelve dimensions

The publication currently defines twelve dimension identifiers. Their display titles and descriptive metadata are maintained in the frontend metadata files; the identifiers also correspond to the Markdown content directories.

| No. | Dimension | Content directory |
|---:|---|---|
| 01 | Frontend | `client/public/insights/frontend/` |
| 02 | Programming & Software Engineering | `client/public/insights/programming-software-engineering/` |
| 03 | Cloud Concepts | `client/public/insights/cloud-concepts/` |
| 04 | DSA | `client/public/insights/dsa/` |
| 05 | DBMS | `client/public/insights/dbms/` |
| 06 | NoSQL | `client/public/insights/nosql/` |
| 07 | AI & ML | `client/public/insights/ai-ml/` |
| 08 | Projects | `client/public/insights/projects/` |
| 09 | Failures & Fixes | `client/public/insights/failures-and-fixes/` |
| 10 | Professional Communication | `client/public/insights/professional-communication/` |
| 11 | Reasons Behind Thoughts | `client/public/insights/reasons-behind-thoughts/` |
| 12 | Meta Learning | `client/public/insights/meta-learning/` |

The directory slug is an implementation identifier. The display title is editorial metadata. Documentation and links should use the human-readable title while preserving the exact slug in routes and filesystem references.

## 4. System at a glance

The content path is intentionally small:

```text
Markdown files
      ↓
Existing Vercel serverless API
      ↓
JSON collection for one dimension
      ↓
React frontend
      ↓
ReactMarkdown and presentation components
      ↓
Editorial insight list and reader
```

The Markdown files remain the source of truth. The existing endpoint is `GET /api/insights/:dimension`. It reads the selected dimension's Markdown files and returns the complete collection for that dimension. The frontend chooses an article from the fetched collection; it does not request each article through a separate endpoint.

There is no database, CMS, dedicated search service, or separate content backend in this design. Global search reuses the existing dimension endpoint for each of the twelve dimensions only after the reader submits a search. Dimension-level search filters the already-loaded collection in the browser.

See [Architecture](ARCHITECTURE.md), [System Map](SYSTEM_MAP.md), and [UX and Navigation](docs/UX_AND_NAVIGATION.md) for the full explanation.

## 5. Repository map

```text
learning-insights-lgc/
├── api/
│   └── insights/
│       └── [dimension].js       # Existing dimension collection endpoint
├── client/
│   ├── public/
│   │   ├── insights/            # Markdown source content, grouped by dimension
│   │   └── images/              # Public article evidence and editorial images
│   └── src/
│       ├── components/          # Shared page chrome, search, cursor, reveal, etc.
│       ├── pages/               # Home, Dimensions, Dimension, Insights, guides
│       ├── App.jsx              # Browser routes and application shell
│       ├── dimensionInfo.js     # Dimension titles and descriptive metadata
│       ├── dimensionMeta.js     # Dimension ordering metadata
│       ├── insightCollections.js# Per-dimension collection loading/cache
│       ├── insightSearch.js     # Literal keyword matching and excerpts
│       ├── startup.js           # Startup splash lifecycle
│       └── redesign.css         # Editorial interface styles
├── docs/
│   ├── assets/                  # Documentation diagrams and screenshots
│   ├── README.md                # Documentation index
│   ├── UX_AND_NAVIGATION.md     # Page roles, user journeys, navigation rules
│   ├── SYSTEM.md                # Runtime system explanation
│   ├── RENDERING.md             # Markdown-to-interface rendering model
│   ├── CONTENT_MODEL.md         # Content organization and authoring rules
│   ├── DEPLOYMENT.md            # Root Vercel build and API deployment
│   └── DEBUGGING.md             # Historical debugging approach and evidence
├── ARCHITECTURE.md
├── SYSTEM_MAP.md
└── README.md
```

This is a conceptual map of the important files, not an exhaustive listing of every component or asset.

## 6. User journey

The intended discovery journey is:

1. A reader arrives at Home and understands the publication's purpose.
2. The reader may submit a global keyword search, or browse the twelve-dimension directory.
3. Selecting a dimension opens its overview page.
4. The reader chooses **View Insights** to open the dimension's article collection.
5. The reader may filter that collection using its local search.
6. Selecting an article opens the reading view.
7. The reader can navigate between articles, return to the list, or switch to another dimension.

The secondary switching journey is:

1. A reader is on a dimension overview or its insight collection.
2. The reader chooses **Switch Dimension**.
3. `/dimensions?from=:slug` opens the switcher and identifies the current dimension.
4. Selecting another dimension opens that dimension's overview.

The route map and detailed interaction rules are documented in [UX and Navigation](docs/UX_AND_NAVIGATION.md). The visual flow diagrams are in `docs/assets/diagrams/`.

## 7. Search model

### Home global search

Home search is a user-initiated, literal keyword search across the twelve dimensions. Submitting a non-empty query loads the dimension collections through the existing API. Successful collections are cached in frontend memory for the current application session. Requests are shared while in flight, and failed collection loads can be retried.

Matching is case-insensitive and based on literal text. Search considers article titles, dimension names/numbers, and article content. Results identify the dimension and article and provide a matching excerpt. Selecting a result opens the existing Insights route with the selected article supplied through navigation state.

### Dimension-local search

The search field on an Insights page filters only the current dimension's already-loaded collection. It does not trigger global retrieval and does not search other dimensions. It is intended for narrowing the current archive, not replacing Home's global search.

Search is not semantic or AI-powered. There are no embeddings, vector database, external search provider, or dedicated search API.

## 8. Design and interaction principles

The interface follows a technical editorial direction with restrained neo-brutalist structure. It uses strong typographic hierarchy, measured whitespace, clear separators, restrained accents, and content-first layouts. The interface should support long-form technical reading rather than compete with it.

Core principles:

- Keep Home as the primary discovery surface.
- Give every page a clear role and avoid duplicate navigation actions.
- Keep the dimension overview focused on context and the two next actions.
- Keep the insight list optimized for scanning and filtering.
- Keep the reader optimized for sustained reading, code, diagrams, and evidence.
- Preserve browser-addressable routes and ordinary browser history.
- Make interactions keyboard-accessible and provide visible focus states.
- Respect reduced-motion preferences and use native text cursors in editable/selectable content.
- Treat mobile layout as a first-class presentation, not a scaled desktop afterthought.

## 9. Technology and operational boundaries

| Area | Current responsibility |
|---|---|
| React + Vite | Frontend application and production build. |
| React Router | Client-side routes and navigation state. |
| ReactMarkdown | Markdown-to-React rendering. |
| Vercel serverless function | Reads Markdown files and returns one dimension's collection. |
| Vercel deployment | Builds and serves the frontend and routes the existing API function. |
| Markdown | Canonical insight content. |
| Public assets | Images referenced by Markdown and the interface. |

The documentation describes the current implementation. It should not imply that a planned feature, future transition concept, or proposed refactor already exists.

## 10. Documentation map

- [Architecture](ARCHITECTURE.md): architectural boundaries and responsibilities.
- [System Map](SYSTEM_MAP.md): runtime data flow and component relationships.
- [UX and Navigation](docs/UX_AND_NAVIGATION.md): page purposes, navigation model, and user journeys.
- [System](docs/SYSTEM.md): how the running application behaves.
- [Rendering](docs/RENDERING.md): Markdown, sections, images, and reader presentation.
- [Content Model](docs/CONTENT_MODEL.md): dimension folders, article naming, and authoring conventions.
- [Deployment](docs/DEPLOYMENT.md): Vercel build and API routing.
- [Debugging](docs/DEBUGGING.md): historical troubleshooting approach and evidence.

## 11. Documentation maintenance

Update documentation when a route, data contract, content location, major interaction, or deployment boundary changes. Keep screenshots current with the application version they represent. Keep diagrams aligned with implemented behaviour. Label future ideas as proposals rather than current capabilities.

**Platform:** Learn With Linga — Engineering Insights  
**Documentation baseline:** v2.0.0  
**Content source of truth:** Markdown under `client/public/insights/`
