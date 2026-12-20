import { Link } from "react-router-dom";

import PageShell from "../components/SiteChrome";
import Reveal from "../components/Reveal";
import { dimensionMeta } from "../dimensionMeta";

const dimensionIndex = [
  { slug: "frontend", label: "Frontend" },
  { slug: "programming-software-engineering", label: "Programming & Software Engineering" },
  { slug: "dsa", label: "Data Structures & Algorithms" },
  { slug: "projects", label: "Projects" },
  { slug: "failures-and-fixes", label: "Failures & Fixes" },
  { slug: "professional-communication", label: "Professional Communication" },
  { slug: "dbms", label: "DBMS" },
  { slug: "nosql", label: "NoSQL" },
  { slug: "reasons-behind-thoughts", label: "Reasons Behind Thoughts" },
  { slug: "ai-ml", label: "AI & ML" },
  { slug: "cloud-concepts", label: "Cloud Concepts" },
  { slug: "meta-learning", label: "Meta Learning" },
];

function Home() {
  return (
    <PageShell className="lwl-home">

      {/* HERO */}
      <section className="lwl-hero">
        <div className="lwl-container lwl-hero-grid">

          <div className="lwl-hero-copy">

            <p className="lwl-kicker">
              <span className="lwl-kicker-dot" aria-hidden="true" />
              Engineering Insights Journal
            </p>

            <h1 className="lwl-hero-title">
              Learn With Linga
              <span> — Engineering Insights</span>
            </h1>

            <ul className="lwl-stats" aria-label="At a glance">
              <li>
                <strong>12</strong> Dimensions
              </li>
              <li>
                <strong>90+</strong> Insights
              </li>
              <li>
                <strong aria-hidden="true">&infin;</strong> Engineering Realizations
              </li>
            </ul>

            <p className="lwl-lede">
              A curated collection of 90+ engineering insights
              discovered while learning computer science,
              building software systems, debugging failures,
              and understanding why modern systems are designed
              the way they are.
            </p>

            <div className="lwl-hero-actions">
              <Link to="/dimensions" className="lwl-btn lwl-btn-primary">
                Explore Insights <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link to="/how-to-use-insights" className="lwl-btn lwl-btn-secondary">
                Start Reading
              </Link>
            </div>

          </div>

          <figure className="lwl-hero-plate" aria-hidden="true">
            <div className="lwl-plate-frame">
              <span className="lwl-tick lwl-tick-tl" />
              <span className="lwl-tick lwl-tick-tr" />
              <span className="lwl-tick lwl-tick-bl" />
              <span className="lwl-tick lwl-tick-br" />
              <svg className="lwl-ring" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="96" />
                <circle cx="100" cy="100" r="78" className="lwl-ring-inner" />
              </svg>
              <img
                src="/learn-with-linga-logo-circular.png"
                alt=""
                className="lwl-plate-logo"
              />
            </div>
            <figcaption>FIG. 00 &mdash; Reason first, memorize never</figcaption>
          </figure>

        </div>
      </section>

      {/* PRIMARY ENTRY */}
      <Reveal as="section" className="lwl-entry" aria-labelledby="home-explore">
        <div className="lwl-container">
          <div className="lwl-entry-panel">

            <div>
              <p className="lwl-label">Engineering Dimensions</p>

              <h2 id="home-explore" className="lwl-h2">
                Explore Engineering Insights
              </h2>
            </div>

            <div>
              <p className="lwl-body">
                Discover engineering realizations organized across
                frontend, backend, DSA, AI, databases, cloud,
                projects, debugging, communication, and
                engineering mindset.
              </p>

              <Link to="/dimensions" className="lwl-btn lwl-btn-primary">
                Explore Insights <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

          </div>
        </div>
      </Reveal>

      {/* DIMENSION INDEX */}
      <Reveal as="section" className="lwl-index-section" aria-labelledby="home-index">
        <div className="lwl-container">

          <header className="lwl-section-head">
            <p className="lwl-label">Table of contents</p>
            <h2 id="home-index" className="lwl-h2">
              The twelve dimensions
            </h2>
          </header>

          <ol className="lwl-toc">
            {dimensionIndex.map((dimension) => (
              <li key={dimension.slug}>
                <Link to={`/dimension/${dimension.slug}`}>
                  <span className="lwl-toc-no">
                    {dimensionMeta[dimension.slug].no}
                  </span>
                  <span className="lwl-toc-glyph" aria-hidden="true">
                    {dimensionMeta[dimension.slug].glyph}
                  </span>
                  <span className="lwl-toc-name">{dimension.label}</span>
                  <span className="lwl-toc-arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
          </ol>

        </div>
      </Reveal>

      {/* PHILOSOPHY + READING GUIDE */}
      <Reveal as="section" className="lwl-essays" aria-label="Start here">
        <div className="lwl-container lwl-essays-grid">

          <article className="lwl-essay">
            <p className="lwl-label">Philosophy</p>

            <h2 className="lwl-h3">
              Why Engineering Insights Exists
            </h2>

            <p className="lwl-body">
              Learn the philosophy behind this repository,
              why these insights are preserved,
              and how engineering understanding evolves
              through curiosity, experimentation,
              failures, and reflection.
            </p>

            <Link to="/why-this-exists" className="lwl-textlink">
              Explore Philosophy <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>

          <article className="lwl-essay">
            <p className="lwl-label">Reading Guide</p>

            <h2 className="lwl-h3">
              How To Learn From These Insights
            </h2>

            <p className="lwl-body">
              Understand how to approach each insight,
              connect ideas across engineering dimensions,
              and transform individual realizations into
              deeper engineering intuition.
            </p>

            <Link to="/how-to-use-insights" className="lwl-textlink">
              Start Reading <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>

        </div>
      </Reveal>

      {/* CONNECTED PLATFORMS */}
      <Reveal as="section" className="lwl-connected" aria-label="Connected platforms">
        <div className="lwl-container">

          <details className="lwl-details">

            <summary>
              Connected Platforms
            </summary>

            <div className="lwl-details-links">

              <a
                href="https://lgcsystems.xyz/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LGC Systems — Umbrella platform for all LGC products
              </a>

              <a
                href="https://linga.engineer"
                target="_blank"
                rel="noopener noreferrer"
              >
                Founder Portfolio — Learn about the engineer behind Learn With Linga
              </a>

              <a
                href="https://thoughts-of-linga.hashnode.dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hashnode Blog — Engineering articles, learning journeys, and technical reflections
              </a>

            </div>

          </details>

        </div>
      </Reveal>

    </PageShell>
  );
}

export default Home;
