# Project Insight — Cursor Interaction & Search Evolution

---

## 1. Context

Learn With Linga is organized around multiple learning dimensions, with each dimension containing its own insights.

As the platform evolved, I wanted users to discover content without having to understand the entire content structure first.

Two interaction areas became important:

- A recognizable cursor interaction.
- Search that supports both focused and cross-dimension discovery.

The goal was to make exploration easier without introducing unnecessary complexity.

---

## 2. A Custom Cursor

I explored a custom cursor based on an origami paper plane.

The paper plane represented movement and exploration, which aligned with the idea of navigating through different dimensions and insights.

The cursor was intended to add a recognizable interaction detail while remaining secondary to the reading experience.

A custom cursor still needs to respect usability.

It should not:

- Obstruct text.
- Become difficult to see against different backgrounds.
- Distract users while reading.
- interfere with normal interactive elements.

> Interaction design should reinforce the experience, not compete with the content.

---

## 3. The Initial Search Experience

Initially, search was available within an individual Insights page.

The search operated on the collection belonging to the currently selected dimension.

The flow was:

1. Open a dimension.
2. Navigate to its Insights page.
3. Load that dimension's insight collection.
4. Enter a keyword.
5. Filter the available insights.
6. Open a matching article.

This was useful when users already knew which dimension they wanted to explore.

However, it created a limitation.

What if a user knew the topic but did not know which dimension contained it?

---

## 4. The Limitation

With dimension-level search, users might need to visit multiple dimensions and repeat the same search.

The search itself worked, but the discovery process required extra navigation.

I identified two different search intentions:

**Local search:** Find something inside the current dimension.

**Global search:** Find something across the platform without selecting a dimension first.

I did not want to remove local search. It remained useful for focused exploration.

Instead, I introduced the idea of Home-level global search.

> Search scope should reflect the user's intention.

---

## 5. Global Search from Home

The Home page could support users who knew what they wanted to find but did not know where the insight belonged.

The global search experience was designed to:

- Search across the available dimensions.
- Match keywords against insight content.
- Show the article title.
- Identify the associated dimension.
- Display article metadata.
- Provide a relevant content excerpt.
- Allow the user to open the matching insight.

### Example: Searching for "loop"

![Searching for the word loop with a relevant article, metadata, and cursor animation](/images/development-and-debugging-screenshots/in-this-screenshot-I-shown-searching-word-'loop'-and-relevent-article-with-metadata-and-also-has-mouse-cursor-animation-snap.png)

The screenshot shows a search for the keyword **loop**, with a matching article and its metadata. It also captures the custom cursor interaction.

The result provides context before the user opens the article.

---

## 6. Reusing the Existing Content Mechanism

The platform already exposed insight collections through a dimension-scoped API:

`GET /api/insights/:dimension`

Instead of introducing a separate search backend, the global search could build on the existing collection-loading mechanism.

Conceptually:

1. The user submits a query on Home.
2. The application loads the required dimension collections.
3. The collections are used for the global search.
4. The keyword is matched against available insight content.
5. Matching results are displayed with their dimension and metadata.
6. The user selects a result.
7. The existing article-reading flow is reused.

This kept search connected to the existing content architecture.

> A new feature does not automatically require a new backend service.

---

## 7. Local Search vs Global Search

| Aspect | Insights Search | Home Search |
|---|---|---|
| Location | Insights page | Home page |
| Scope | Current dimension | Available dimensions |
| Purpose | Focused discovery | Cross-dimension discovery |
| Entry point | Inside a selected dimension | Before selecting a dimension |
| Result | Matching insight | Matching insight with dimension context |

Both experiences serve different user intentions.

Keeping them separate avoids making the local search unnecessarily broad while allowing Home to act as a discovery point.

---

## 8. Keyword Search, Not Semantic Search

The search mechanism is keyword-based.

It matches terms against the available insight content.

It does not use:

- Vector embeddings.
- Similarity search.
- A language model to interpret queries.
- AI-generated relevance ranking.

This distinction matters because the feature should be described according to what it actually does.

For this requirement, keyword matching builds on the existing content structure without introducing additional search infrastructure.

> Not every search problem requires an AI search engine.

---

## 9. Reusing the Reading Experience

Search is responsible for discovery. The existing Insights experience is responsible for reading.

When a user selects a result, the platform should reuse its established article navigation and rendering flow.

This avoids maintaining a separate reading implementation just for search results.

The responsibilities remain clear:

- Search finds content.
- Navigation identifies the selected insight.
- The reading interface presents the article.

---

## 10. What I Learned

This work made me consider more than the search input itself.

I had to think about:

- Search scope.
- Content organization.
- Collection loading.
- Reusing existing data.
- Result context.
- Navigation consistency.
- The difference between keyword and semantic search.
- The usability impact of custom interactions.

The cursor and search features are different technically, but both contribute to the same broader goal: making the platform easier to explore.

---

## Final Thought

A cursor is not just a pointer.

A search bar is not just an input field.

Both are interactions that shape how users experience a platform.

The important question is not how many interactions an application has.

It is whether each interaction has a clear purpose.

> Good engineering connects user intention to the right system behaviour without adding unnecessary complexity.

---

## Author

**Ramalingam Jayavelu**

Portfolio: [linga.engineer](https://linga.engineer)  
GitHub: [github.linga.engineer](https://github.linga.engineer)  
LinkedIn: [linkedin.linga.engineer](https://linkedin.linga.engineer)  
LeetCode: [leetcode.linga.engineer](https://leetcode.linga.engineer)  
Blogs: [blogs.linga.engineer](https://blogs.linga.engineer)  
Email: [contact@linga.engineer](mailto:contact@linga.engineer)
