import { Link, useParams } from "react-router-dom";

import PageShell from "../components/SiteChrome";
import Reveal from "../components/Reveal";
import { dimensionMeta, dimensionOrder } from "../dimensionMeta";

const dimensionInfo = {

  frontend: {
    title: "Frontend",
    desc: "Understand how user interfaces behave, communicate, and evolve beyond implementation.",

    focus: [
      "Browser rendering behavior",
      "CSS layout and responsiveness",
      "React rendering flow",
      "Component interaction patterns",
      "UI debugging and rendering issues",
    ],

    expectations: [
      "Rendering-related realizations",
      "UI architecture observations",
      "Responsive design lessons",
      "Debugging-driven frontend learning",
      "Real-world browser behavior understanding",
    ],

    mindset:
      "Frontend engineering is not just building interfaces—it is understanding how users experience systems through them.",
  },

  "programming-software-engineering": {
    title: "Programming & Software Engineering",
    desc: "Understand programming concepts, software design, correctness, debugging, and engineering reasoning.",
    focus: [
      "Programming concepts and mental models",
      "Code behavior and execution",
      "Software design and structure",
      "Correctness and robustness",
      "Debugging and problem solving",
    ],
    
    expectations: [
      "Programming insights",
      "Design and implementation reasoning",
      "Debugging observations",
      "Code correctness and trade-offs",
      "Software engineering principles",
    ],
    
    mindset:
      "Software engineering is not just writing code; it is understanding behavior, making design decisions, reasoning about correctness, and learning from failures.",
  },
  dsa: {
    title: "Data Structures & Algorithms",
    desc: "Develop problem-solving intuition through patterns, efficiency, and trade-offs.",

    focus: [
      "Scalability thinking",
      "Operation growth understanding",
      "Pattern recognition",
      "Algorithmic reasoning",
      "Real-world mapping of structures",
    ],

    expectations: [
      "Big-O realizations",
      "System scalability understanding",
      "Data structure reasoning",
      "Problem-solving patterns",
      "Operational thinking",
    ],

    mindset:
      "DSA is about understanding how solutions scale and why one approach is more suitable than another.",
  },

  projects: {
    title: "Projects",
    desc: "Extract engineering lessons and architectural decisions from real systems.",

    focus: [
      "Architecture decisions",
      "System integration",
      "Project structure reasoning",
      "Engineering trade-offs",
      "Execution-focused learning",
    ],

    expectations: [
      "Real building experiences",
      "System-level realizations",
      "Architecture evolution",
      "Engineering decision analysis",
      "Execution and iteration lessons",
    ],

    mindset:
      "Projects reveal how engineering concepts interact when real systems are designed, built, and refined.",
  },

  "failures-and-fixes": {
    title: "Failures & Fixes",
    desc: "Learn what debugging, mistakes, and unexpected failures reveal about software.",

    focus: [
      "Deployment failures",
      "Rendering inconsistencies",
      "Debugging methodology",
      "Assumption breakdowns",
      "Real fix identification",
    ],

    expectations: [
      "DevTools-driven debugging",
      "Failure investigation thinking",
      "Root-cause analysis",
      "Systematic troubleshooting",
      "Lessons extracted from failures",
    ],

    mindset:
      "Failures often reveal more about how systems work than successful execution ever can.",
  },

  "professional-communication": {
    title: "Professional Communication",
    desc: "Improve technical writing, articulation, and engineering communication.",

    focus: [
      "Technical articulation",
      "Structured explanation",
      "Engineering communication",
      "Clarity in reasoning",
      "Professional expression",
    ],

    expectations: [
      "Structured communication insights",
      "Technical writing observations",
      "Explanation refinement",
      "Professional clarity improvements",
      "Communication-driven understanding",
    ],

    mindset:
      "Clear communication reflects clear thinking and makes engineering knowledge more valuable to others.",
  },

  dbms: {
    title: "DBMS",
    desc: "Understand relational databases, normalization, integrity, and structured data.",

    focus: [
      "Relational thinking",
      "Normalization reasoning",
      "Constraint behavior",
      "Schema structure understanding",
      "Data integrity principles",
    ],

    expectations: [
      "Database design insights",
      "Normalization observations",
      "Constraint-driven reasoning",
      "Real-world relational understanding",
      "Systematic data organization",
    ],

    mindset:
      "Database design is about preserving consistency, reliability, and structure as systems evolve.",
  },

  nosql: {
    title: "NoSQL",
    desc: "Explore distributed databases and the trade-offs behind modern data systems.",

    focus: [
      "Distributed database behavior",
      "Scalability trade-offs",
      "Flexible schema design",
      "CAP theorem reasoning",
      "System-driven data modeling",
    ],

    expectations: [
      "Distributed system observations",
      "Scalability insights",
      "Trade-off analysis",
      "Flexible data architecture understanding",
      "Real-world NoSQL reasoning",
    ],

    mindset:
      "NoSQL systems prioritize scalability and flexibility by making deliberate architectural trade-offs.",
  },

  "reasons-behind-thoughts": {
    title: "Reasons Behind Thoughts",
    desc: "Explore the reasoning and engineering perspective behind technical reflections.",

    focus: [
      "Reasoning behind engineering thoughts",
      "Mindset evolution",
      "Experiences shaping perspectives",
      "System-driven realizations",
      "Thought articulation patterns",
    ],

    expectations: [
      "Breakdown of engineering reflections",
      "Mindset-oriented explanations",
      "Connection between experience and insight",
      "Why specific thoughts were articulated",
      "Reasoning-driven understanding",
    ],

    mindset:
      "Understanding the reasoning behind an insight is often more valuable than remembering the insight itself.",
  },

  "ai-ml": {
    title: "AI & ML",
    desc: "Understand modern AI systems, embeddings, retrieval, and machine learning concepts.",

    focus: [
      "Machine Learning fundamentals",
      "Neural network understanding",
      "Vector embeddings and retrieval",
      "Large Language Models (LLMs)",
      "Transformer architecture concepts",
    ],

    expectations: [
      "AI concept breakdowns",
      "Embedding and vector database insights",
      "Model behavior observations",
      "RAG and retrieval understanding",
      "Practical AI engineering realizations",
    ],

    mindset:
      "AI engineering begins with understanding how systems learn, represent information, and reason from data.",
  },

  "cloud-concepts": {
    title: "Cloud Concepts",
    desc: "Explore scalability, reliability, distributed systems, and cloud architecture.",

    focus: [
      "Infrastructure abstractions",
      "Scalability concepts",
      "Reliability and availability principles",
      "Networking and distributed systems",
      "Cloud architecture patterns",
    ],

    expectations: [
      "Cloud architecture insights",
      "Infrastructure-level understanding",
      "Scalability observations",
      "Distributed system reasoning",
      "Concept-driven cloud learning",
    ],

    mindset:
      "Cloud concepts explain the engineering principles that allow modern systems to scale and remain reliable.",
  },

  "meta-learning": {
    title: "Meta Learning",
    desc: "Capture insights about learning, thinking, and engineering growth across dimensions.",

    focus: [
      "Cross-dimension realizations",
      "Insights extracted during learning",
      "Reasoning improvements",
      "Understanding breakthroughs",
      "Lessons applicable beyond a single dimension",
    ],

    expectations: [
      "Insights discovered during learning",
      "Cross-dimension lessons",
      "Reasoning-driven observations",
      "Engineering realizations",
      "Understanding-oriented takeaways",
    ],

    mindset:
      "Some insights outgrow the dimension where they were discovered and become valuable across engineering as a whole.",
  },

};

