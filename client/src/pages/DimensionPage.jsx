import { Link, useParams } from "react-router-dom";

import PageShell from "../components/SiteChrome";
import Reveal from "../components/Reveal";
import { dimensionMeta, dimensionOrder } from "../dimensionMeta";
import { dimensionInfo } from "../dimensionInfo";

function DimensionPage() {
  const { name } = useParams();

  const dimension = dimensionOrder.includes(name) ? dimensionInfo[name] : null;

  if (!dimension) {
    return (
      <PageShell className="lwl-dimension">
        <section className="lwl-page-hero">
          <div className="lwl-container">
            <p className="lwl-label">404</p>
            <h1 className="lwl-page-title">Dimension not found</h1>
            <p className="lwl-lede">
              This dimension does not exist in the index.
            </p>
            <div className="lwl-hero-actions">
              <Link to="/" className="lwl-btn lwl-btn-primary">
                <span aria-hidden="true">&larr;</span> Back To Home
              </Link>
            </div>
          </div>
        </section>
      </PageShell>
    );
  }

  const meta = dimensionMeta[name];

  return (
    <PageShell className="lwl-dimension">

      {/* HERO */}
      <section className="lwl-dim-hero">
        <div className="lwl-container lwl-dim-hero-grid">

          <div className="lwl-dim-hero-copy">

            <nav className="lwl-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{dimension.title}</span>
            </nav>

            <p className="lwl-label">
              Engineering Dimension
            </p>

            <h1 className="lwl-page-title">
              {dimension.title}
            </h1>

            <p className="lwl-lede">
              {dimension.desc}
            </p>

            <div className="lwl-hero-actions">
              <Link
                to={`/dimension/${name}/insights`}
                className="lwl-btn lwl-btn-primary"
              >
                View Insights <span aria-hidden="true">&rarr;</span>
              </Link>

              <Link
                to={`/dimensions?from=${name}`}
                className="lwl-btn lwl-btn-secondary"
              >
                Switch Dimension
              </Link>
            </div>

          </div>

          <div className="lwl-dim-plate" aria-hidden="true">
            <span className="lwl-dim-no">DIMENSION {meta.no}</span>
            <span className="lwl-dim-glyph">{meta.glyph}</span>
          </div>

        </div>
      </section>

      {/* FOCUS + EXPECTATIONS */}
      <section className="lwl-dim-lists">
        <div className="lwl-container lwl-dim-lists-grid">

          <Reveal as="div" className="lwl-dim-list">
            <p className="lwl-label">Scope</p>

            <h2 className="lwl-h3">
              What this dimension focuses on
            </h2>

            <ol className="lwl-numbered">
              {dimension.focus.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </Reveal>

          <Reveal as="div" className="lwl-dim-list" delay={90}>
            <p className="lwl-label">Expect</p>

            <h2 className="lwl-h3">
              What insights may contain
            </h2>

            <ul className="lwl-checks">
              {dimension.expectations.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </Reveal>

        </div>
      </section>

      {/* PERSPECTIVE */}
      <Reveal as="section" className="lwl-perspective">
        <div className="lwl-container">

          <p className="lwl-label">Engineering perspective</p>

          <h2 className="lwl-sr-only">Engineering perspective</h2>

          <blockquote>
            {dimension.mindset}
          </blockquote>

        </div>
      </Reveal>

    </PageShell>
  );
}

export default DimensionPage;
