import React, {
  useMemo,
  useState,
} from "react";

import {
  useSelector,
} from "react-redux";

import {
  useGetComplaintsQuery,
  useLazyGetComplaintsQuery,
} from "../server/adminApi";

import {
  useSupportIssueMutation,
} from "../server/userApi";

export default function PublicIssues() {

  const {
    data: complaints,
    isLoading,
    isError,
  } = useGetComplaintsQuery();

  const [fetchComplaints] =
    useLazyGetComplaintsQuery();

  const [supportIssue] =
    useSupportIssueMutation();

  const { userId, role } =
    useSelector(
      (state) => state.auth
    );

  const [search, setSearch] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  // FILTERED ISSUES
  const filteredComplaints =
    useMemo(() => {

      return complaints?.issues?.filter(
        (c) => {

          // SEARCH
          const matchSearch =

            c.issue_name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              )

            ||

            c.issue_description
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          // STATUS FILTER
          const matchStatus =

            statusFilter ===
            "All"

            ||

            c.issue_status ===
            statusFilter;

          return (
            matchSearch &&
            matchStatus
          );
        }
      );

    }, [
      complaints,
      search,
      statusFilter,
    ]);

  // SUPPORT BUTTON
  const handleSupport =
    async (issueId) => {

      try {

        const response =
          await supportIssue({

            issueId,
            userId,

          }).unwrap();

        fetchComplaints();

        alert(response.msg);

      } catch (err) {

        console.log(err);

        alert(
          "Error supporting issue"
        );
      }
    };

  // LOADING
  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  // ERROR
  if (isError) {
    return (
      <h2>
        Error loading issues
      </h2>
    );
  }

  return (

    <div style={styles.container}>

      {/* HERO */}

      <div style={styles.heroSection}>

        <div>

          <h1 style={styles.heading}>
            Public Complaints
          </h1>

          <p style={styles.subText}>
            Explore public issues
            reported by citizens
            and support problems
            affecting your area.
          </p>

        </div>

        <div style={styles.statsContainer}>

          <div style={styles.statCard}>

            <h2 style={styles.statNumber}>
              {
                complaints?.issues
                  ?.length || 0
              }
            </h2>

            <p>Total Issues</p>

          </div>

          <div style={styles.statCard}>

            <h2 style={styles.statNumber}>
              {
                complaints?.issues
                  ?.filter(
                    (i) =>
                      i.issue_status ===
                      "Resolved"
                  ).length
              }
            </h2>

            <p>Resolved</p>

          </div>

          <div style={styles.statCard}>

            <h2 style={styles.statNumber}>
              {
                complaints?.issues
                  ?.filter(
                    (i) =>
                      i.issue_status ===
                      "Assigned"
                  ).length
              }
            </h2>

            <p>In Progress</p>

          </div>

        </div>

      </div>

      {/* CONTROLS */}

      <div style={styles.controls}>

        {/* SEARCH */}

        <input
          type="text"
          placeholder=
          "Search complaints..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={styles.searchInput}
        />

        {/* FILTERS */}

        <div style={styles.filterButtons}>

          {
            [
              "All",
              "Pending",
              "Assigned",
              "Resolved",
            ].map((status) => (

              <button

                key={status}

                onClick={() =>
                  setStatusFilter(
                    status
                  )
                }

                style={
                  statusFilter ===
                  status

                  ?

                  styles.activeButton

                  :

                  styles.filterButton
                }
              >

                {status}

              </button>
            ))
          }

        </div>

      </div>

      {/* ISSUE LIST */}

      <div style={styles.grid}>

        {
          filteredComplaints
            ?.length > 0

          ?

          filteredComplaints.map(
            (c) => (

            <div
              key={c._id}
              style={styles.card}
            >

              {/* IMAGE */}

              <img

                src={`https://final-backend-ava6.onrender.com/uploads/${c.issue_image}`}

                alt="issue"

                style={styles.image}
              />

              {/* CONTENT */}

              <div style={styles.cardBody}>

                <div style={styles.cardTop}>

                  <h2 style={styles.issueTitle}>
                    {c.issue_name}
                  </h2>

                  <span
                    style={{
                      ...styles.status,

                      background:
                        c.issue_status ===
                        "Resolved"
                          ? "#dcfce7"
                          : c.issue_status ===
                            "Assigned"
                          ? "#fef3c7"
                          : "#e0e7ff",

                      color:
                        c.issue_status ===
                        "Resolved"
                          ? "green"
                          : c.issue_status ===
                            "Assigned"
                          ? "#d97706"
                          : "#4338ca",
                    }}
                  >
                    {c.issue_status}
                  </span>

                </div>

                <p style={styles.description}>
                  {
                    c.issue_description
                  }
                </p>

                <p style={styles.location}>
                  📍
                  {" "}
                  {c.issue_address}
                </p>

                <div style={styles.bottomRow}>

                  <p>
                    👥
                    {" "}
                    {
                      c
                      ?.affectedUsers
                      ?.length || 0
                    }
                    {" "}
                    affected
                  </p>

                  {
                    role === "user"

                    &&
                    c.issue_status !==
                    "Resolved" &&

                    c.userId
                    ?.toString()

                    !==

                    userId
                    ?.toString()

                    && (

                      <button

                        style={styles.supportBtn}

                        onClick={() =>
                          handleSupport(
                            c._id
                          )
                        }
                      >

                        Support Issue

                      </button>
                    )
                  }

                </div>

              </div>

            </div>
          ))

          :

          <div style={styles.noData}>
            No complaints found
          </div>
        }

      </div>

    </div>
  );
}

