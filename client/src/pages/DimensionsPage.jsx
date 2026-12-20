import { Link, useSearchParams } from "react-router-dom";

import PageShell from "../components/SiteChrome";
import Reveal from "../components/Reveal";
import { dimensionMeta, dimensionOrder } from "../dimensionMeta";
import { dimensionInfo } from "../dimensionInfo";

function DimensionsPage() {
  const [searchParams] = useSearchParams();
  const currentSlug = searchParams.get("from");
  const currentDimension = dimensionOrder.includes(currentSlug)
    ? dimensionInfo[currentSlug]
    : null;

  return (
    <PageShell className="lwl-dimensions">

      {/* HERO */}
      <section className="lwl-page-hero">
        <div className="lwl-container lwl-page-hero-grid">

          <div>
            <nav className="lwl-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Dimensions</span>
            </nav>

            <p className="lwl-label">
              Engineering Dimensions
            </p>

            <h1 className="lwl-page-title">
              Choose a dimension
              <br />
              to explore next.
            </h1>
          </div>

          <div className="lwl-page-hero-aside">
            <p className="lwl-lede">
              Every insight is organized by the engineering perspective
              it strengthens. Select a dimension to open its overview.
            </p>

            {currentDimension && (
              <p className="lwl-current-note">
                Currently viewing <strong>{currentDimension.title}</strong>.
                It is marked below.
              </p>
            )}

            <p className="lwl-count" aria-label={`${dimensionOrder.length} dimensions`}>
              <strong>{dimensionOrder.length}</strong>
              <span>dimensions</span>
            </p>
          </div>

        </div>
      </section>

      {/* DIMENSION SHEET */}
      <section className="lwl-sheet-section" aria-label="All dimensions">
        <div className="lwl-container">

          <ul className="lwl-sheet">

            {dimensionOrder.map((slug, index) => {
              const info = dimensionInfo[slug];
              const isCurrent = slug === currentSlug;

              return (
                <Reveal
                  as="li"
                  key={slug}
                  className={`lwl-tile ${isCurrent ? "is-current" : ""}`}
                  delay={(index % 3) * 70}
                >

                  <div className="lwl-tile-top">
                    <span className="lwl-tile-no">
                      DIMENSION {dimensionMeta[slug].no}
                    </span>
                    <span className="lwl-tile-glyph" aria-hidden="true">
                      {dimensionMeta[slug].glyph}
                    </span>
                  </div>

                  <h2>{info.title}</h2>

                  <p>{info.desc}</p>

                  {isCurrent && (
                    <p className="lwl-tile-badge">Current dimension</p>
                  )}

                  <Link
                    to={`/dimension/${slug}`}
                    className="lwl-tile-link"
                    aria-label={`${isCurrent ? "Return to" : "Open"} dimension: ${info.title}`}
                  >
                    {isCurrent ? "Return to dimension" : "Open dimension"}{" "}
                    <span aria-hidden="true">&rarr;</span>
                  </Link>

                </Reveal>
              );
            })}

          </ul>

        </div>
      </section>

      {/* FOOTNOTE */}
      <section className="lwl-footnote">
        <div className="lwl-container lwl-footnote-grid">

          <div>
            <h2 className="lwl-h3">Why organize insights?</h2>
          </div>

          <div>
            <p className="lwl-body">
              Organizing insights by engineering dimensions makes it easier
              to discover related ideas, connect concepts, and build
              understanding over time.
            </p>
          </div>

        </div>
      </section>

    </PageShell>
  );
}

export default DimensionsPage;
