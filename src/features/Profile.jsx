import React, {
  useEffect,
} from "react";
import { useNavigate } from "react-router-dom";
import {
  useGetProfileMutation,
} from "../server/userApi";

export default function ProfilePage() {

  const userId =
    window.localStorage.getItem("userId");
    const role=window.localStorage.getItem("role");
    const navigate = useNavigate();

  const [
    getProfile,
    {
      data,
      isLoading,
      isError,
    },
  ] = useGetProfileMutation();

  // FETCH PROFILE
  useEffect(() => {

    getProfile({ userId });

  }, []);

  const user = data?.user;

  // LOADING
  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  // ERROR
  if (isError) {
    return (
      <h2>
        Error loading profile
      </h2>
    );
  }

  return (

    <div style={styles.container}>

      {/* HEADER */}

      <div style={styles.header}>

        <h2 style={styles.heading}>
          Profile
        </h2>

        <p style={styles.subText}>
          Manage your personal
          information.
        </p>

      </div>

      {/* PROFILE CARD */}

      <div style={styles.card}>

        {/* TOP SECTION */}

        <div style={styles.topSection}>

          <img

            src=
            "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"

            alt="profile"

            style={styles.image}
          />

          <div>

            <h3 style={styles.name}>
              {
                user?.username
              }
            </h3>

            <p style={styles.role}>
              {
                user?.role
              }
            </p>

            <button
              style={styles.editBtn}
             onClick={()=>{if(role==="user"){navigate("/UserHome/edit-profile")}else{navigate("/AdminHome/edit-profile")}}}>
              Edit Profile
            </button>

          </div>

        </div>

        {/* INFO */}

        <div style={styles.infoContainer}>

          <div style={styles.infoRow}>

            <span style={styles.label}>
              Full Name
            </span>

            <span style={styles.value}>
              {
                user?.username
              }
            </span>

          </div>

          <div style={styles.infoRow}>

            <span style={styles.label}>
              Email
            </span>

            <span style={styles.value}>
              {
                user?.email
              }
            </span>

          </div>

          <div style={styles.infoRow}>

            <span style={styles.label}>
              Mobile Number
            </span>

            <span style={styles.value}>
              {
                user?.phoneno
              }
            </span>

          </div>

          <div style={styles.infoRow}>

            <span style={styles.label}>
              Role
            </span>

            <span style={styles.value}>
              {
                user?.role
              }
            </span>

          </div>

          <div style={styles.infoRow}>

            <span style={styles.label}>
              User ID
            </span>

            <span style={styles.value}>
              {
                user?._id
              }
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

const styles = {

  container: {
    minHeight: "100vh",
    background: "#f5f7fb",
    padding: "30px",
  },

  header: {
    marginBottom: "25px",
  },

  heading: {
    fontSize: "30px",
    color: "#111827",
    marginBottom: "8px",
  },

  subText: {
    color: "#6b7280",
    fontSize: "15px",
  },

  card: {
    background: "#fff",
    borderRadius: "20px",
    padding: "30px",
    maxWidth: "700px",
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
    objectFit: "cover",
    border:
      "4px solid #f3f4f6",
  },

  name: {
    fontSize: "24px",
    marginBottom: "6px",
    color: "#111827",
  },

  role: {
    color: "#6b7280",
    marginBottom: "12px",
    textTransform:
      "capitalize",
  },

  editBtn: {
    border: "none",
    background: "#2563eb",
    color: "#fff",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "500",
  },

  infoContainer: {
    borderTop:
      "1px solid #e5e7eb",
  },

  infoRow: {
    display: "flex",
    justifyContent:
      "space-between",
    padding: "18px 0",
    borderBottom:
      "1px solid #f3f4f6",
    flexWrap: "wrap",
    gap: "10px",
  },

  label: {
    color: "#6b7280",
    fontWeight: "500",
  },

  value: {
    color: "#111827",
    fontWeight: "600",
  },
};