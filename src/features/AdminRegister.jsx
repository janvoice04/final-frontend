import React from "react";
import { Formik, Form, Field } from "formik";
import { useRegisterMutation } from "../server/authApi";
import { useNavigate, Link } from "react-router-dom";
import "./AdminLogin.css";

export default function AdminRegister() {
  const navigate = useNavigate();

  const [register] = useRegisterMutation();

  const initialValues = {
    username: "",
    email: "",
    phoneno: "",
    password: "",
    role: "admin",
  };

  const handleRegister = async (values) => {
    const res = await register(values);

    if (res.data?.success) {
      alert("Registered successfully!");
      navigate("/admin-login");
    } else {
      alert(res.data?.msg || "Register failed");
    }
  };

  return (
    <div className="login-container">
      <Formik initialValues={initialValues} onSubmit={handleRegister}>
        <Form className="login-box" autoComplete="off">
          <h2>Admin Register</h2>

          <input
            type="text"
            name="fakeuser"
            style={{ display: "none" }}
            autoComplete="username"
          />

          <Field
            type="text"
            name="username"
            placeholder="Username"
            autoComplete="off"
          />

          <Field
            type="email"
            name="email"
            placeholder="Email"
            autoComplete="off"
          />

          <Field
            type="text"
            name="phoneno"
            placeholder="Phone Number"
            autoComplete="off"
          />

          <Field
            type="password"
            name="password"
            placeholder="Password"
            autoComplete="new-password"
          />

          <button type="submit">Register</button>

          <Link
            to="/admin/login"
            style={{ color: "blue", textDecoration: "none" }}
          >
            Already have an account? Login
          </Link>
        </Form>
      </Formik>
    </div>
  );
}