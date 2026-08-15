import { useMemo, useState } from "react";
import {
  Users as UsersIcon,
  UserPlus,
  Search,
  ShieldCheck,
  MoreVertical,
  X,
  CheckCircle,
} from "lucide-react";

const initialUsers = [
  {
    id: "USR-001",
    name: "Admin User",
    email: "admin@skylersacco.com",
    phone: "0712345678",
    role: "Administrator",
    status: "Active",
  },
  {
    id: "USR-002",
    name: "James Mwangi",
    email: "james@skylersacco.com",
    phone: "0723456789",
    role: "Manager",
    status: "Active",
  },
  {
    id: "USR-003",
    name: "Mary Wanjiku",
    email: "mary@skylersacco.com",
    phone: "0734567890",
    role: "Loan Officer",
    status: "Active",
  },
  {
    id: "USR-004",
    name: "Peter Otieno",
    email: "peter@skylersacco.com",
    phone: "0745678901",
    role: "Cashier",
    status: "Inactive",
  },
];

const roles = [
  "Administrator",
  "Manager",
  "Loan Officer",
  "Cashier",
  "Accountant",
];

function getInitials(name) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Users() {
  const [users, setUsers] =
    useState(initialUsers);

  const [search, setSearch] = useState("");

  const [roleFilter, setRoleFilter] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [openMenu, setOpenMenu] =
    useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Loan Officer",
    status: "Active",
  });

  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  const adminUsers = users.filter(
    (user) =>
      user.role === "Administrator"
  ).length;

  const filteredUsers = useMemo(() => {
    const value =
      search.toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        user.name
          .toLowerCase()
          .includes(value) ||
        user.email
          .toLowerCase()
          .includes(value) ||
        user.id
          .toLowerCase()
          .includes(value);

      const matchesRole =
        roleFilter === "All" ||
        user.role === roleFilter;

      return (
        matchesSearch &&
        matchesRole
      );
    });
  }, [users, search, roleFilter]);

  function openAddUser() {
    setForm({
      name: "",
      email: "",
      phone: "",
      role: "Loan Officer",
      status: "Active",
    });

    setShowModal(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.phone
    ) {
      alert(
        "Please complete all required fields."
      );
      return;
    }

    const newUser = {
      id: `USR-${String(
        users.length + 1
      ).padStart(3, "0")}`,
      ...form,
    };

    setUsers((previous) => [
      ...previous,
      newUser,
    ]);

    setShowModal(false);
  }

  function toggleStatus(id) {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : user
      )
    );

    setOpenMenu(null);
  }

  return (
    <div className="users-page">

      {/* HEADER */}

      <div className="page-heading">

        <div>

          <p className="breadcrumb">
            ADMINISTRATION / USERS
          </p>

          <h1>
            User Management
          </h1>

          <p>
            Manage system users, roles and
            access permissions.
          </p>

        </div>

        <button
          className="primary-button"
          onClick={openAddUser}
        >
          <UserPlus size={18} />
          Add User
        </button>

      </div>


      {/* STATISTICS */}

      <div className="stats-grid">

        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <UsersIcon size={22} />
            </div>
          </div>

          <p>Total Users</p>

          <h2>
            {users.length}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <CheckCircle size={22} />
            </div>
          </div>

          <p>Active Users</p>

          <h2>
            {activeUsers}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <ShieldCheck size={22} />
            </div>
          </div>

          <p>Administrators</p>

          <h2>
            {adminUsers}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <ShieldCheck size={22} />
            </div>
          </div>

          <p>Available Roles</p>

          <h2>
            {roles.length}
          </h2>

        </div>

      </div>


      {/* USERS TABLE */}

      <div className="card members-card">

        <div className="members-toolbar">

          <div className="member-search">

            <Search size={18} />

            <input
              placeholder="Search users..."
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
            />

          </div>


          <div className="filter-box">

            <select
              value={roleFilter}
              onChange={(event) =>
                setRoleFilter(
                  event.target.value
                )
              }
            >

              <option value="All">
                All Roles
              </option>

              {roles.map((role) => (
                <option
                  key={role}
                  value={role}
                >
                  {role}
                </option>
              ))}

            </select>

          </div>

        </div>


        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>USER</th>

                <th>CONTACT</th>

                <th>ROLE</th>

                <th>STATUS</th>

                <th>ACTION</th>

              </tr>

            </thead>


            <tbody>

              {filteredUsers.map(
                (user) => (

                  <tr key={user.id}>

                    <td>

                      <div className="member-cell">

                        <div className="member-avatar">
                          {getInitials(
                            user.name
                          )}
                        </div>

                        <div>

                          <strong>
                            {user.name}
                          </strong>

                          <span>
                            {user.id}
                          </span>

                        </div>

                      </div>

                    </td>


                    <td>

                      <div className="user-contact">

                        <strong>
                          {user.email}
                        </strong>

                        <span>
                          {user.phone}
                        </span>

                      </div>

                    </td>


                    <td>

                      <span className="role-badge">
                        {user.role}
                      </span>

                    </td>


                    <td>

                      <span
                        className={
                          user.status ===
                          "Active"
                            ? "status completed"
                            : "status inactive"
                        }
                      >
                        {user.status}
                      </span>

                    </td>


                    <td>

                      <div className="action-wrapper">

                        <button
                          className="icon-button"
                          onClick={() =>
                            setOpenMenu(
                              openMenu ===
                                user.id
                                ? null
                                : user.id
                            )
                          }
                        >

                          <MoreVertical
                            size={17}
                          />

                        </button>


                        {openMenu ===
                          user.id && (

                          <div className="action-menu">

                            <button
                              onClick={() =>
                                toggleStatus(
                                  user.id
                                )
                              }
                            >

                              {user.status ===
                              "Active"
                                ? "Deactivate"
                                : "Activate"}

                            </button>

                          </div>

                        )}

                      </div>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* ADD USER MODAL */}

      {showModal && (

        <div
          className="modal-overlay"
          onClick={() =>
            setShowModal(false)
          }
        >

          <div
            className="modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="modal-header">

              <div>

                <h2>
                  Add New User
                </h2>

                <p>
                  Create a new ERP system
                  user.
                </p>

              </div>


              <button
                className="close-modal"
                onClick={() =>
                  setShowModal(false)
                }
              >
                <X size={20} />
              </button>

            </div>


            <form
              className="member-form"
              onSubmit={handleSubmit}
            >

              <div className="form-group">

                <label>
                  Full Name *
                </label>

                <input
                  value={form.name}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      name:
                        event.target.value,
                    })
                  }
                  placeholder="Enter full name"
                />

              </div>


              <div className="form-group">

                <label>
                  Email *
                </label>

                <input
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      email:
                        event.target.value,
                    })
                  }
                  placeholder="user@example.com"
                />

              </div>


              <div className="form-group">

                <label>
                  Phone *
                </label>

                <input
                  value={form.phone}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      phone:
                        event.target.value,
                    })
                  }
                  placeholder="07XXXXXXXX"
                />

              </div>


              <div className="form-group">

                <label>
                  Role
                </label>

                <select
                  value={form.role}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      role:
                        event.target.value,
                    })
                  }
                >

                  {roles.map((role) => (

                    <option
                      key={role}
                      value={role}
                    >
                      {role}
                    </option>

                  ))}

                </select>

              </div>


              <div className="form-group">

                <label>
                  Status
                </label>

                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      status:
                        event.target.value,
                    })
                  }
                >

                  <option>
                    Active
                  </option>

                  <option>
                    Inactive
                  </option>

                </select>

              </div>


              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setShowModal(false)
                  }
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="primary-button"
                >

                  <UserPlus size={16} />

                  Create User

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}