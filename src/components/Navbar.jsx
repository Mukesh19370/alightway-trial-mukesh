import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <a href="#home" className="logo">
        Aliganj Green
        <span>Residency</span>
      </a>

      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#highlights" onClick={() => setMenuOpen(false)}>Highlights</a>
        <a href="#location" onClick={() => setMenuOpen(false)}>Location</a>
        <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
        <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>

        <a
          href="#enquiry"
          className="nav-btn"
          onClick={() => setMenuOpen(false)}
        >
          Enquire Now
        </a>
      </nav>
    </header>
  );
}

export default Navbar;