function DimensionPage() {
  const { name } = useParams();

  const dimension = dimensionInfo[name];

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
              <Link to="/dimensions" className="lwl-btn lwl-btn-primary">
                <span aria-hidden="true">&larr;</span> Back To Dimensions
              </Link>
            </div>
          </div>
        </section>
      </PageShell>
    );
  }

  const meta = dimensionMeta[name];
  const position = dimensionOrder.indexOf(name);
  const previous = position > 0 ? dimensionOrder[position - 1] : null;
  const next =
    position >= 0 && position < dimensionOrder.length - 1
      ? dimensionOrder[position + 1]
      : null;

  return (
    <PageShell className="lwl-dimension">

      {/* HERO */}
      <section className="lwl-dim-hero">
        <div className="lwl-container lwl-dim-hero-grid">

          <div className="lwl-dim-hero-copy">

            <nav className="lwl-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/dimensions">Dimensions</Link>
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
            </div>

          </div>

          <div className="lwl-dim-plate" aria-hidden="true">
            <span className="lwl-dim-no">{meta?.no}</span>
            <span className="lwl-dim-glyph">{meta?.glyph}</span>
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

      {/* CTA */}
      <section className="lwl-dim-cta">
        <div className="lwl-container lwl-dim-cta-grid">

          <div>
            <p className="lwl-label">Next step</p>
            <p className="lwl-cta-title">
              Read the {dimension.title} insights.
            </p>
          </div>

          <div className="lwl-cta-actions">
            <Link
              to={`/dimension/${name}/insights`}
              className="lwl-btn lwl-btn-primary"
            >
              View Insights <span aria-hidden="true">&rarr;</span>
            </Link>

            <Link to="/dimensions" className="lwl-btn lwl-btn-secondary">
              <span aria-hidden="true">&larr;</span> Back To Dimensions
            </Link>

            <Link to="/" className="lwl-btn lwl-btn-secondary">
              <span aria-hidden="true">&larr;</span> Home
            </Link>
          </div>

        </div>
      </section>

      {/* NEIGHBOURS */}
      {(previous || next) && (
        <nav className="lwl-neighbours" aria-label="Neighbouring dimensions">
          <div className="lwl-container lwl-neighbours-grid">

            {previous ? (
              <Link to={`/dimension/${previous}`}>
                <span className="lwl-label">Previous</span>
                <strong>{dimensionInfo[previous].title}</strong>
              </Link>
            ) : (
              <span />
            )}

            {next ? (
              <Link to={`/dimension/${next}`} className="is-next">
                <span className="lwl-label">Next</span>
                <strong>{dimensionInfo[next].title}</strong>
              </Link>
            ) : (
              <span />
            )}

          </div>
        </nav>
      )}

    </PageShell>
  );
}

export default DimensionPage;
