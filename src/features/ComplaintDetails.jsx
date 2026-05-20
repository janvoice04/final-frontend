// ComplaintDetails.jsx

import React from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  useGetComplaintsQuery,
  useUpdateIssueMutation,
  useDeleteIssueMutation,useLazyGetComplaintsQuery,
} from "../server/adminApi";

export default function ComplaintDetails() {

  const { id } = useParams();
  const [fetchComplaints] = useLazyGetComplaintsQuery();

  const navigate = useNavigate();

  const {
    data,
    isLoading
  } = useGetComplaintsQuery();

  const [
    updateIssue
  ] = useUpdateIssueMutation();

  const [
    deleteIssue
  ] = useDeleteIssueMutation();

  const complaints =
    data?.issues || [];

  // FIND COMPLAINT

  const complaint =
    complaints.find(
      (item) => item._id === id
    );

  // LOADING

  if (isLoading) {

    return <h2>Loading...</h2>;

  }

  // NO DATA

  if (!complaint) {

    return (
      <h2>
        Complaint Not Found
      </h2>
    );

  }

  // UPDATE

  async function handleUpdate() {

    try {

      await updateIssue({
        id: complaint._id
      })

      alert(
        "Complaint Updated"
      );
      fetchComplaints();

    }

    catch (err) {

      console.log(err);

    }

  }

  // DELETE

  async function handleDelete() {

    try {

      await deleteIssue({
        id: complaint._id
      });

      alert(
        "Complaint Deleted"
      );

      navigate(
        "/AdminHome/complaints"
      );

    }

    catch (err) {

      console.log(err);

    }

  }

  return (

    <div style={styles.container}>

      {/* BACK */}

      <p
        style={styles.back}
        onClick={() =>
          navigate(
            "/AdminHome/complaints"
          )
        }
      >

        ← Back to Complaints

      </p>

      {/* HEADING */}

      <h2 style={styles.heading}>
        Complaint Details
      </h2>

      {/* CARD */}

      <div style={styles.card}>

        {/* TOP SECTION */}

        <div style={styles.topSection}>

          {/* IMAGE */}

          <img
            src={`https://final-backend-ava6.onrender.com/uploads/${complaint.issue_image}`}
            alt=""
            style={styles.image}
          />

          {/* DETAILS */}

          <div style={styles.details}>

            <div style={styles.detailRow}>

              <span style={styles.label}>
                Complaint ID
              </span>

              <span style={styles.value}>
                {complaint._id}
              </span>

            </div>

            <div style={styles.detailRow}>

              <span style={styles.label}>
                Issue
              </span>

              <span style={styles.value}>
                {complaint.issue_name}
              </span>

            </div>

            <div style={styles.detailRow}>

              <span style={styles.label}>
                Location
              </span>

              <span style={styles.value}>
                {
                  complaint.issue_address
                }
              </span>

            </div>

            <div style={styles.detailRow}>

              <span style={styles.label}>
                Status
              </span>

              <span
                style={{
                  ...styles.status,

                  background:
                    complaint.issue_status ===
                    "Resolved"

                      ? "#dcfce7"

                      : complaint.issue_status ===
                        "Assigned"

                      ? "#fef3c7"

                      : "#fee2e2",

                  color:
                    complaint.issue_status ===
                    "Resolved"

                      ? "#15803d"

                      : complaint.issue_status ===
                        "Assigned"

                      ? "#d97706"

                      : "#dc2626",
                }}
              >

                {
                  complaint.issue_status
                }

              </span>

            </div>

            {/* DESCRIPTION */}

            <div
              style={
                styles.descriptionBox
              }
            >

              <h4>
                Description
              </h4>

              <p>
                {
                  complaint.issue_description
                }
              </p>

            </div>

            {/* BUTTONS */}

            <div style={styles.btns}>

              <button
                style={
                  styles.updateBtn
                }
                onClick={
                  handleUpdate
                }
              >

                Update Status

              </button>

              <button
                style={
                  styles.deleteBtn
                }
                disabled={
                  complaint.issue_status !==
                  "Resolved"
                }
                onClick={
                  handleDelete
                }
              >

                Delete Complaint

              </button>

            </div>

          </div>

        </div>

        {/* CHART SECTION */}

       

      </div>

    </div>

  );

}

const styles = {

  container: {
    padding: "25px",
  },

  back: {
    color: "#2563eb",
    cursor: "pointer",
    marginBottom: "15px",
    fontWeight: "500",
  },

  heading: {
    fontSize: "28px",
    marginBottom: "20px",
  },

  card: {
    background: "white",
    borderRadius: "20px",
    padding: "25px",
    boxShadow:
      "0 4px 14px rgba(0,0,0,0.06)",
  },

  topSection: {
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
  },

  image: {
    width: "320px",
    height: "260px",
    objectFit: "cover",
    borderRadius: "18px",
  },

  details: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  detailRow: {
    display: "flex",
    gap: "20px",
  },

  label: {
    width: "130px",
    fontWeight: "600",
    color: "#64748b",
  },

  value: {
    color: "#111827",
  },

  descriptionBox: {
    background: "#f8fafc",
    padding: "18px",
    borderRadius: "14px",
  },

  status: {
    padding: "8px 18px",
    borderRadius: "30px",
    fontSize: "13px",
    fontWeight: "600",
  },

  btns: {
    display: "flex",
    gap: "15px",
    marginTop: "10px",
  },

  updateBtn: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  },

  deleteBtn: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    background: "#ef4444",
    color: "white",
    cursor: "pointer",
  },

  chartBox: {
    marginTop: "40px",
  },

  chart: {
    marginTop: "20px",
    height: "250px",
    background: "#f8fafc",
    borderRadius: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#64748b",
    fontWeight: "600",
  },

};