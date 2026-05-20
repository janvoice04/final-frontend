import React, { useEffect, useState } from "react";

import { useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";

import UserSidebar from "../components/userSidebar.jsx";
import UserTopbar from "../components/userTopbar.jsx";

import "./UserDashboard.css";

import {
  useGetmyIssuesByStatusMutation
} from "../server/userApi.js";

export default function UserDashboard() {

  const navigate = useNavigate();

  const { userId } =
    useSelector((state) => state.auth);

  const [
    getmyIssuesByStatus
  ] =
  useGetmyIssuesByStatusMutation();

  // STATES

  const [
    totalComplaints,
    setTotalComplaints
  ] = useState(0);

  const [
    resolvedCount,
    setResolvedCount
  ] = useState(0);

  const [
    assignedCount,
    setAssignedCount
  ] = useState(0);

  const [
    pendingCount,
    setPendingCount
  ] = useState(0);

  const [
    complaintsLoading,
    setComplaintsLoading
  ] = useState(true);

  // AUTH CHECK

  useEffect(() => {

    const storedToken =
      localStorage.getItem("token");

    const storedRole =
      localStorage.getItem("role");

    if (
      !storedToken ||
      storedRole?.toLowerCase() !== "user"
    ) {

      navigate("/user-login", {
        replace: true,
      });

    }

  }, [navigate]);

  // FETCH COUNTS

  useEffect(() => {

    async function fetchData() {

      try {

        // TOTAL

        const totalData =
          await getmyIssuesByStatus({

            userId,

            issue_status: "all",

          }).unwrap();

        setTotalComplaints(
          totalData.length
        );

        // RESOLVED

        const resolvedData =
          await getmyIssuesByStatus({

            userId,

            issue_status:
              "Resolved",

          }).unwrap();

        setResolvedCount(
          resolvedData.length
        );

        // ASSIGNED

        const assignedData =
          await getmyIssuesByStatus({

            userId,

            issue_status:
              "Assigned",

          }).unwrap();

        setAssignedCount(
          assignedData.length
        );

        // PENDING

        const pendingData =
          await getmyIssuesByStatus({

            userId,

            issue_status:
              "Pending",

          }).unwrap();

        setPendingCount(
          pendingData.length
        );

      }

      catch (err) {

        console.log(err);

      }

      finally {

        setComplaintsLoading(false);

      }

    }

    if (userId) {

      fetchData();

    }

  }, [userId, getmyIssuesByStatus]);

  // LOADING

  if (complaintsLoading) {

    return <h2>Loading...</h2>;

  }

  return (

      <div className="main">

       <UserTopbar />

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

          {/* PENDING */}

          <div className="card orange">

            <div className="card-top">

              <div className="icon orange-icon">
                ✖
              </div>

              <div>

                <p>
                  Pending
                </p>

                <h2>
                  {pendingCount}
                </h2>

              </div>

            </div>

          </div>

        </div>

        {/* QUICK ACTIONS */}

        <div className="actions">

          <h2>
            Quick Actions
          </h2>

          <div className="buttons" >

            <button
              type="button" onClick={()=>{navigate("/UserHome/add-issue")}}
            >
              + Report Complaint
            </button>

            
            <button
              type="button" onClick={()=>{navigate("/UserHome/my-complaints")}}
            >
              📄 View Complaints
            </button>

          </div>

        </div>

      </div>

  );

}