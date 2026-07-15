import "./LatestProperties.css";

const latestProperties = [
  {
    id: 1,
    image: "https://picsum.photos/400/250?random=101",
    title: "Modern Bedsitter",
    location: "Kahawa West, Nairobi",
    type: "Bedsitter"
  },
  {
    id: 2,
    image: "https://picsum.photos/400/250?random=102",
    title: "2 Bedroom Apartment",
    location: "Ruiru, Kiambu",
    type: "Apartment"
  },
  {
    id: 3,
    image: "https://picsum.photos/400/250?random=103",
    title: "Single Room",
    location: "Kisumu Central",
    type: "Single Room"
  },
  {
    id: 4,
    image: "https://picsum.photos/400/250?random=104",
    title: "3 Bedroom House",
    location: "Nakuru Town",
    type: "House"
  }
];

function LatestProperties() {
  return (
    <section className="latest-properties">

      <div className="container">

        <h2>Latest Properties</h2>

        <div className="latest-grid">

          {latestProperties.map((property) => (

            <div className="latest-card" key={property.id}>

              <img src={property.image} alt={property.title} />

              <div className="latest-info">

                <h3>{property.title}</h3>

                <p>{property.location}</p>

                <span>{property.type}</span>

                <button>View Property</button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default LatestProperties;