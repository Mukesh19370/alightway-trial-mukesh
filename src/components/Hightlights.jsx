import {
  FaTree,
  FaShieldAlt,
  FaRoad,
  FaBolt,
  FaTint,
  FaMapMarkerAlt
} from "react-icons/fa";

function Highlights() {
  const highlights = [
    {
      id: 1,
      icon: <FaTree />,
      title: "Green Environment",
      description: "Beautiful landscaped gardens."
    },
    {
      id: 2,
      icon: <FaShieldAlt />,
      title: "24/7 Security",
      description: "Safe and secure community."
    },
    {
      id: 3,
      icon: <FaRoad />,
      title: "Wide Roads",
      description: "Easy internal connectivity."
    },
    {
      id: 4,
      icon: <FaBolt />,
      title: "Electricity",
      description: "Planned power infrastructure."
    },
    {
      id: 5,
      icon: <FaTint />,
      title: "Water Supply",
      description: "Reliable water facilities."
    },
    {
      id: 6,
      icon: <FaMapMarkerAlt />,
      title: "Prime Location",
      description: "Well-connected to Lucknow."
    }
  ];

  return (
    <section className="highlights" id="highlights">
      <div className="section-heading">
        <p>PROJECT HIGHLIGHTS</p>
        <h2>A Better Place to Build Your Future</h2>
      </div>

      <div className="highlights-grid">
        {highlights.map((item) => (
          <div className="highlight-card" key={item.id}>
            <div className="highlight-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Highlights;