const styles = {

  container: {
    padding: "30px",
    background: "#f5f7fb",
    minHeight: "100vh",
  },

  heroSection: {
    background: "#fff",
    borderRadius: "18px",
    padding: "30px",
    marginBottom: "30px",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
  },

  heading: {
    fontSize: "34px",
    color: "#111827",
    marginBottom: "10px",
  },

  subText: {
    color: "#6b7280",
    maxWidth: "500px",
  },

  statsContainer: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },

  statCard: {
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "14px",
    minWidth: "140px",
    textAlign: "center",
  },

  statNumber: {
    color: "#2563eb",
    marginBottom: "5px",
  },

  controls: {
    display: "flex",
    justifyContent:
      "space-between",
    gap: "20px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },

  searchInput: {
    flex: 1,
    minWidth: "260px",
    padding: "14px",
    borderRadius: "12px",
    border:
      "1px solid #d1d5db",
    outline: "none",
    fontSize: "15px",
  },

  filterButtons: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },

  filterButton: {
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    background: "#fff",
    fontWeight: "500",
  },

  activeButton: {
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    background: "#2563eb",
    color: "#fff",
    fontWeight: "500",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(340px,1fr))",
    gap: "25px",
    overflow:"scroll",
  },

  card: {
    background: "#fff",
    borderRadius: "18px",
    overflow: "hidden",
    boxShadow:
      "0 4px 14px rgba(0,0,0,0.06)",
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
  },

  cardBody: {
    padding: "18px",
  },

  cardTop: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginBottom: "12px",
  },

  issueTitle: {
    fontSize: "20px",
    color: "#111827",
  },

  description: {
    color: "#6b7280",
    marginBottom: "12px",
    lineHeight: "1.5",
  },

  location: {
    marginBottom: "16px",
    color: "#374151",
  },

  status: {
    padding: "8px 14px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
  },

  bottomRow: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  },

  supportBtn: {
    border: "none",
    background: "#2563eb",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "500",
  },

  noData: {
    background: "#fff",
    padding: "50px",
    textAlign: "center",
    borderRadius: "18px",
    color: "#6b7280",
  },
};