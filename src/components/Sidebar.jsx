// AdminSidebar.jsx

import { NavLink } from "react-router-dom";
import { useState } from "react";
import Logout from "../features/logout.jsx";

export default function Sidebar() {
  const [logout, setLogout] = useState(false);

  return (

    <div className="dashsidebar">
      {logout && <Logout setLogOut={setLogout}/>}

      <div className="logo">

        🛠 Admin Panel

        <p>
          Manage complaints and users
        </p>

      </div>

      <ul className="menu">

        <li>
          <NavLink
            to="/AdminHome/dashboard"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            📊 Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/AdminHome/complaints"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            📄 Complaints
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/AdminHome/users"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            👥 Users
          </NavLink>
        </li>
        <li>
          <NavLink 
          to="/AdminHome/profile"
          className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            >
            👤 Profile
            </NavLink>

        </li>

        <li>
          <button onClick={()=>{setLogout(true)}} >
            🚪 Logout
          </button>
        </li>

      </ul>

    </div>

  );

}