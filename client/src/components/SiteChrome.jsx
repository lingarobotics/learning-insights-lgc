import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import "../redesign.css";

const navItems = [
  { to: "/dimensions", label: "Dimensions" },
  { to: "/why-this-exists", label: "Philosophy" },
  { to: "/how-to-use-insights", label: "Reading Guide" },
];

function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="lwl-header">
      <div className="lwl-header-inner">
        <Link to="/" className="lwl-brand" onClick={() => setOpen(false)}>
          <img
            src="/learn-with-linga-logo-circular.png"
            alt=""
            width="36"
            height="36"
          />
          <span>Learn With Linga</span>
        </Link>

        <button
          type="button"
          className="lwl-menu-btn"
          aria-expanded={open}
          aria-controls="lwl-primary-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="lwl-menu-icon" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="lwl-menu-label">{open ? "Close" : "Menu"}</span>
        </button>

        <nav
          id="lwl-primary-nav"
          className={`lwl-nav ${open ? "is-open" : ""}`}
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="lwl-footer">
      <div className="lwl-container lwl-footer-inner">
        <p className="lwl-footer-mark">
          Learn With Linga
          <span>Learning is not memorizing — it is reasoning.</span>
        </p>

        <nav aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/dimensions">Dimensions</Link>
          <Link to="/why-this-exists">Philosophy</Link>
          <Link to="/how-to-use-insights">Reading Guide</Link>
        </nav>
      </div>
    </footer>
  );
}

function PageShell({ children, className = "" }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`lwl ${className}`}>
      <a className="lwl-skip" href="#lwl-main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="lwl-main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export default PageShell;
