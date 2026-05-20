import { NavLink } from "react-router-dom";
import { useState } from "react";
import Logout from "../features/logout.jsx";

export default function Sidebar() {
  const [logout,setLogout]=useState(false)
  return (
    <div className="dashsidebar">
      {logout && <Logout setLogOut={setLogout}/>}

      <div className="logo">
        🏛 JanVoice

        <p>
          Your voice, our action.
        </p>
      </div>

      <ul className="menu">

        <li>
          <NavLink
            to="/UserHome/dashboard"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            🏠 Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/UserHome/add-issue"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            📢 Report Issue
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/UserHome/my-complaints"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            📄 My Complaints
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/UserHome/public-issues"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            🌐 Public Issues
          </NavLink>
        </li>

  

        <li>
          <NavLink
            to="/UserHome/profile"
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