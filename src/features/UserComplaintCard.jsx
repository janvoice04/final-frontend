// UserComplaintCard.jsx

import React from "react";

import {
  useDeleteIssueMutation,
  useLazyGetmyIssuesQuery,
} from "../server/userApi";

export default function UserComplaintCard({
  item,
}) {

  console.log(item);

  const [deleteIssue] =
    useDeleteIssueMutation();

  const [fetchComplaints] =
    useLazyGetmyIssuesQuery();

  // Delete Complaint
  const handleDelete =
    async () => {

      try {

        await deleteIssue({
          id: item._id,
        }).unwrap();

        // Refetch complaints
        fetchComplaints({
          userId:
            localStorage.getItem(
              "userId"
            ),
        });

      } catch (err) {

        console.log(err);

      }
    };

  const imageUrl =
    item?.issue_image
      ? `https://final-backend-ava6.onrender.com/uploads/${item.issue_image}`
      : "https://via.placeholder.com/300x200?text=No+Image";

  console.log(imageUrl);

  // Styles Object
  const styles = {

    complaintCard: {
      width: "320px",
      background: "#fff",
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow:
        "0 4px 12px rgba(0,0,0,0.1)",
      transition: "0.3s",
      display: "flex",
      flexDirection: "column",
    },

    complaintImg: {
      width: "100%",
      height: "220px",
      objectFit: "cover",
    },

    complaintContent: {
      padding: "16px",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    },

    title: {
      fontSize: "20px",
      fontWeight: "600",
      color: "#222",
      margin: 0,
    },

    text: {
      fontSize: "14px",
      color: "#555",
      margin: 0,
      lineHeight: "1.5",
    },

    statusBadge: {
      alignSelf: "flex-start",
      padding: "6px 14px",
      borderRadius: "20px",
      fontSize: "13px",
      fontWeight: "600",
      color: "#fff",
      textTransform: "capitalize",
    },

    pending: {
      background: "#f39c12",
    },

    resolved: {
      background: "#27ae60",
    },

    rejected: {
      background: "#e74c3c",
    },

    deleteBtn: {
      marginTop: "10px",
      padding: "10px",
      border: "none",
      borderRadius: "8px",
      background: "#e63946",
      color: "#fff",
      fontSize: "15px",
      cursor: "pointer",
      fontWeight: "600",
    },

  };

  return (

    <div style={styles.complaintCard}>

      {/* Image */}
      <img
        src={imageUrl}
        alt="issue"
        style={styles.complaintImg}
      />

      {/* Content */}
      <div
        style={
          styles.complaintContent
        }
      >

        <h3 style={styles.title}>
          {item.issue_name}
        </h3>

        <p style={styles.text}>
          📍{" "}
          {item.issue_address ||
            "Location unavailable"}
        </p>

        <p style={styles.text}>
          📝{" "}
          {
            item.issue_description
          }
        </p>

        {/* Status */}
        <span
          style={{
            ...styles.statusBadge,

            ...(item.issue_status ===
            "Resolved"
              ? styles.resolved
              : item.issue_status ===
                "Rejected"
              ? styles.rejected
              : styles.pending),
          }}
        >
          {item.issue_status ||
            "Pending"}
        </span>

        {/* Delete Button */}
        <button
          onClick={handleDelete}
          style={styles.deleteBtn}
        >
          Delete
        </button>

      </div>
    </div>
  );
}