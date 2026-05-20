// AdminDashboard.jsx

import React from "react";

import Topbar from "../components/Topbar";
import { useSelector } from "react-redux";

import {
  useGetComplaintsQuery,
  useGetUsersQuery
} from "../server/adminApi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./AdminDashboard.css";

export default function AdminDashboard() {

 

  const {
    data: complaintsData,
    isLoading: complaintsLoading
  } = useGetComplaintsQuery();

  const {
    data: usersData,
    isLoading: usersLoading
  } = useGetUsersQuery();

  if (
    complaintsLoading ||
    usersLoading
  ) {

    return <h2>Loading...</h2>;

  }

  const complaints =
    complaintsData?.issues || [];

  const users =
    usersData?.users || [];

  // COUNTS

  const totalComplaints =
    complaints.length;

  const resolvedCount =
    complaints.filter(
      (item) =>
        item.issue_status ===
        "Resolved"
    ).length;

  const pendingCount =
    complaints.filter(
      (item) =>
        item.issue_status ===
        "Pending"
    ).length;

  const assignedCount =
    complaints.filter(
      (item) =>
        item.issue_status ===
        "Assigned"
    ).length;
    // MONTHLY COMPLAINTS DATA

const monthlyData = [

  { month: "Jan", complaints: 0 },
  { month: "Feb", complaints: 0 },
  { month: "Mar", complaints: 0 },
  { month: "Apr", complaints: 0 },
  { month: "May", complaints: 0 },
  { month: "Jun", complaints: 0 },
  { month: "Jul", complaints: 0 },
  { month: "Aug", complaints: 0 },
  { month: "Sep", complaints: 0 },
  { month: "Oct", complaints: 0 },
  { month: "Nov", complaints: 0 },
  { month: "Dec", complaints: 0 },

];

complaints.forEach((item) => {

  const date =
    new Date(item.issue_date);

  const monthIndex =
    date.getMonth();

  monthlyData[monthIndex]
    .complaints += 1;

});

  return (

    <div className="main">

      <Topbar />

      {/* CARDS */}

      <div className="cards">

        {/* TOTAL */}

        <div className="card blue">

          <div className="card-top">

            <div className="icon blue-icon">
              📄
            </div>

            <div>

              <p>
                Total Complaints
              </p>

              <h2>
                {totalComplaints}
              </h2>

            </div>

          </div>

        </div>

        {/* RESOLVED */}

        <div className="card green">

          <div className="card-top">

            <div className="icon green-icon">
              ✔
            </div>

            <div>

              <p>
                Resolved
              </p>

              <h2>
                {resolvedCount}
              </h2>

            </div>

          </div>

        </div>

        {/* ASSIGNED */}

        <div className="card yellow">

          <div className="card-top">

            <div className="icon yellow-icon">
              🕒
            </div>

            <div>

              <p>
                Assigned
              </p>

              <h2>
                {assignedCount}
              </h2>

            </div>

          </div>

        </div>

        {/* USERS */}

        <div className="card orange">

          <div className="card-top">

            <div className="icon orange-icon">
              👥
            </div>

            <div>

              <p>
                Total Users
              </p>

              <h2>
                {users.length}
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* MIDDLE */}

      <div className="middle">

        <div className="chart-box"  >

          <h2>
            Complaints Overview
          </h2>

          <div className="chart" style={{
    width: "100%",
    height: "350px",
    minWidth: "0",
  }}>
            <ResponsiveContainer  width="100%"
    height="100%">

    <LineChart data={monthlyData}>

      <CartesianGrid
        strokeDasharray="3 3"
      />

      <XAxis dataKey="month" />

      <YAxis />

      <Tooltip />

      <Line
        type="monotone"
        dataKey="complaints"
        stroke="#2453ff"
        strokeWidth={3}
      />

    </LineChart>

  </ResponsiveContainer>

          </div>

        </div>

        <div className="recent-box">

          <h2>
            Recent Complaints
          </h2>

          {
            complaints.slice().reverse()
              .slice(0, 3)
              .map((item) => (

                <div
                  className="complaint"
                  key={item._id}
                >

                  <div>
                    {item.issue_name}
                  </div>

                  <span
                    className={`status ${
                      item.issue_status ===
                      "Resolved"

                        ? "resolved"

                        : item.issue_status ===
                          "Assigned"

                        ? "progress"

                        : "rejected"
                    }`}
                  >

                    {item.issue_status}

                  </span>

                </div>

              ))
          }

        </div>

      </div>

    </div>

  );

}