// Users.jsx

import React, {
  useState,
} from "react";

import {
  FaEdit,
  FaTrash,
  FaEye,
} from "react-icons/fa";

import {
  useGetUsersQuery,
  useLazyGetUsersQuery,
} from "../server/adminApi";

import "./Users.css";

export default function UsersList() {

  const {
    data,
    isLoading,
    isError,
  } = useGetUsersQuery();

  const users =
    data?.users || [];

  // Search State

  const [search, setSearch] =
    useState("");

  // Pagination

  const [
    currentPage,
    setCurrentPage
  ] = useState(1);

  const usersPerPage = 10;

  // Filter Users

  const filteredUsers =
    users.filter((user) =>

      user.username
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // PAGINATION

  const indexOfLast =
    currentPage *
    usersPerPage;

  const indexOfFirst =
    indexOfLast -
    usersPerPage;

  const currentUsers =
    filteredUsers.slice(
      indexOfFirst,
      indexOfLast
    );

  const totalPages =
    Math.ceil(
      filteredUsers.length /
      usersPerPage
    );

  if (isLoading) {

    return <h2>Loading...</h2>;

  }

  if (isError) {

    return (
      <h2>
        Error fetching users
      </h2>
    );
  }

  return (

    <div className="users-container">

      <div className="users-card">

        {/* Top */}

        <div className="top-bar">

          <div>

            <h2>
              Users
            </h2>

            <p>
              Manage registered
              users
            </p>

          </div>

          <div className="actions">

            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

            <button>
              Filter
            </button>

          </div>

        </div>

        {/* Table */}

        <table>

          <thead>

            <tr>

              <th>
                Name
              </th>

              <th>
                Email
              </th>

              <th>
                Phone
              </th>

              <th>
                Role
              </th>

              <th>
                Joined
              </th>

            </tr>

          </thead>

          <tbody>

            {currentUsers.map(
              (user) => (

                <tr
                  key={user._id}
                >

                  <td>
                    {
                      user.username
                    }
                  </td>

                  <td>
                    {user.email}
                  </td>

                  <td>
                    {
                      user.phoneno
                    }
                  </td>

                  <td>

                    <span className="active-status">
                      {user.role}
                    </span>

                  </td>

                  <td>
                    {new Date(
                      user.date
                    ).toLocaleDateString()}
                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

        {/* Pagination */}

        <div className="pagination">

          <button
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage(
                currentPage - 1
              )
            }
            className="pageBtn"
          >

            Previous

          </button>

          <span>
            {currentPage} / {totalPages}
          </span>

          <button
            disabled={
              currentPage ===
              totalPages
            }
            onClick={() =>
              setCurrentPage(
                currentPage + 1
              )
            }
            className="pageBtn"
          >

            Next

          </button>

        </div>

      </div>

    </div>
  );
}