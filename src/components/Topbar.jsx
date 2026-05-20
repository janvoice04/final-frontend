// AdminTopbar.jsx

import React from "react";
import { useSelector } from "react-redux";

export default function Topbar() {
 const username=window.localStorage.getItem("username")
  return (

    <div className="topbar">

      <div className="topbar-left">

        <div className="welcome">

          <h1>
            Welcome {username} 👋
          </h1>

          <p>
            Monitor complaints and platform activity.
          </p>

        </div>

      </div>

      <div className="profile">

        👤 Admin

      </div>

    </div>

  );

}