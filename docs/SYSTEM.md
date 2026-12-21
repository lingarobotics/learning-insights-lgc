# System — Runtime Behaviour

**Documentation baseline: v2.0.0**

## 1. Overview

Learn With Linga is a client-rendered React application backed by one dimension-scoped serverless content endpoint. The application reads Markdown collections, manages browsing and reader state in the frontend, and renders article content through ReactMarkdown.

The system is intentionally not a database-backed content platform. Markdown files are the canonical article source, and the existing API is the retrieval boundary.

## 2. Startup lifecycle

The frontend entry point is `client/src/main.jsx`. It invokes the startup splash lifecycle before mounting the React application. The React tree is then mounted through the application entry point, and `App.jsx` reports that the application has mounted.

`client/src/startup.js` coordinates the splash presentation and readiness signals. The splash is a startup experience; route navigation is handled by React Router and should not restart the application startup lifecycle.

The startup screen should be understood as a presentation around application initialization. It does not mean all twelve insight collections have been downloaded. Collections are retrieved when a dimension page needs them or when the reader submits a Home global search.

## 3. Application composition

`App.jsx` creates the BrowserRouter and declares the supported routes. It composes the shared cursor enhancement and the route content. The route wrapper uses the current pathname as its key, so a pathname change creates a new route subtree.

The shared site chrome is implemented in `SiteChrome.jsx` and provides consistent header, footer and responsive navigation. Page-level components own the content and actions specific to their route.

## 4. Content collection request

The existing endpoint is:

```text
GET /api/insights/:dimension
```

For a request such as `/api/insights/dsa`, the API handler:

1. reads the route parameter;
2. validates the dimension slug;
3. resolves `client/public/insights/dsa/insights` from the project root;
4. discovers Markdown files in that directory;
5. orders the files;
6. reads each file as text;
7. returns the collection as JSON.

Each response item contains `title`, `category`, and `content`. The content remains Markdown source.

## 5. Frontend collection loading and cache

`insightCollections.js` exposes `loadInsightCollection(name)`.

Its responsibilities are:

- request the existing dimension endpoint;
- share an in-flight request for the same dimension;
- retain successful collections in an in-memory Map for the current application session;
- remove failed requests from the cache so a later attempt can retry;
- return the parsed collection to the page or search component.

This is frontend memory caching. It is not persistent storage and does not create a new backend cache service.

## 6. Page loading behaviour

### Dimension overview

The dimension overview uses frontend metadata to present the selected dimension. It does not need to retrieve the full article collection merely to show the overview.

### Insights page

The Insights page requests the collection for the route dimension. It manages loading, error/empty states, local search, selected article, reader state and image viewer state.

### Home global search

Home global search is explicitly initiated by the reader. It requests all twelve dimension collections through the same loader. The cache means a previously successful collection can be reused. Partial failures can be represented separately from successful dimension results.

## 7. Article selection and reading

An article is selected from the dimension collection already held by the frontend. The selected item is passed to the Markdown reader. A Home search result can pass the selected article through React Router location state so the reader can open the matching article after navigation.

There is no `GET /api/insights/:dimension/:article` endpoint in the current design. The selected article does not require a separate network request.

## 8. Search behaviour

The search helpers in `insightSearch.js` implement literal keyword matching and related formatting helpers. Matching is case-insensitive. The Home component uses the helpers across loaded dimension collections. The Insights page uses them against the current collection.

Search should be described as keyword search. It is not semantic, vector, fuzzy, or AI search.

## 9. Runtime failure boundaries

Failures can occur at different layers:

| Layer | Example | First place to inspect |
|---|---|---|
| Content | Missing Markdown file or incorrect image path | Dimension directory and Markdown source |
| API | Invalid slug, missing bundled content, filesystem read error | Serverless function logs and API response |
| Network | Failed request or unavailable function | Browser Network panel and deployed function logs |
| Frontend state | Loading state not cleared or stale selected article | Owning React page and effects |
| Markdown rendering | Unexpected HTML structure or missing feature support | ReactMarkdown configuration and component mappings |
| Styling | Content exists but is clipped or invisible | DOM and computed CSS |
| Deployment | Incorrect output or API routing | Root Vercel configuration and build logs |

## 10. Runtime invariants

- The Markdown collection remains the source of truth.
- The existing API remains dimension-scoped.
- The frontend selects articles from the loaded collection.
- Home global search uses the same collection loader.
- Insights local search does not fetch other dimensions.
- The startup splash does not imply all content has been fetched.
- Public image assets are served independently of the Markdown API response.
