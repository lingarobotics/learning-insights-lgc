import { Link } from "react-router-dom";

import PageShell from "../components/SiteChrome";
import Reveal from "../components/Reveal";
import { dimensionMeta } from "../dimensionMeta";

function DimensionsPage() {

  const dimensions = [
    {
      name: "frontend",
      label: "Frontend",
      desc: "Understand how user interfaces behave, communicate, and evolve beyond implementation.",
    },
    {
      name: "programming-software-engineering",
      label: "Programming & Software Engineering",
      desc: "Understand programming concepts, software design, correctness, debugging, and engineering reasoning.",
    },
    {
      name: "dsa",
      label: "Data Structures & Algorithms",
      desc: "Develop problem-solving intuition through patterns, efficiency, and trade-offs.",
    },
    {
      name: "projects",
      label: "Projects",
      desc: "Extract engineering lessons and architectural decisions from real systems.",
    },
    {
      name: "failures-and-fixes",
      label: "Failures & Fixes",
      desc: "Learn what debugging, mistakes, and unexpected failures reveal about software.",
    },
    {
      name: "professional-communication",
      label: "Professional Communication",
      desc: "Improve technical writing, articulation, and engineering communication.",
    },
    {
      name: "dbms",
      label: "DBMS",
      desc: "Understand relational databases, normalization, integrity, and structured data.",
    },
    {
      name: "nosql",
      label: "NoSQL",
      desc: "Explore distributed databases and the trade-offs behind modern data systems.",
    },
    {
      name: "reasons-behind-thoughts",
      label: "Reasons Behind Thoughts",
      desc: "Explore the reasoning and engineering perspective behind technical reflections.",
    },
    {
      name: "ai-ml",
      label: "AI & ML",
      desc: "Understand modern AI systems, embeddings, retrieval, and machine learning concepts.",
    },
    {
      name: "cloud-concepts",
      label: "Cloud Concepts",
      desc: "Explore scalability, reliability, distributed systems, and cloud architecture.",
    },
    {
      name: "meta-learning",
      label: "Meta Learning",
      desc: "Capture insights about learning, thinking, and engineering growth across dimensions.",
    },
  ];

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
              Explore engineering
              <br />
              through different dimensions.
            </h1>
          </div>

          <div className="lwl-page-hero-aside">
            <p className="lwl-lede">
              Every insight is organized by the engineering perspective
              it strengthens—from software development and system design
              to debugging, communication, and learning itself.
            </p>

            <p className="lwl-count" aria-label={`${dimensions.length} dimensions`}>
              <strong>{dimensions.length}</strong>
              <span>dimensions</span>
            </p>
          </div>

        </div>
      </section>

      {/* DIMENSION SHEET */}
      <section className="lwl-sheet-section" aria-label="All dimensions">
        <div className="lwl-container">

          <ul className="lwl-sheet">

            {dimensions.map((dimension, index) => (
              <Reveal
                as="li"
                key={dimension.name}
                className="lwl-tile"
                delay={(index % 3) * 70}
              >

                <div className="lwl-tile-top">
                  <span className="lwl-tile-no">
                    {dimensionMeta[dimension.name]?.no}
                  </span>
                  <span className="lwl-tile-glyph" aria-hidden="true">
                    {dimensionMeta[dimension.name]?.glyph}
                  </span>
                </div>

                <h2>{dimension.label}</h2>

                <p>{dimension.desc}</p>

                <Link
                  to={`/dimension/${dimension.name}`}
                  className="lwl-tile-link"
                  aria-label={`Explore Dimension: ${dimension.label}`}
                >
                  Explore Dimension <span aria-hidden="true">&rarr;</span>
                </Link>

              </Reveal>
            ))}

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

            <Link to="/" className="lwl-textlink">
              <span aria-hidden="true">&larr;</span> Back To Home
            </Link>
          </div>

        </div>
      </section>

    </PageShell>
  );
}

export default DimensionsPage;
