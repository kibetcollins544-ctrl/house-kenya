import { Link } from "react-router-dom";
import properties from "../../../data/properties";
import "./FeaturedProperties.css";

function FeaturedProperties() {
  return (
    <section className="featured">

      <div className="container">

        <h2>Featured Properties</h2>

        <div className="property-grid">

          {properties.map((property) => (

            <div className="property-card" key={property.id}>

              <img
                src={property.image}
                alt={property.title}
              />

              <div className="property-info">

                <h3>{property.price}</h3>

                <h4>{property.title}</h4>

                <p>{property.location}</p>

                <p>
                  🛏 {property.bedrooms} Bedrooms |
                  🚿 {property.bathrooms} Bathrooms
                </p>

                <Link to={`/property/${property.id}`} className="view-details-btn">
                  View Details
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedProperties;