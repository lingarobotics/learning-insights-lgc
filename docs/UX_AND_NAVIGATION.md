# UX and Navigation — Learn With Linga

**Product baseline: v2.0.0**

## 1. Purpose of this document

This document records the intended user experience and the reasoning behind the page hierarchy. It is the reference for understanding where a reader starts, how they discover a dimension, how they reach an article, and how they move between dimensions without encountering duplicate or competing navigation actions.

The interface is a technical editorial publication. Its navigation should make the content easy to discover while allowing the article itself to remain the centre of attention.

## 2. UX principles

### 2.1 One primary discovery surface

Home is the main entry point and directory. It introduces the publication and exposes all twelve dimensions in one table of contents. A reader should not need to visit a separate directory page before discovering the available dimensions.

### 2.2 Separate discovery from switching

The Home directory is for initial exploration. The Dimensions page is a secondary utility for switching from one dimension to another. These pages may both list dimensions, but they serve different moments in the journey and should not compete as duplicate destinations.

### 2.3 One page, one clear role

- Home introduces and helps discover.
- Dimensions switches context.
- Dimension overview explains the selected dimension and presents the next actions.
- Insights lists and filters articles.
- Reader presents one selected article for sustained reading.

### 2.4 Avoid duplicate actions

A page should not repeat the same navigation action in multiple places without a clear reason. In particular, the dimension overview has one View Insights action and one Switch Dimension action. The interface avoids redundant bottom-of-page navigation that competes with the primary controls.

### 2.5 Preserve orientation

Breadcrumbs, dimension labels, current-dimension indication, and clear action labels help readers understand where they are. Browser Back and Forward should remain useful and routes should be directly addressable.

## 3. Page roles and composition

## 3.1 Home — primary discovery directory

**Route:** `/`  
**Implementation:** `client/src/pages/Home.jsx`

Home is the first page and the main directory for the publication.

Its content hierarchy is:

1. Publication identity and concise explanation.
2. Hero-level introduction and primary in-page action to the dimension index.
3. Global insight search.
4. Twelve-dimension table of contents.
5. Supporting editorial sections, including the publication philosophy and connected-platform context.

The dimension index links directly to `/dimension/:name`. It does not route readers through `/dimensions` first. The global search is placed within the dimension-index area so both discovery methods are available in the same context.

**Why this matters:** a reader can either browse by subject or search across the publication without learning an additional navigation layer.

### Home screenshot reference

`docs/assets/screenshots/home-page-v2.png`  
`docs/assets/screenshots/home-dimension-index-v2.png`

## 3.2 Dimensions — secondary switcher

**Route:** `/dimensions`  
**Implementation:** `client/src/pages/DimensionsPage.jsx`

The Dimensions page is not the primary landing directory. It is a focused switcher used when a reader is already inside a dimension and wants to move to another.

When reached with a `from` query parameter, for example:

```text
/dimensions?from=dsa
```

the page identifies the current dimension, marks it as such, and offers a return action. Other dimensions provide an action to open their overview pages.

The page should remain compact and task-oriented. It should not reintroduce a Home-level hero or become a second full discovery landing page.

### Dimensions screenshot reference

`docs/assets/screenshots/dimensions-page-v2.png`

## 3.3 Dimension overview — context and next action

**Route:** `/dimension/:name`  
**Implementation:** `client/src/pages/DimensionPage.jsx`

The dimension overview gives the reader context before entering its archive. It uses the dimension metadata to present:

- dimension number and title;
- description and focus;
- what the reader can expect from the dimension;
- the dimension's stated mindset or framing;
- the two next actions.

The two actions are deliberately distinct:

1. **View Insights** opens `/dimension/:name/insights`.
2. **Switch Dimension** opens `/dimensions?from=:name`.

This avoids adding multiple equivalent routes or a previous/next dimension navigation system to the overview.

### Dimension overview screenshot reference

`docs/assets/screenshots/dimension-overview-v2.png`

## 3.4 Insights — archive and reader

**Route:** `/dimension/:name/insights`  
**Implementation:** `client/src/pages/InsightsPage.jsx`

The Insights page has two presentation states within the same route:

### Archive/list state

- Shows the current dimension's available articles.
- Provides local search over that dimension's loaded collection.
- Displays result count and a useful excerpt for matching articles.
- Shows article title and date information derived from the existing filename convention.
- Allows a reader to open an article.
- Provides a route back to the dimension overview and a Switch Dimension action.

### Reader state

- Renders the selected article's Markdown.
- Provides section navigation for long articles.
- Shows reading progress.
- Supports previous/next article navigation where available.
- Provides a return action to the insight list.
- Supports image enlargement through the image viewer.

The reader is not a separate article API resource. The selected article comes from the already-loaded dimension collection or from the navigation state passed by Home global search.

### Insights and reader screenshot references

`docs/assets/screenshots/insights-list-v2.png`  
`docs/assets/screenshots/insight-reader-v2.png`

## 3.5 Supporting pages

### Philosophy

**Route:** `/why-this-exists`  
Explains the purpose and reasoning behind the publication. It is explanatory content, not another dimension directory.

### Reading guide

**Route:** `/how-to-use-insights`  
Explains how to navigate and interpret the publication. It should remain accessible through the shared site navigation and any explicit Reading Guide entry point.

## 4. Primary user journey

