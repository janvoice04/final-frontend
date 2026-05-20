import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./store/store";
import AdminLogin from "./features/AdminLogin";
import AdminRegister from "./features/AdminRegister";
import AdminDashboard from "./features/AdminDashboard";
import AdminHome from "./features/AdminHome";
import ComplaintDetails from "./features/ComplaintDetails";

import AdminComplaintsList from "./features/ComplaintsList";
import UsersList from "./features/UsersList";
import Settings from "./features/Settings";
import UserLogin from "./features/UserLogin";
import UserRegister from "./features/UserRegister"
import UserDashboard from "./features/UserDashboard";
import UserHome from "./features/UserHome";
import UserComplaintsList from "./features/UserComplaintsList";
import PublicIssues from "./features/PublicIssues";
import EditProfile from "./features/EditProfile";
import ProfilePage from "./features/Profile";
import AddIssue from "./features/AddIssue";
import Welcome from "./features/Welcome";


import { createBrowserRouter,RouterProvider } from "react-router-dom";

var router=createBrowserRouter([
  {
    path:"/",
    element:<App></App>,
    children:[
      {
        path:"welcome",
        element: <Welcome></Welcome>
    },
    {
      path:"admin-login",
      element: <AdminLogin></AdminLogin>
    },
    {
      path:"admin-register",
      element: <AdminRegister></AdminRegister>
    },
    {
      path:"/AdminHome",
      element: <AdminHome></AdminHome>,
      children:[
        { path: "dashboard", element: <AdminDashboard /> },
        {path:"complaints",element:<AdminComplaintsList></AdminComplaintsList>},
        {path:"users",element:<UsersList></UsersList>},
        {path:"track-complaint/:id",element:<ComplaintDetails></ComplaintDetails>},
        {path:"profile",element:<ProfilePage></ProfilePage>},
        {
          path:"edit-profile",
          element:<EditProfile></EditProfile>
        }
      ]
    },
    {
      path:"user-login",
      element:<UserLogin></UserLogin>
    },
    {
      path:"user-register",
      element:<UserRegister></UserRegister>
    },
    {
      path:"/UserHome",
      element:<UserHome></UserHome>,
      children:[
        {
          path:"dashboard",
          element:<UserDashboard></UserDashboard>
        },
        {
          path:"add-issue",
          element:<AddIssue></AddIssue>
        },
        {
          path:"my-complaints",
          element:<UserComplaintsList></UserComplaintsList>
        },
        {
          path:"public-issues",
          element:<PublicIssues></PublicIssues>
        },
        {
          path:"profile",
          element:<ProfilePage></ProfilePage>
        },
        {
          path:"edit-profile",
          element:<EditProfile></EditProfile>
        }
        
      ]
    }
  ]
}
])


ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);