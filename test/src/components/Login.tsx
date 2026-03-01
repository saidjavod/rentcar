import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContex";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (email === "admin@gmail.com" && password === "admin") {
        localStorage.setItem("authToken", "admin-token");
        localStorage.setItem("userId", "admin");
        localStorage.setItem("userEmail", "admin");
        navigate("/admin");
      } else {
        if (isRegister) {
          await register(email, password);
        } else {
          await login(email, password);
        }
        navigate("/cars");
      }
    } catch (err: any) {
      setError(err.message || "ERROR");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="boxBtn">
          <Link to={"/admin"} className="btnG">
            ADMIN
          </Link>
        </div>
        <hr style={{ marginTop: "20px", marginBottom: "20px" }} />
        <h1 className="login-title">🚗 Car Rental</h1>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email kiriting"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parol kiriting"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? "Loading..." : isRegister ? "Sign up" : "Login"}
          </button>
        </form>

        <div className="toggle-mode">
          <p>
            {isRegister
              ? "Do you have an account? "
              : "Don`t have an account? "}
            <button
              className="toggle-btn"
              type="button"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? "Login" : "Sign up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
