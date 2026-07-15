import { useEffect, useState } from "react";
import { getAuthToken } from "../../services/auth";
import "./Admin.css";

function Admin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("http://localhost:5000/api/admin/users", {
          headers: {
            Authorization: `Bearer ${getAuthToken()}`,
          },
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Could not load users.");
        }

        setUsers(data.users);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  return (
    <main className="admin-page">
      <section className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage users and view key platform data.</p>
      </section>

      {loading ? (
        <div className="admin-status">Loading users...</div>
      ) : error ? (
        <div className="admin-status error">{error}</div>
      ) : (
        <section className="admin-content">
          <div className="admin-summary">
            <div className="summary-card">
              <h2>{users.length}</h2>
              <p>Total users</p>
            </div>
          </div>

          <div className="admin-table">
            <div className="admin-row admin-head">
              <span>Name</span>
              <span>Email</span>
              <span>Role</span>
              <span>Phone</span>
            </div>
            {users.map((user) => (
              <div className="admin-row" key={user.id}>
                <span>{user.fullName}</span>
                <span>{user.email}</span>
                <span>{user.role}</span>
                <span>{user.phone}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default Admin;