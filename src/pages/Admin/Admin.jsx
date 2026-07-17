import { useEffect, useState } from "react";
import { getAuthToken } from "../../services/auth";
import "./Admin.css";

function Admin() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    bedrooms: 1,
    bathrooms: 1,
    type: "Apartment",
    image: "https://picsum.photos/400/250",
    description: "",
  });
  const [formMessage, setFormMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [applications, setApplications] = useState([]);
  const [applicationsError, setApplicationsError] = useState("");

  useEffect(() => {
    const loadProperties = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("http://localhost:5000/api/properties/my", {
          headers: {
            Authorization: `Bearer ${getAuthToken()}`,
          },
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Could not load your properties.");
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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/properties", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Could not create property.");
      }

      setProperties((prev) => [data.property, ...prev]);
      setForm({
        title: "",
        location: "",
        price: "",
        bedrooms: 1,
        bathrooms: 1,
        type: "Apartment",
        image: "https://picsum.photos/400/250",
        description: "",
      });
      setFormMessage("Property added successfully.");
    } catch (fetchError) {
      setFormMessage(fetchError.message);
    } finally {
      setSaving(false);
    }
  };

  const loadApplications = async (propertyId) => {
    setSelectedProperty(propertyId);
    setApplications([]);
    setApplicationsError("");

    try {
      const response = await fetch(`http://localhost:5000/api/properties/${propertyId}/applications`, {
        headers: {
          Authorization: `Bearer ${getAuthToken()}`,
        },
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load applications.");
      }

      setApplications(data.applications);
    } catch (fetchError) {
      setApplicationsError(fetchError.message);
    }
  };

  return (
    <main className="admin-page">
      <section className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Create properties and review applications for the homes you uploaded.</p>
      </section>

      <section className="admin-section">
        <div className="admin-card admin-form-card">
          <h2>Add a Property</h2>
          <form onSubmit={handleSubmit} className="property-form">
            <input name="title" value={form.title} onChange={handleChange} placeholder="Title" />
            <input name="location" value={form.location} onChange={handleChange} placeholder="Location" />
            <input name="price" value={form.price} onChange={handleChange} placeholder="Price" />
            <div className="form-row">
              <input name="bedrooms" value={form.bedrooms} onChange={handleChange} type="number" min="1" placeholder="Bedrooms" />
              <input name="bathrooms" value={form.bathrooms} onChange={handleChange} type="number" min="1" placeholder="Bathrooms" />
            </div>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Bedsitter">Bedsitter</option>
              <option value="Studio">Studio</option>
            </select>
            <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" />
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />
            {formMessage ? <p className="form-message">{formMessage}</p> : null}
            <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Add Property'}</button>
          </form>
        </div>

        <div className="admin-card admin-list-card">
          <h2>Your Properties</h2>
          {loading ? (
            <p>Loading properties...</p>
          ) : error ? (
            <p className="error-text">{error}</p>
          ) : properties.length === 0 ? (
            <p>No properties created yet.</p>
          ) : (
            <div className="property-list">
              {properties.map((property) => (
                <div key={property.id} className="property-row">
                  <div>
                    <h3>{property.title}</h3>
                    <p>{property.location}</p>
                    <p>{property.price}</p>
                  </div>
                  <button onClick={() => loadApplications(property.id)}>View Applications</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="admin-section">
        <div className="admin-card admin-applications-card">
          <h2>Applications</h2>
          {selectedProperty === null ? (
            <p>Select a property to view tenant applications.</p>
          ) : applicationsError ? (
            <p className="error-text">{applicationsError}</p>
          ) : applications.length === 0 ? (
            <p>No applications yet for this property.</p>
          ) : (
            <div className="application-list">
              {applications.map((application) => (
                <div key={application.id} className="application-row">
                  <div>
                    <strong>{application.applicantName}</strong>
                    <p>{application.applicantEmail}</p>
                    <p>{application.message}</p>
                  </div>
                  <span>{new Date(application.createdAt).toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Admin;
