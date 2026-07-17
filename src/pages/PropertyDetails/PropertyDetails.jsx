import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../../components/layout/Navbar/Navbar";
import Footer from "../../components/layout/Footer/Footer";
import { getAuthToken, getStoredAuth } from "../../services/auth";
import properties from "../../data/properties";
import "./PropertyDetails.css";

function PropertyDetails() {
  const { id } = useParams();
  const fallbackProperty = properties.find((item) => item.id === Number(id));
  const [property, setProperty] = useState(fallbackProperty ?? null);
  const [loading, setLoading] = useState(!fallbackProperty);
  const [error, setError] = useState("");
  const [applyMessage, setApplyMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [sendingApplication, setSendingApplication] = useState(false);
  const auth = getStoredAuth();

  useEffect(() => {
    const loadProperty = async () => {
      if (!fallbackProperty) {
        setLoading(true);
      }
      setError("");

      try {
        const response = await fetch(`http://localhost:5000/api/properties/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load property.");
        }

        if (data.property) {
          setProperty(data.property);
        } else {
          const fallbackProperty = properties.find((item) => item.id === Number(id));
          if (fallbackProperty) {
            setProperty(fallbackProperty);
          } else {
            throw new Error("Could not load property.");
          }
        }
      } catch (fetchError) {
        const fallbackProperty = properties.find((item) => item.id === Number(id));
        if (fallbackProperty) {
          setProperty(fallbackProperty);
        } else {
          setError(fetchError.message);
        }
      } finally {
        setLoading(false);
      }
    };

    loadProperty();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();

    if (!auth.token) {
      setStatusMessage("Please log in as a tenant to apply.");
      return;
    }

    setSendingApplication(true);
    setStatusMessage("");

    try {
      const response = await fetch(`http://localhost:5000/api/properties/${id}/apply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
        body: JSON.stringify({ message: applyMessage }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Could not submit application.");
      }

      setStatusMessage("Application submitted successfully.");
      setApplyMessage("");
    } catch (fetchError) {
      setStatusMessage(fetchError.message);
    } finally {
      setSendingApplication(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="property-details-page">
          <div className="property-details-card">
            <p>Loading property...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Navbar />
        <main className="property-details-page">
          <div className="property-details-card">
            <h2>Property not found</h2>
            <p>{error || "The listing you requested could not be found."}</p>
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
              {property.features && property.features.length > 0 ? (
                property.features.map((feature) => <li key={feature}>{feature}</li>)
              ) : (
                <li>No features listed.</li>
              )}
            </ul>

            {auth.user && auth.user.role === 'tenant' ? (
              <form className="apply-form" onSubmit={handleApply}>
                <label htmlFor="message">Application message</label>
                <textarea
                  id="message"
                  value={applyMessage}
                  onChange={(e) => setApplyMessage(e.target.value)}
                  placeholder="Tell the owner why you'd like this property"
                />
                {statusMessage ? <p className="form-message">{statusMessage}</p> : null}
                <button type="submit" disabled={sendingApplication}>
                  {sendingApplication ? 'Submitting...' : 'Apply for this property'}
                </button>
              </form>
            ) : auth.user ? (
              <p className="login-note">Only tenants can apply for properties.</p>
            ) : (
              <p className="login-note">
                Please <Link to="/login">login</Link> as a tenant to apply for this property.
              </p>
            )}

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
