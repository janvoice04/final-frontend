import React from "react";
import { useLoginMutation } from "../server/Authapi";
import { useDispatch } from "react-redux";
import { setToken } from "../Slices/authSlice";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import { Link } from "react-router-dom";

import "./UserLogin.css";

export default function UserLogin() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [login] = useLoginMutation();

  const initialValues = {
    username: "",
    password: "",
  };

  const handleLogin = async (values) => {
     try {
      console.log("login");
    const res = await login({
      username: values.username,
      password: values.password,
      role: "user",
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
      navigate("/UserHome/dashboard");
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

    } 

  return (
   <div className="login-container">
     <div className="login-box">
      <Formik initialValues={initialValues} onSubmit={handleLogin}>
        <Form>

          <h2>User Login</h2>

          <Field name="username" placeholder="Username" />
          <Field name="password" type="password" placeholder="Password" />

          <button type="submit">Login</button>
          <Link
                      to="/user-register"
                      style={{ color: "blue", textDecoration: "none" }}
                    >
                      Don't have an account? Register
                    </Link>

        </Form>
      </Formik>
    </div>
   </div>
  );
}