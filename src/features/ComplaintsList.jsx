// AdminComplaints.jsx

import React, {
  useMemo,
  useState,
} from "react";
import {
  FaEye
} from "react-icons/fa";
import {
  useNavigate,
} from "react-router-dom";

import {
  useGetComplaintsQuery
} from "../server/adminApi";

export default function AdminComplaintsList() {

  const [search, setSearch] =
    useState("");
    const navigate = useNavigate();

  const [
    statusFilter,
    setStatusFilter
  ] = useState("All");

  const [
    currentPage,
    setCurrentPage
  ] = useState(1);

  const complaintsPerPage = 10;

  const {
    data,
    isLoading
  } = useGetComplaintsQuery();

  const complaints =
    data?.issues || [];

  // FILTER

  const filteredComplaints =
    useMemo(() => {

      return complaints.filter(
        (item) => {

          // SEARCH

          const matchesSearch =
            item.issue_name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          // STATUS

          const matchesStatus =
            statusFilter ===
            "All"

              ? true

              : item.issue_status ===
                statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );

        }
      );

    }, [
      complaints,
      search,
      statusFilter
    ]);

  // PAGINATION

  const indexOfLast =
    currentPage *
    complaintsPerPage;

  const indexOfFirst =
    indexOfLast -
    complaintsPerPage;

  const currentComplaints =
    filteredComplaints.slice(
      indexOfFirst,
      indexOfLast
    );

  const totalPages =
    Math.ceil(
      filteredComplaints.length /
      complaintsPerPage
    );

  if (isLoading) {

    return <h2>Loading...</h2>;

  }

  return (

    <div style={styles.container}>

      {/* HEADER */}

      <div style={styles.header}>

        <h2 style={styles.heading}>
          Complaints
        </h2>

        <p style={styles.subText}>
          Manage and track all complaints
        </p>

      </div>

      {/* FILTERS */}

      <div style={styles.topSection}>

        {/* SEARCH */}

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

        {/* STATUS */}

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value
            )
          }
          style={styles.select}
        >

          <option>
            All
          </option>

          <option>
            Pending
          </option>

          <option>
            Assigned
          </option>

          <option>
            Resolved
          </option>

        </select>

      </div>

      {/* TABLE */}

      <div style={styles.tableContainer}>

        <table style={styles.table}>

          <thead>

            <tr>

              <th style={styles.th}>ID</th>

              <th style={styles.th}>Issue</th>

              <th style={styles.th}>Address</th>

              <th style={styles.th}>Status</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>No of affected users</th>
              <th style={styles.th}>Actions</th>

            </tr>

          </thead>

          <tbody>

            {
              currentComplaints
                .slice()
                .reverse()
                .map((item) => (

                  <tr key={item._id}>

                    <td style={styles.td}>
                      {item._id}
                    </td>

                    <td style={styles.td}>
                      {item.issue_name}
                    </td>

                    <td style={styles.td}>
                      {item.issue_address}
                    </td>

                    <td style={styles.td}>

                      <span
                        style={{
                          ...styles.status,

                          background:
                            item.issue_status ===
                            "Resolved"

                              ? "#dcfce7"

                              : item.issue_status ===
                                "Assigned"

                              ? "#fef3c7"

                              : "#fee2e2",

                          color:
                            item.issue_status ===
                            "Resolved"

                              ? "green"

                              : item.issue_status ===
                                "Assigned"

                              ? "#d97706"

                              : "red"
                        }}
                      >

                        {item.issue_status}

                      </span>

                    </td>
                    <td style={styles.td}>
                      {new Date(item.issue_date).toLocaleDateString()}
                    </td>
                    <td style={styles.td}>
                      {item.affectedUsers?.length || 0}
                    </td>
                    <td style={styles.td} onClick={() => navigate(`/AdminHome/track-complaint/${item._id}`)}>
                      <button
                         > <FaEye /></button>
                          
                    </td>

                  </tr>

                ))
            }

          </tbody>

        </table>

      </div>

      {/* PAGINATION */}

      <div style={styles.pagination}>

        <button
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage(
              currentPage - 1
            )
          }
          style={styles.pageBtn}
        >

          Previous

        </button>

        <span>
          {currentPage} / {totalPages}
        </span>

        <button
          disabled={
            currentPage ===
            totalPages
          }
          onClick={() =>
            setCurrentPage(
              currentPage + 1
            )
          }
          style={styles.pageBtn}
        >

          Next

        </button>

      </div>

    </div>

  );

}

const styles = {

  container: {
    padding: "25px",
  },

  header: {
    marginBottom: "20px",
  },

  heading: {
    fontSize: "28px",
    marginBottom: "5px",
  },

  subText: {
    color: "#666",
  },

  topSection: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
  },

  searchInput: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    outline: "none",
  },

  select: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
  },

  tableContainer: {
    width:"100%",
    background: "white",
    borderRadius: "18px",
    overflow: "hidden",
     boxShadow:
    "0 4px 14px rgba(0,0,0,0.06)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    minwidth: "100%",
  
  },
  th: {
  padding: "18px",
  textAlign: "left",
  background: "#f8fafc",
  color: "#64748b",
  fontSize: "14px",
  fontWeight: "600",
  borderBottom: "1px solid #e2e8f0",
},
td: {
  padding: "18px",
  borderBottom: "1px solid #f1f5f9",
  color: "#111827",
  fontSize: "14px",
},

  status: {
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
  },

  pagination: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
    marginTop: "20px",
  },

  pageBtn: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    background: "#2453ff",
    color: "white",
    cursor: "pointer",
  },

};