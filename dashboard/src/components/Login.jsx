import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import { handleSuccess, handleError } from "../utils/utils";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;
    if (!email || !password) return handleError("All fields are required!");

    try {
          const res = await axios.post("http://localhost:3000/login", formData, {
            withCredentials: true});
          console.log("Login Success:", res.data);
          handleSuccess("Logged in successfully");
          
          if (res.data.success) {
            navigate("/home"); // Only after cookie is confirmed set
          }
    } catch (err) {
      console.error(err);
      handleError("Login failed");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "24rem" }}>
        <h2 className="text-center mb-4 text-primary">Login to Zerodha</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
        <p className="mt-3 text-center">
          Don’t have an account? <Link to="/signup">Signup</Link>
        </p>
      </div>
      <ToastContainer />
    </div>
  );
}
