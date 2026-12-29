import Plots from "../assets/plots.png";
import entrance from "../assets/entrance.png";
import roads from "../assets/roads.png";
import park from "../assets/park.png";
import playground from "../assets/playground.png";
import surroundings from "../assets/surroundings.png";

function Gallery() {
  const images = [
    {
      id: 1,
      image: Plots,
      title: "Residential Plots"
    },
    {
      id: 2,
      image: entrance,
      title: "Grand Entrance"
    },
    {
      id: 3,
      image: roads,
      title: "Wide Roads"
    },
    {
      id: 4,
      image: park,
      title: "Green Parks"
    },
    {
      id: 5,
      image: playground,
      title: "Kids Play Area"
    },
    {
      id: 6,
      image: surroundings,
      title: "Peaceful Surroundings"
    }
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="section-heading">
        <p>PROJECT GALLERY</p>
        <h2>Explore Your Future Address</h2>
      </div>

      <div className="gallery-grid">
        {images.map((item) => (
          <div className="gallery-card" key={item.id}>
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
            />

            <div className="gallery-overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <p className="gallery-note">
        Illustrative images for demonstration purposes.
      </p>
    </section>
  );
}

export default Gallery;