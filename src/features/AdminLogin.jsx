import React from "react";
import { useLoginMutation } from "../server/Authapi";
import { useDispatch } from "react-redux";
import { setToken } from "../Slices/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import "./AdminLogin.css";

export default function AdminLogin() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [login] = useLoginMutation();

  const initialValues = {
    username: "",
    password: "",
    role: "admin",
  };

 const handleLogin = async (values) => {
  try {
    const res = await login({
      username: values.username,
      password: values.password,
      role: "admin",
    });
    console.log(res);

    if (res.data?.status) {
dispatch(setToken({
  token: res.data.token,
  userId: res.data.userId,
  role: res.data.role,
  username: res.data.username
}));
alert("Login successful");

      navigate("/AdminHome/dashboard");
    } else {
      alert(res.data?.msg || "Login failed");
    }

  } catch (err) {
    console.log(err);

    alert(
      err?.data?.msg ||
      err?.error ||
      "Server Error"
    );
  }
};

  return (
    <div className="login-container">
      <Formik initialValues={initialValues} onSubmit={handleLogin}>
        <Form className="login-box" autoComplete="off">
          <h2>Admin Login</h2>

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
            type="password"
            name="password"
            placeholder="Password"
            autoComplete="new-password"
          />

          <button type="submit">Login</button>

          <Link
            to="/admin-register"
            style={{ color: "blue", textDecoration: "none" }}
          >
            Don't have an account? Register
          </Link>
        </Form>
      </Formik>
    </div>
  );
}
/*dispatch(
        setToken({
          token: res.data.token,
          username: res.data.username,
          role: res.data.role,
        })
      );*/ 