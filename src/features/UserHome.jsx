import React, { useState} from "react";

import { Outlet } from "react-router-dom";

import UserSidebar from "../components/userSidebar.jsx";

import "./UserDashboard.css";

export default function UserHome() {
   


  return (

    <div className="dashboardContainer">

      <UserSidebar />
         
    
<div className="main-section"><Outlet /></div>
          

        </div>

  );

}