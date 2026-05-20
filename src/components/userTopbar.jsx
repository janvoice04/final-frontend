import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../Slices/authSlice";
import Logout from "../features/logout";
import { useState } from "react";
import { useSelector } from "react-redux";

export default function UserTopbar() {

  const dispatch = useDispatch();  
  const navigate = useNavigate();
   const username=window.localStorage.getItem("username")


  return (
 <div className="topbar">

  {/* LEFT SECTION */}

  <div className="topbar-left">

    {/* HAMBURGER */}

    
    <div className="welcome">

      <h1>
        Welcome {username} 👋
      </h1>

      <p>
        Track your complaints
        and updates here.
      </p>

    </div>

  </div>

  {/* PROFILE */}

  <div className="profile">
    👤 Citizen
  </div>

</div>
  );
}