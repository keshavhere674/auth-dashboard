import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { isAuthenticated } from "../utils/auth";
import { loginUser } from "../services/authService";
import { setToken } from "../utils/auth";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "../styles/login.css";


const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(email, password);

      // store token
      setToken(data.token);

      // redirect
      navigate("/dashboard");
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
  if (isAuthenticated()) {
    navigate("/dashboard");
  }
}, []);


  return (
  <div className="login-wrapper">
    <div className="login-card">
      <h2 className="login-title">Admin Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="login-input"
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="login-input"
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="login-btn" type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>

      {loading && <Loader />}
      <ErrorMessage message={error} />

      <div className="credentials">
        Demo Credentials:<br />
        <b>admin@test.com</b> / <b>123456</b>
      </div>
    </div>
  </div>
);

};

export default Login;
