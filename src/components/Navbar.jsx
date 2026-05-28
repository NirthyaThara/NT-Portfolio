import { useState, useEffect } from "react";
import "./Navbar.css";

const navItems = ["About", "Skills", "Journey", "Projects", "Contact"];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (item) => {
    setMenuOpen(false);
    const el = document.getElementById(item.toLowerCase());
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className={`portfolio-nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-inner">
        {/* Desktop links */}
        <div className="nav-links-desktop">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="nav-link"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className={`nav-hamburger ${menuOpen ? "hamburger-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line hamburger-line-1" />
          <span className="hamburger-line hamburger-line-2" />
          <span className="hamburger-line hamburger-line-3" />
        </button>
      </div>

      {/* Mobile overlay menu */}
      <div className={`nav-mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        <div className="mobile-menu-inner">
          {navItems.map((item, i) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="mobile-nav-link"
              style={{ transitionDelay: menuOpen ? `${i * 60 + 100}ms` : "0ms" }}
            >
              <span className="mobile-nav-num">0{i + 1}</span>
              <span>{item}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;