import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/layout/Navbar/Navbar";
import Footer from "../../components/layout/Footer/Footer";
import properties from "../../data/properties";
import "./PropertyDetails.css";

function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((item) => item.id === Number(id));

  if (!property) {
    return (
      <>
        <Navbar />
        <main className="property-details-page">
          <div className="property-details-card">
            <h2>Property not found</h2>
            <p>The listing you requested could not be found.</p>
            <Link to="/" className="back-link">
              Back to home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="property-details-page">
        <div className="property-details-card">
          <img src={property.image} alt={property.title} className="property-details-image" />

          <div className="property-details-content">
            <p className="property-type">{property.type}</p>
            <h2>{property.title}</h2>
            <h3>{property.price}</h3>
            <p className="property-location">{property.location}</p>
            <p>{property.description}</p>

            <div className="property-meta">
              <span>🛏 {property.bedrooms} Bedrooms</span>
              <span>🚿 {property.bathrooms} Bathrooms</span>
            </div>

            <ul className="feature-list">
              {property.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <Link to="/" className="back-link">
              ← Back to properties
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default PropertyDetails;
