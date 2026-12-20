import { Link } from "react-router-dom";

import PageShell from "../components/SiteChrome";

function HowToUseInsights() {
  return (
    <PageShell className="lwl-guide-page">

      <section className="lwl-page-hero">
        <div className="lwl-container">

          <nav className="lwl-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Reading Guide</span>
          </nav>

          <p className="lwl-label">
            Reading Approach
          </p>

          <h1 className="lwl-page-title">
            Don’t read insights
            <br />
            like content.
          </h1>

          <p className="lwl-lede">
            This system is designed to develop engineering understanding,
            not passive consumption.
          </p>

        </div>
      </section>

      <section className="lwl-guide">
        <div className="lwl-container">
          <div className="lwl-prose lwl-guide-prose">

            <section className="lwl-guide-section">
              <h2>The wrong way to approach insights</h2>

              <p>Most people consume technical content passively:</p>

              <ul>
                <li>Scrolling quickly</li>
                <li>Memorizing terms</li>
                <li>Looking only for answers</li>
                <li>Ignoring why systems behave that way</li>
              </ul>

              <p>
                That creates short-term familiarity,
                but not engineering understanding.
              </p>
            </section>

            <section className="lwl-guide-section">
              <h2>What to focus on while reading</h2>

              <p>Each insight should be approached as:</p>

              <ul>
                <li>A system realization</li>
                <li>A debugging lesson</li>
                <li>An engineering perspective</li>
                <li>A reasoning process</li>
              </ul>

              <p>Instead of asking:</p>

              <blockquote>
                “What is the answer?”
              </blockquote>

              <p>Focus on:</p>

              <ul>
                <li>Why the realization happened</li>
                <li>What assumptions failed</li>
                <li>What system behavior caused it</li>
                <li>How the understanding evolved</li>
              </ul>
            </section>

            <section className="lwl-guide-section">
              <h2>Read across dimensions intentionally</h2>

              <p>Different dimensions represent different engineering layers.</p>

              <p>For example:</p>

              <ul>
                <li>Failures & Fixes → debugging thinking</li>
                <li>Frontend → UI and rendering understanding</li>
                <li>Projects → architectural realization</li>
                <li>DSA → scalability and problem reasoning</li>
                <li>Reasons Behind Thoughts → mindset formation</li>
              </ul>

              <p>The goal is not isolated learning.</p>

              <blockquote>
                The goal is connected engineering understanding.
              </blockquote>
            </section>

            <section className="lwl-guide-section">
              <h2>Extract patterns, not isolated facts</h2>

              <p>A single insight is useful.</p>

              <p>But repeated patterns across insights matter more.</p>

              <ul>
                <li>How failures repeat</li>
                <li>How assumptions break</li>
                <li>How systems interact</li>
                <li>How architecture influences behavior</li>
                <li>How debugging changes understanding</li>
              </ul>

              <p>
                Over time,
                those patterns become engineering intuition.
              </p>
            </section>

            <section className="lwl-guide-final">
              <h2>Final Understanding</h2>

              <p>This platform is not designed for passive reading.</p>

              <p>It is designed to help transform:</p>

              <blockquote>
                learning into reusable engineering understanding.
              </blockquote>

              <div className="lwl-hero-actions">
                <Link to="/" className="lwl-btn lwl-btn-primary">
                  <span aria-hidden="true">&larr;</span> Back To Home
                </Link>
              </div>
            </section>

          </div>
        </div>
      </section>

    </PageShell>
  );
}

export default HowToUseInsights;
