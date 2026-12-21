import { useParams, Link } from "react-router-dom";
import { useCallback, useEffect, useLayoutEffect, useMemo, useState, useRef } from "react";
import ReactMarkdown from "react-markdown";

import PageShell from "../components/SiteChrome";
import {
  containsKeyword,
  keywordExcerpt,
  markdownToPlainText,
  splitByKeyword,
} from "../insightSearch";

function InsightSearch({ value, onChange, matchCount, total }) {
  const status =
    matchCount === null
      ? ""
      : `${matchCount} of ${total} ${total === 1 ? "insight" : "insights"} matched`;

  return (
    <div className="lwl-search" role="search">
      <label className="lwl-search-label" htmlFor="lwl-insight-search">
        Search insights
      </label>
      <div className="lwl-search-field">
        <input
          id="lwl-insight-search"
          type="search"
          className="lwl-search-input"
          value={value}
          placeholder="Title, dimension or article text"
          autoComplete="off"
          spellCheck={false}
          aria-describedby="lwl-insight-search-status"
          onChange={(event) => onChange(event.target.value)}
        />
        {value !== "" && (
          <button
            type="button"
            className="lwl-btn lwl-btn-secondary lwl-btn-sm"
            onClick={() => onChange("")}
          >
            Clear search
          </button>
        )}
      </div>
      <p id="lwl-insight-search-status" className="lwl-search-status" role="status">
        {status}
      </p>
    </div>
  );
}

function InsightImage({ src, alt, onOpen }) {
  const [failed, setFailed] = useState(false);
  const label = alt || "Insight image";

  if (failed) {
    return (
      <span className="lwl-img-fallback" role="note">
        <strong>Image unavailable</strong>
        <span>{label}</span>
        <code>{src}</code>
      </span>
    );
  }

  return (
    <span className="lwl-figure">
      <button
        type="button"
        className="lwl-figure-btn"
        aria-label={`Enlarge image: ${label}`}
        onClick={(event) => onOpen({ src, alt: label }, event.currentTarget)}
      >
        <img
          src={src}
          alt={label}
          className="insight-image"
          loading="lazy"
          onError={() => {
            console.error("Image failed:", src);
            setFailed(true);
          }}
        />
        <span className="lwl-figure-hint" aria-hidden="true">
          Enlarge
        </span>
      </button>
      {alt && (
        <span className="lwl-figcaption" aria-hidden="true">
          {alt}
        </span>
      )}
    </span>
  );
}

function ImageViewer({ image, onClose }) {
  const [actualSize, setActualSize] = useState(false);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll("button, [tabindex='0']")
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      className="lwl-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${image.alt}`}
    >
      <div className="lwl-viewer-bar">
        <p className="lwl-viewer-caption">{image.alt}</p>

        <button
          type="button"
          className="lwl-btn lwl-btn-secondary lwl-btn-sm"
          aria-pressed={actualSize}
          onClick={() => setActualSize((value) => !value)}
        >
          {actualSize ? "Fit to screen" : "Actual size"}
        </button>

        <button
          ref={closeRef}
          type="button"
          className="lwl-btn lwl-btn-primary lwl-btn-sm"
          onClick={onClose}
        >
          Close <span className="lwl-kbd" aria-hidden="true">Esc</span>
        </button>
      </div>

      <div
        className={`lwl-viewer-stage ${actualSize ? "is-actual" : "is-fit"}`}
        tabIndex={0}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="lwl-viewer-img"
          onClick={() => setActualSize((value) => !value)}
        />
      </div>
    </div>
  );
}

