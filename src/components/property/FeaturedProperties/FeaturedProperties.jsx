import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./FeaturedProperties.css";

function FeaturedProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProperties = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("http://localhost:5000/api/properties");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load properties.");
        }

        setProperties(data.properties);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    loadProperties();
  }, []);

  return (
    <section className="featured">

      <div className="container">

        <h2>Featured Properties</h2>

        {loading ? (
          <p className="load-state">Loading properties...</p>
        ) : error ? (
          <p className="load-state error">{error}</p>
        ) : properties.length === 0 ? (
          <p className="load-state">No properties available yet.</p>
        ) : (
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
        )}

      </div>

    </section>
  );
}

export default FeaturedProperties;