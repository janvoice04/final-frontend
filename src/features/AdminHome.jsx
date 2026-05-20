// AdminHome.jsx

import React from "react";

import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";

import "./AdminDashboard.css";

export default function AdminHome() {

  return (

    <div className="dashboardContainer">

      <Sidebar />

      <div className="main-section">

        <Outlet />

      </div>

    </div>

  );

}