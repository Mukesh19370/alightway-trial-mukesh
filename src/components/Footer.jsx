import { FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>Aliganj Green</h2>
          <span>RESIDENCY</span>

          <p>
            Building dreams, creating better futures.
            Discover a better place to call home.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#highlights">Highlights</a>
          <a href="#location">Location</a>
          <a href="#gallery">Gallery</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <FaMapMarkerAlt />
            Aliganj, Lucknow, Uttar Pradesh
          </p>

          <a href="#enquiry">Enquire Online</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Aliganj Green Residency.
          Demo Project.
        </p>
      </div>
    </footer>
  );
}

export default Footer;