import {
  FaMapMarkerAlt,
  FaSchool,
  FaHospital,
  FaShoppingBag,
  FaBus
} from "react-icons/fa";

function Location() {
  return (
    <section className="location-section" id="location">
      <div className="location-content">
        <p className="section-label">PRIME LOCATION</p>

        <h2>Everything You Need, Closer to Home.</h2>

        <p className="location-description">
          Located in Aliganj, Lucknow, our residential
          project offers convenient access to everyday
          essentials and city amenities.
        </p>

        <div className="location-address">
          <FaMapMarkerAlt />
          <span>Aliganj, Lucknow, Uttar Pradesh</span>
        </div>

        <ul className="location-list">
          <li>
            <FaSchool />
            Schools & Colleges
          </li>

          <li>
            <FaHospital />
            Hospitals & Healthcare
          </li>

          <li>
            <FaShoppingBag />
            Shopping & Markets
          </li>

          <li>
            <FaBus />
            Public Transportation
          </li>
        </ul>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Aliganj,Lucknow"
          target="_blank"
          rel="noopener noreferrer"
          className="location-btn"
        >
          View on Google Maps
        </a>
      </div>

      <div className="location-map">
        <iframe
          src="https://maps.google.com/maps?q=Aliganj,Lucknow&output=embed"
          title="Aliganj Lucknow Location"
          width="100%"
          height="450"
          loading="lazy"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
}

export default Location;