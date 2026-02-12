import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { removeToken } from "../utils/auth";
import { fetchUsers } from "../services/userService";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "../styles/dashboard.css";


const Dashboard = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // logout
  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  // fetch users
  const loadUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  // call on page load
  useEffect(() => {
    loadUsers();
  }, []);

 return (
  <div className="dashboard">
    <header className="dashboard-header">
      <div className="container header-inner">
        <h2>Admin Dashboard</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>

    <div className="container">
      <h3 style={{ marginTop: "25px" }}>Users</h3>

      {loading && <Loader />}
      <ErrorMessage message={error} />

      {!loading && !error && (
        <div className="users-grid">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <div className="user-name">{user.name}</div>
              <div className="user-info">📧 {user.email}</div>
              <div className="user-info">🏢 {user.company.name}</div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <button style={{ marginTop: "20px" }} onClick={loadUsers}>
          Retry
        </button>
      )}
    </div>
  </div>
);
};

export default Dashboard;