![Primary navigation flow](assets/diagrams/ux-navigation-flow.svg)

The main journey is:

1. Arrive at Home.
2. Browse the twelve-dimension index.
3. Select a dimension.
4. Read the dimension overview.
5. Choose View Insights.
6. Browse or locally search the collection.
7. Open an article.
8. Read, navigate sections, inspect images, or move to another article.

A reader may return to the list or switch dimensions at the relevant level. The flow does not require a separate Dimensions page between Home and the selected dimension.

## 5. Dimension-switching journey

The secondary journey is:

1. Reader is viewing a dimension overview or its Insights page.
2. Reader selects Switch Dimension.
3. The application opens `/dimensions?from=<current-slug>`.
4. The switcher marks the current dimension and offers a return action.
5. Reader selects another dimension.
6. The selected dimension overview opens.

The `from` query parameter carries context for the switcher. It does not create a new dimension or change the content API.

## 6. Search journeys

![Search flow](assets/diagrams/search-flow.svg)

### 6.1 Home global search

Home search is cross-dimensional and submit-driven.

1. Reader enters a keyword or phrase.
2. Reader submits Search.
3. The frontend loads the twelve dimension collections through the existing endpoint, reusing cached or in-flight collections where available.
4. Search matches title, dimension metadata, and article text using literal case-insensitive matching.
5. Results identify their dimension and article and show a matching excerpt.
6. Selecting a result navigates to the corresponding Insights route and supplies the selected article through navigation state.

The query is reflected in the URL search parameters so the Home search state can participate in browser navigation. Global search does not issue a request for every keystroke.

### 6.2 Insights local search

1. The current dimension collection is loaded.
2. Reader types in the local search field.
3. The frontend filters the in-memory collection.
4. The interface updates the result count and matching article rows.
5. Clearing the field restores the complete current-dimension list.

Local search does not fetch other dimensions. It does not call a search endpoint.

## 7. Reader interaction model

The reader is designed for long-form technical content. It may contain headings, paragraphs, lists, code examples, tables where parser support is configured, and images.

Interaction expectations include:

- section navigation should take the reader to the corresponding article section;
- reading progress should reflect scroll position rather than pretend to measure comprehension;
- code should remain selectable and readable;
- images should have useful alternative text and an accessible enlargement control;
- the image viewer should support keyboard dismissal and return focus to its trigger;
- previous/next navigation should remain within the current dimension's collection;
- returning to the list should be an explicit, understandable action.

## 8. Browser navigation and route state

The application uses React Router. Routes are intended to be directly addressable and browser Back/Forward should navigate between route states.

The route wrapper is keyed by pathname, so changing the pathname creates a fresh page subtree. This also resets page-local state when moving between different path routes. Query-string changes on the same pathname do not necessarily remount the route subtree.

The selected article is component state within the Insights route. A Home search result can initialize that selected article through router navigation state. The reader/list toggle itself is not a distinct article URL or individual article endpoint.

## 9. Shared navigation and site chrome

The shared site chrome provides consistent branding and links to the primary explanatory pages. The header and footer should not add a Dimensions link that competes with the Home directory and the context-aware Switch Dimension action.

On narrow screens, navigation is presented through the responsive menu. The menu button exposes its expanded state and controls the menu region. Navigation should remain usable with keyboard interaction.

## 10. Visual language

The current direction is a technical editorial journal with restrained neo-brutalist structure:

- clear typographic hierarchy;
- structured grids and alignment;
- visible but restrained rules and separators;
- controlled accent colours;
- deliberate whitespace;
- content-led composition;
- subtle motion that supports orientation rather than distracting from reading.

The paper-plane cursor is an enhancement for fine-pointer environments. It must not replace native text-selection or input cursors. Touch and reduced-motion environments should retain a straightforward interaction model.

The startup splash belongs to application startup. It should not replay on every route transition. Its visual identity should align with the publication rather than introduce a disconnected loading aesthetic.

## 11. Responsive and accessibility expectations

- Layouts should adapt to desktop, laptop, tablet and mobile widths.
- No page should require horizontal scrolling for ordinary content.
- Controls should be semantic and keyboard reachable.
- Focus states should remain visible.
- Images need meaningful alternative text when they convey content.
- Dialogs should expose dialog semantics and manage keyboard focus.
- Reduced-motion preferences should suppress non-essential motion.
- The custom cursor should be limited to fine-pointer devices and must not interfere with clicks, selection, or form controls.

These are product expectations. A documentation statement is not a substitute for a recorded accessibility audit or real-device verification.

## 12. Deferred concepts

A shared futuristic split-panel portal transition for page-to-page navigation has been discussed as a future design direction. It is not part of the current v2.0.0 implementation described here. Do not document it as an existing interaction until it is implemented and verified.

## 13. UX change checklist

Before changing a page or route, ask:

1. Does the change preserve the page's single clear purpose?
2. Does it introduce a duplicate action?
3. Does it preserve the Home-first discovery model?
4. Does it keep the Dimensions page as a secondary switcher?
5. Does it preserve the two-action dimension overview?
6. Does it keep global and local search responsibilities separate?
7. Does it preserve direct routes and browser history?
8. Does it work at mobile widths and with keyboard/reduced-motion settings?
9. Have the diagrams and current screenshots been updated if the user journey changed?
