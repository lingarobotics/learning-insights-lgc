import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import HighlightedText from "./HighlightedText";
import { dimensionInfo } from "../dimensionInfo";
import { dimensionMeta, dimensionOrder } from "../dimensionMeta";
import { loadInsightCollection } from "../insightCollections";
import { dimensionSearchNames, findInsightMatches } from "../insightSearch";

const plural = (count, singular, pluralForm) => (count === 1 ? singular : pluralForm);

function loadAllDimensions() {
  return Promise.allSettled(dimensionOrder.map((slug) => loadInsightCollection(slug))).then(
    (settled) => ({
      collections: Object.fromEntries(
        settled.flatMap((result, index) =>
          result.status === "fulfilled" ? [[dimensionOrder[index], result.value]] : []
        )
      ),
      failed: settled.flatMap((result, index) =>
        result.status === "rejected" ? [dimensionOrder[index]] : []
      ),
    })
  );
}

function HomeInsightSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const submittedTerm = (searchParams.get("q") ?? "").trim();

  const [draft, setDraft] = useState(submittedTerm);
  const [syncedTerm, setSyncedTerm] = useState(submittedTerm);
  const [attempt, setAttempt] = useState(0);
  const [outcome, setOutcome] = useState({ key: null, collections: {}, failed: [] });

  // Keep the input in step with the URL when Back or Forward changes the query
  if (submittedTerm !== syncedTerm) {
    setSyncedTerm(submittedTerm);
    setDraft(submittedTerm);
  }

  const requestKey = `${submittedTerm}#${attempt}`;

  useEffect(() => {
    if (!submittedTerm) return undefined;

    let active = true;
    loadAllDimensions().then((next) => {
      if (active) setOutcome({ key: requestKey, ...next });
    });

    return () => {
      active = false;
    };
  }, [submittedTerm, requestKey]);

  const isReady = Boolean(submittedTerm) && outcome.key === requestKey;
  const isLoading = Boolean(submittedTerm) && !isReady;
  const failed = isReady ? outcome.failed : [];
  const matches = isReady
    ? dimensionOrder.flatMap((slug) =>
        findInsightMatches(
          outcome.collections[slug] ?? [],
          submittedTerm,
          dimensionSearchNames(slug)
        ).map((match) => ({ slug, ...match }))
      )
    : [];
  const matchedDimensionCount = new Set(matches.map((match) => match.slug)).size;

  let status;
  if (!submittedTerm) {
    status = "Press Search to look through all twelve dimensions.";
  } else if (isLoading) {
    status = "Searching all twelve dimensions…";
  } else if (matches.length > 0) {
    status = `${matches.length} ${plural(matches.length, "result", "results")} across ${matchedDimensionCount} ${plural(matchedDimensionCount, "dimension", "dimensions")}`;
  } else if (failed.length === dimensionOrder.length) {
    status = "No results to show until the search can reach the insights.";
  } else {
    status = `No insights match “${submittedTerm}”${failed.length > 0 ? " in the dimensions that loaded" : ""}.`;
  }

  const submit = (event) => {
    event.preventDefault();
    const term = draft.trim();
    setSearchParams(term ? { q: term } : {});
  };

  const clear = () => {
    setDraft("");
    setSearchParams({});
  };

  return (
    <div className="lwl-search">
      <form role="search" onSubmit={submit}>
        <label className="lwl-search-label" htmlFor="lwl-home-search">
          Search all insights
        </label>
        <div className="lwl-search-field">
          <input
            id="lwl-home-search"
            type="search"
            className="lwl-search-input"
            value={draft}
            placeholder="Title, dimension or article text"
            autoComplete="off"
            spellCheck={false}
            aria-describedby="lwl-home-search-status"
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit" className="lwl-btn lwl-btn-primary lwl-btn-sm">
            Search
          </button>
          {(submittedTerm || draft) && (
            <button
              type="button"
              className="lwl-btn lwl-btn-secondary lwl-btn-sm"
              onClick={clear}
            >
              Clear search
            </button>
          )}
        </div>
      </form>

      <p id="lwl-home-search-status" className="lwl-search-status" role="status">
        {status}
      </p>

      {isLoading && (
        <div className="lwl-skeleton" aria-hidden="true">
          <i /><i /><i />
        </div>
      )}

      {failed.length > 0 && (
        <div className="lwl-status lwl-status-error" role="alert">
          <strong>
            {failed.length === dimensionOrder.length
              ? "Search is unavailable right now"
              : `${failed.length} ${plural(failed.length, "dimension", "dimensions")} could not be searched`}
          </strong>
          <span>
            {failed.map((slug) => dimensionInfo[slug].title).join(", ")}.
            {matches.length > 0 ? " Results may be incomplete." : " Check your connection and try again."}
          </span>
          <button
            type="button"
            className="lwl-btn lwl-btn-secondary lwl-btn-sm lwl-search-retry"
            onClick={() => setAttempt((value) => value + 1)}
          >
            Retry search
          </button>
        </div>
      )}

      {matches.length > 0 && (
        <ol className="lwl-search-match-list">
          {matches.map(({ slug, item, index, title, date, excerpt, where }) => (
            <li key={`${slug}-${index}`}>
              <Link
                to={`/dimension/${slug}/insights`}
                state={{ article: item.title }}
                className="lwl-search-match"
              >
                <span className="lwl-search-match-meta">
                  <span className="lwl-search-match-dimension">
                    Dimension {dimensionMeta[slug].no} · {dimensionInfo[slug].title}
                  </span>
                  {date && <span className="lwl-search-match-date">{date}</span>}
                </span>

                <span className="lwl-search-match-title">
                  <HighlightedText text={title} term={submittedTerm} />
                </span>

                <span className="lwl-search-where">Matched in {where.join(", ")}</span>

                {excerpt && (
                  <span className="lwl-search-excerpt">
                    {excerpt.leading && "… "}
                    <HighlightedText text={excerpt.text} term={submittedTerm} />
                    {excerpt.trailing && " …"}
                  </span>
                )}

                <span className="lwl-search-match-open">
                  Open insight <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default HomeInsightSearch;