function InsightsPage() {
  const { name } = useParams();

  const [insightLoad, setInsightLoad] = useState({
    name,
    loading: true,
    error: "",
    insights: [],
  });
  const isCurrentDimension = insightLoad.name === name;
  const insights = isCurrentDimension ? insightLoad.insights : [];
  const loading = !isCurrentDimension || insightLoad.loading;
  const loadError = isCurrentDimension ? insightLoad.error : "";
  const [selectionState, setSelectionState] = useState({ name, item: null });
  const selected = selectionState.name === name ? selectionState.item : null;
  const [searchState, setSearchState] = useState({ name, query: "" });
  const query = searchState.name === name ? searchState.query : "";
  const [imageViewerState, setImageViewerState] = useState({ name, image: null });
  const zoomImage = imageViewerState.name === name ? imageViewerState.image : null;

  const sectionRefs = useRef([]);
  const progressRef = useRef(null);
  const readerRef = useRef(null);
  const rowRefs = useRef([]);
  const lastOpenedIndex = useRef(null);
  const zoomTrigger = useRef(null);
  const currentDimensionRef = useRef(name);

  // The route key changes synchronously, so clear the old dimension's state before paint.
  /* eslint-disable react-hooks/set-state-in-effect */
  useLayoutEffect(() => {
    if (currentDimensionRef.current === name) return;
    currentDimensionRef.current = name;
    setSelectionState({ name, item: null });
    setImageViewerState({ name, image: null });
    setSearchState({ name, query: "" });
    sectionRefs.current = [];
    rowRefs.current = [];
    lastOpenedIndex.current = null;
    zoomTrigger.current = null;
    window.scrollTo(0, 0);
  }, [name]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Fetch insights
  useEffect(() => {
    let isCurrentRequest = true;

    fetch(`/api/insights/${name}`)
      .then(async (res) => {
        let data;
        try {
          data = await res.json();
        } catch {
          const contentType = res.headers.get("content-type") || "unknown content type";
          throw new Error(
            `The insights API returned ${contentType} instead of JSON (HTTP ${res.status}).`
          );
        }

        if (!res.ok) {
          throw new Error(data.error || `The insights API failed (HTTP ${res.status}).`);
        }

        if (!Array.isArray(data)) {
          throw new Error("The insights API returned an unexpected response.");
        }

        if (isCurrentRequest) {
          setInsightLoad({ name, loading: false, error: "", insights: data });
        }
      })
      .catch((err) => {
        console.error("Failed to load insights:", err);
        if (isCurrentRequest) {
          setInsightLoad({
            name,
            loading: false,
            error: err.message,
            insights: [],
          });
        }
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [name]);

  // Scroll reveal
  useEffect(() => {
    if (!selected) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" }
    );

    sectionRefs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, [selected]);

  // Progress bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (progressRef.current) {
        progressRef.current.style.width = progress + "%";
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Move focus into the reader when an insight opens, and back to its row on close
  useEffect(() => {
    if (selected) {
      window.scrollTo(0, 0);
      readerRef.current?.focus({ preventScroll: true });
    } else if (lastOpenedIndex.current !== null) {
      rowRefs.current[lastOpenedIndex.current]?.focus();
    }
  }, [selected]);

  const openInsight = (item, index) => {
    lastOpenedIndex.current = index;
    setSelectionState({ name, item });
  };

  const openImage = useCallback((image, trigger) => {
    zoomTrigger.current = trigger;
    setImageViewerState({ name, image });
  }, [name]);

  const closeImage = useCallback(() => {
    setImageViewerState({ name, image: null });
    zoomTrigger.current?.focus();
  }, [name]);

  // Convert bare URLs to markdown links
  const linkifyBareUrls = (text) => {
    return text.replace(
      /(?<!\]\()https?:\/\/[^\s\n]+/g,
      (url) => `[${url}](${url})`
    );
  };

  // Split sections
  const getSections = (content) => {
    if (!content) return [];

    return content.split(/(?=\n## )/g);
  };

  // Format date
  const formatDate = (title) => {
    const match = title?.match(/\d{4}-\d{2}-\d{2}/);

    if (!match) return null;

    const [year, month, day] = match[0].split("-");

    return `${day}-${month}-${year}`;
  };

  // Clean title
  const formatTitle = (title) => {
    if (!title) return "";

    return title
      .replace(/^\d{4}-\d{2}-\d{2}-/, "")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const getSectionLabel = (section, idx) => {
    const match = section.match(/^\s*##\s+(.+)$/m);
    if (!match || !/^\s*##\s/.test(section)) {
      return idx === 0 ? "Introduction" : `Section ${idx + 1}`;
    }
    return match[1].replace(/[*_`]/g, "").trim();
  };

  const scrollToSection = (event, idx) => {
    event.currentTarget.closest("details")?.removeAttribute("open");

    const el = sectionRefs.current[idx];
    if (el) {
      el.scrollIntoView({ block: "start" });
      el.focus({ preventScroll: true });
    }
  };

  const dimensionLabel = name.replace(/-/g, " ");
  const plainTexts = insightLoad.insights.map((item) => markdownToPlainText(item.content));
  const updateQuery = (value) => setSearchState({ name, query: value });
  const searchTerm = query.trim();
  const searchResults = searchTerm
    ? insights.reduce((results, item, index) => {
        const title = formatTitle(item.title);
        const inTitle = containsKeyword(title, searchTerm);
        const inDimension =
          containsKeyword(dimensionLabel, searchTerm) || containsKeyword(name, searchTerm);
        const excerpt = keywordExcerpt(plainTexts[index], searchTerm);

        if (!inTitle && !inDimension && !excerpt) return results;

        const where = [
          inTitle && "title",
          inDimension && "dimension",
          excerpt && "article text",
        ].filter(Boolean);

        results.push({ item, index, title, date: formatDate(item.title), excerpt, where });
        return results;
      }, [])
    : null;
  const sections = selected ? getSections(selected.content) : [];
  const selectedIndex = selected ? insights.indexOf(selected) : -1;
  const previousInsight = selectedIndex > 0 ? insights[selectedIndex - 1] : null;
  const nextInsight =
    selectedIndex >= 0 && selectedIndex < insights.length - 1
      ? insights[selectedIndex + 1]
      : null;
  const readingMinutes = selected
    ? Math.max(1, Math.round((selected.content || "").split(/\s+/).length / 200))
    : 0;

  // Stable identity so React does not remount rendered Markdown on every state change
  const markdownComponents = useMemo(() => ({
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="insight-link"
      >
        {children}
      </a>
    ),

    img: (props) => {
      let src = props.src || "";

      if (!src.startsWith("/")) {
        src = "/" + src;
      }

      return <InsightImage src={src} alt={props.alt} onOpen={openImage} />;
    },

    pre: ({ children }) => (
      <pre tabIndex={0} aria-label="Code block">
        {children}
      </pre>
    ),

    table: ({ children }) => (
      <div className="lwl-table-wrap" tabIndex={0} role="region" aria-label="Table">
        <table>{children}</table>
      </div>
    ),
  }), [openImage]);

  return (
    <PageShell className={`lwl-insights ${selected ? "is-reading" : "is-listing"}`}>

      {/* PROGRESS BAR */}
      <div
        ref={progressRef}
        className="lwl-progress"
        aria-hidden="true"
      ></div>

      {/* LIST VIEW */}
      {!selected && (
        <>
          {/* HEADER */}
          <section className="lwl-page-hero lwl-insights-hero">
            <div className="lwl-container">

              <nav className="lwl-crumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link to={`/dimension/${name}`}>{dimensionLabel}</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Insights</span>
              </nav>

              <p className="lwl-label">
                Insight Archive
              </p>

              <h1 className="lwl-page-title lwl-capitalize">
                {dimensionLabel} Insights
              </h1>

              {!loading && !loadError && insights.length > 0 && (
                <p className="lwl-count-line">
                  {insights.length} {insights.length === 1 ? "insight" : "insights"}
                </p>
              )}

              <div className="lwl-hero-actions">
                <Link
                  to={`/dimensions?from=${name}`}
                  className="lwl-btn lwl-btn-secondary lwl-btn-sm"
                >
                  Switch Dimension
                </Link>
              </div>

            </div>
          </section>

          <section className="lwl-archive" aria-label="Insights">
            <div className="lwl-container">

              {loading ? (
                <div className="lwl-status" role="status">
                  <p>Loading insights…</p>
                  <div className="lwl-skeleton" aria-hidden="true">
                    <i /><i /><i /><i />
                  </div>
                </div>
              ) : loadError ? (
                <p className="lwl-status lwl-status-error" role="alert">
                  <strong>Could not load insights</strong>
                  <span>{loadError}</span>
                </p>
              ) : insights.length === 0 ? (
                <p className="lwl-status" role="status">
                  <strong>Nothing here yet</strong>
                  <span>No insights are available for this dimension yet.</span>
                </p>
              ) : (
                <>
                  <InsightSearch
                    value={query}
                    onChange={updateQuery}
                    matchCount={searchResults ? searchResults.length : null}
                    total={insights.length}
                  />

                  {searchResults && searchResults.length === 0 && (
                    <p className="lwl-status" role="status">
                      <strong>No insights match &ldquo;{searchTerm}&rdquo;</strong>
                      <span>Try a different keyword, or clear the search to see the full archive.</span>
                    </p>
                  )}

                  {searchResults && searchResults.length > 0 && (
                    <ol className="lwl-archive-list">
                      {searchResults.map(({ item, index, title, date, excerpt, where }) => (
                        <li key={index}>
                          <button
                            type="button"
                            ref={(el) => (rowRefs.current[index] = el)}
                            className="lwl-archive-row"
                            onClick={() => openInsight(item, index)}
                          >
                            <span className="lwl-archive-no">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="lwl-archive-date">{date || ""}</span>

                            <span className="lwl-archive-title">
                              {title}
                              <span className="lwl-search-where">
                                Matched in {where.join(", ")}
                              </span>
                              {excerpt && (
                                <span className="lwl-search-excerpt">
                                  {excerpt.leading && "… "}
                                  {splitByKeyword(excerpt.text, searchTerm).map((part, partIndex) =>
                                    partIndex % 2 === 1 ? (
                                      <mark key={partIndex}>{part}</mark>
                                    ) : (
                                      part
                                    )
                                  )}
                                  {excerpt.trailing && " …"}
                                </span>
                              )}
                            </span>

                            <span className="lwl-archive-open">
                              Open <span aria-hidden="true">&rarr;</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ol>
                  )}

                  {!searchResults && (
                    <ol className="lwl-archive-list">
                      {insights.map((item, index) => (
                        <li key={index}>
                          <button
                            type="button"
                            ref={(el) => (rowRefs.current[index] = el)}
                            className="lwl-archive-row"
                            onClick={() => openInsight(item, index)}
                          >
                            <span className="lwl-archive-no">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="lwl-archive-date">
                              {formatDate(item.title) || ""}
                            </span>

                            <span className="lwl-archive-title">
                              {formatTitle(item.title)}
                            </span>

                            <span className="lwl-archive-open">
                              Open <span aria-hidden="true">&rarr;</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ol>
                  )}
                </>
              )}


            </div>
          </section>
        </>
      )}

      {/* DETAIL VIEW */}
      {selected && (
        <div className="lwl-container lwl-reader">

          <div className="lwl-reader-top">

            <button
              type="button"
              className="lwl-btn lwl-btn-secondary lwl-btn-sm"
              onClick={() => setSelectionState({ name, item: null })}
            >
              <span aria-hidden="true">&larr;</span> Back To Insights
            </button>

            <p className="lwl-reader-meta">
              <span>{dimensionLabel}</span>
              {formatDate(selected.title) && (
                <span>On {formatDate(selected.title)}</span>
              )}
              <span>{readingMinutes} min read</span>
            </p>

          </div>

          <div className="lwl-reader-grid">

            {/* SECTION INDEX (desktop) */}
            {sections.length > 1 && (
              <aside className="lwl-toc-side" aria-label="Sections in this insight">
                <p className="lwl-label">In this insight</p>
                <ol>
                  {sections.map((section, idx) => (
                    <li key={idx}>
                      <button type="button" onClick={(event) => scrollToSection(event, idx)}>
                        {getSectionLabel(section, idx)}
                      </button>
                    </li>
                  ))}
                </ol>
              </aside>
            )}

            <article
              ref={readerRef}
              tabIndex={-1}
              className="lwl-prose-wrap"
              aria-label={formatTitle(selected.title)}
            >

              {/* SECTION INDEX (mobile) */}
              {sections.length > 1 && (
                <details className="lwl-toc-inline">
                  <summary>In this insight</summary>
                  <ol>
                    {sections.map((section, idx) => (
                      <li key={idx}>
                        <button type="button" onClick={(event) => scrollToSection(event, idx)}>
                          {getSectionLabel(section, idx)}
                        </button>
                      </li>
                    ))}
                  </ol>
                </details>
              )}

              {/* CONTENT */}
              <div className="lwl-prose">

                {sections.map((section, idx) => (
                  <section
                    key={`${selected.title}-${idx}`}
                    ref={(el) => (sectionRefs.current[idx] = el)}
                    tabIndex={-1}
                    className="lwl-section"
                  >
                    <ReactMarkdown components={markdownComponents}>
                      {linkifyBareUrls(section)}
                    </ReactMarkdown>
                  </section>
                ))}

              </div>

              {/* PREV / NEXT */}
              {(previousInsight || nextInsight) && (
                <nav className="lwl-pager" aria-label="More insights">
                  {previousInsight ? (
                    <button
                      type="button"
                      onClick={() => openInsight(previousInsight, selectedIndex - 1)}
                    >
                      <span className="lwl-label">Previous insight</span>
                      <strong>{formatTitle(previousInsight.title)}</strong>
                    </button>
                  ) : (
                    <span />
                  )}

                  {nextInsight ? (
                    <button
                      type="button"
                      className="is-next"
                      onClick={() => openInsight(nextInsight, selectedIndex + 1)}
                    >
                      <span className="lwl-label">Next insight</span>
                      <strong>{formatTitle(nextInsight.title)}</strong>
                    </button>
                  ) : (
                    <span />
                  )}
                </nav>
              )}


            </article>

          </div>

        </div>
      )}

      {/* IMAGE ZOOM */}
      {zoomImage && (
        <ImageViewer image={zoomImage} onClose={closeImage} />
      )}

    </PageShell>
  );
}

export default InsightsPage;
