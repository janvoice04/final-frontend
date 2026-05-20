import React, {
  useEffect,
  useState,
} from "react";
import { Link } from "react-router-dom";
import {
  useFormik,
} from "formik";

import {
  useGetProfileMutation,
  useEditProfileMutation,
} from "../server/userApi";

export default function EditProfile() {

  const userId =
    window.localStorage.getItem("userId");
    const role=window.localStorage.getItem("role");

  const [
    getProfile,
    {
      data,
      isLoading,
    },
  ] = useGetProfileMutation();

  const [
    editProfile,
  ] =
    useEditProfileMutation();

  // EDIT MODE
  const [editMode, setEditMode] =
    useState(false);

  // FETCH PROFILE
  useEffect(() => {

    getProfile({ userId });

  }, []);

  // FORMIK
  const formik = useFormik({

    initialValues: {

      username:
        data?.user?.username || "",

      email:
        data?.user?.email || "",

      phoneno:
        data?.user?.phoneno || "",

    },

    enableReinitialize: true,

    onSubmit:
      async (values) => {

        try {

          const response =
            await editProfile({

              userId,

              ...values,

            }).unwrap();

          alert(response.msg);

          setEditMode(false);

          getProfile({
            userId,
          });

        } catch (err) {

          console.log(err);

          alert(
            "Update Failed"
          );
        }
      },
  });

  const user = data?.user;

  // LOADING
  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  return (

    <div style={styles.container}>

      <div style={styles.card}>
<Link
  to={role==="user"?"/UserHome/profile":"/AdminHome/profile"}
  style={styles.backLink}
>
  ← Back to Profile
</Link>
        {/* TOP */}

        <div style={styles.topSection}>

          <img

            src=
            "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"

            alt="profile"

            style={styles.image}
          />

          <div>

            <h2>
              {user?.username}
            </h2>

            <p>
              {user?.role}
            </p>

          </div>

        </div>

        {/* FORM */}

        <form
          onSubmit=
          {formik.handleSubmit}

          style=
          {styles.formContainer}
        >

          {/* USERNAME */}

          <div style={styles.inputGroup}>

            <label>
              Username
            </label>

            <input

              type="text"

              name="username"

              value={
                formik.values
                  .username
              }

              onChange={
                formik.handleChange
              }

              disabled={
                !editMode
              }

              style={
                styles.input
              }
            />

          </div>

          {/* EMAIL */}

          <div style={styles.inputGroup}>

            <label>
              Email
            </label>

            <input

              type="email"

              name="email"

              value={
                formik.values
                  .email
              }

              onChange={
                formik.handleChange
              }

              disabled={
                !editMode
              }

              style={
                styles.input
              }
            />

          </div>

          {/* PHONE */}

          <div style={styles.inputGroup}>

            <label>
              Phone Number
            </label>

            <input

              type="text"

              name="phoneno"

              value={
                formik.values
                  .phoneno
              }

              onChange={
                formik.handleChange
              }

              disabled={
                !editMode
              }

              style={
                styles.input
              }
            />

          </div>

          {/* BUTTONS */}

          {
            editMode

            ?

            <button

              type="submit"

              style={
                styles.saveBtn
              }
            >

              Save Profile

            </button>

            :

            <button

              type="button"

              onClick={() =>
                setEditMode(true)
              }

              style={
                styles.editBtn
              }
            >

              Edit Profile

            </button>
          }

        </form>

      </div>

    </div>
  );
}

const styles = {

  container: {
    minHeight: "100vh",
    background: "#f5f7fb",
    padding: "30px",
    display: "flex",
    justifyContent:
      "center",
    alignItems: "center",
  },
  backLink: {
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  textDecoration: "none",
  color: "#2563eb",
  fontWeight: "600",
  marginBottom: "20px",
  fontSize: "15px",
  transition: "0.3s",
},

  card: {
    width: "100%",
    maxWidth: "650px",
    background: "#fff",
    borderRadius: "20px",
    padding: "30px",
    boxShadow:
      "0 4px 14px rgba(0,0,0,0.06)",
  },

  topSection: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "30px",
  },

  image: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
  },

  formContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  input: {
    padding: "14px",
    borderRadius: "10px",
    border:
      "1px solid #d1d5db",
    outline: "none",
    fontSize: "15px",
  },

  editBtn: {
    border: "none",
    background: "#2563eb",
    color: "#fff",
    padding: "14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
  },

  saveBtn: {
    border: "none",
    background: "green",
    color: "#fff",
    padding: "14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
  },
};