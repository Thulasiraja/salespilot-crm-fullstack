import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login", form);

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("full_name", res.data.full_name);

      if (res.data.role === "admin") {
           navigate("/dashboard");
      } else {
            navigate("/member-dashboard");
}

    } catch (err) {
      setError("Invalid Email or Password");
    }
  };

  return (
  <div className="login-page">

    <div className="overlay"></div>

    <div className="container">

      <div className="row align-items-center min-vh-100">

        {/* Left Side */}

        <div className="col-lg-6 d-none d-lg-flex">

          <div className="left-content">

            <h1>SalesPilot CRM</h1>

            <p>
              Manage Customers, Leads, Orders and Invoices
              in one modern dashboard.
            </p>

            <div className="feature-box">
              <h5>✔ Customer Management</h5>
              <h5>✔ Lead Tracking</h5>
              <h5>✔ Order Management</h5>
              <h5>✔ Invoice Generation</h5>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="col-lg-6 d-flex justify-content-center">

          <div className="login-card">

            <h2 className="text-center mb-2">Welcome Back 👋</h2>

            <p className="text-center text-light mb-4">
              Sign in to continue
            </p>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin}>

              <div className="mb-3">

                <input
                  type="email"
                  className="form-control"
                  name="email"
                  placeholder="Enter Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-4">

                <input
                  type="password"
                  className="form-control"
                  name="password"
                  placeholder="Enter Password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />

              </div>

              <button className="btn btn-primary w-100 login-btn">
                Login
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>

  </div>
);
}

export default Login;