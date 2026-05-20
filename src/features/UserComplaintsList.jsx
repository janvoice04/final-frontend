// MyComplaints.jsx

import React, {
  useMemo,
  useState,
} from "react";

import { useGetmyIssuesQuery }
from "../server/userApi";


import UserComplaintCard from "./UserComplaintCard";

const UserComplaintsList = () => {

  const userId =
    window.localStorage.getItem("userId");

  const [search, setSearch] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const {
    data: issues = [],
    isLoading,
  } = useGetmyIssuesQuery({
    userId,
  });

  // Filtered Issues
  const filteredIssues =
    useMemo(() => {

      return issues.filter(
        (item) => {

          // Search Filter
          const matchesSearch =
            item.issue_name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          // Status Filter
          const matchesStatus =
            statusFilter ===
            "All"
              ? true
              : statusFilter ===
                "Pending"
              ? !item.issue_status ||
                item.issue_status ===
                  "Pending"
              : item.issue_status ===
                statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );

    }, [
      issues,
      search,
      statusFilter,
    ]);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>

        <h2 style={styles.heading}>
          My Complaints
        </h2>

        <p style={styles.subText}>
          View and track all your
          submitted complaints.
        </p>

      </div>

      {/* Search */}
      <div style={styles.searchContainer}>

        <input
          type="text"
          placeholder="Search complaints..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={styles.searchInput}
        />

      </div>

      {/* Tabs */}
      <div style={styles.tabs}>

        <button
          style={
            statusFilter === "All"
              ? styles.activeTab
              : styles.tab
          }
          onClick={() =>
            setStatusFilter("All")
          }
        >
          All ({issues.length})
        </button>

        <button
          style={
            statusFilter ===
            "Assigned"
              ? styles.activeTab
              : styles.tab
          }
          onClick={() =>
            setStatusFilter(
              "Assigned"
            )
          }
        >
          In Progress (
          {
            issues.filter(
              (item) =>
                item.issue_status ===
                "Assigned"
            ).length
          }
          )
        </button>

        <button
          style={
            statusFilter ===
            "Resolved"
              ? styles.activeTab
              : styles.tab
          }
          onClick={() =>
            setStatusFilter(
              "Resolved"
            )
          }
        >
          Resolved (
          {
            issues.filter(
              (item) =>
                item.issue_status ===
                "Resolved"
            ).length
          }
          )
        </button>

        <button
          style={
            statusFilter ===
            "Pending"
              ? styles.activeTab
              : styles.tab
          }
          onClick={() =>
            setStatusFilter(
              "Pending"
            )
          }
        >
          Pending (
          {
            issues.filter(
              (item) =>
                !item.issue_status ||
                item.issue_status ===
                  "Pending"
            ).length
          }
          )
        </button>

      </div>

      {/* Complaint Cards */}
      <div style={styles.cardContainer}>

        {filteredIssues.length >
        0 ? (

          filteredIssues.map(
            (item) => (
             

              <UserComplaintCard
                key={item._id}
                item={item}
              />

            )
          )

        ) : (

          <div style={styles.noData}>
            No complaints found
          </div>

        )}

      </div>
    </div>
  );
};

export default UserComplaintsList;

const styles = {

  container: {
    padding: "25px",
    background: "#f8fafc",
    minHeight: "100vh",
  },

  header: {
    marginBottom: "20px",
  },

  heading: {
    fontSize: "28px",
    marginBottom: "6px",
    color: "#111827",
  },

  subText: {
    color: "#6b7280",
    fontSize: "14px",
  },

  /* Search */
  searchContainer: {
    marginBottom: "20px",
  },

  searchInput: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border:
      "1px solid #d1d5db",
    outline: "none",
    fontSize: "14px",
  },

  /* Tabs */
  tabs: {
    display: "flex",
    gap: "20px",
    marginBottom: "25px",
    borderBottom:
      "1px solid #e5e7eb",
    paddingBottom: "10px",
    flexWrap: "wrap",
  },

  activeTab: {
    border: "none",
    background: "transparent",
    color: "#2563eb",
    fontWeight: "600",
    borderBottom:
      "2px solid #2563eb",
    paddingBottom: "8px",
    cursor: "pointer",
  },

  tab: {
    border: "none",
    background: "transparent",
    color: "#6b7280",
    cursor: "pointer",
    fontWeight: "500",
  },

  /* Cards */
  cardContainer: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: "16px",
  },

  noData: {
    textAlign: "center",
    padding: "40px",
    color: "#6b7280",
    fontSize: "16px",
  },
};