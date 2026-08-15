import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
  Users,
  UserCheck,
  UserPlus,
  X,
} from "lucide-react";

const initialMembers = [
  {
    id: "SKY-001",
    name: "John Kamau",
    phone: "0712 345 678",
    email: "john@example.com",
    savings: 85000,
    status: "Active",
    joined: "12 Jan 2025",
  },
  {
    id: "SKY-002",
    name: "Mary Wanjiku",
    phone: "0722 456 789",
    email: "mary@example.com",
    savings: 125000,
    status: "Active",
    joined: "18 Feb 2025",
  },
  {
    id: "SKY-003",
    name: "David Mwangi",
    phone: "0733 567 890",
    email: "david@example.com",
    savings: 45000,
    status: "Pending",
    joined: "05 Mar 2025",
  },
  {
    id: "SKY-004",
    name: "Grace Njeri",
    phone: "0744 678 901",
    email: "grace@example.com",
    savings: 210000,
    status: "Active",
    joined: "21 Mar 2025",
  },
  {
    id: "SKY-005",
    name: "Peter Otieno",
    phone: "0755 789 012",
    email: "peter@example.com",
    savings: 67500,
    status: "Inactive",
    joined: "02 Apr 2025",
  },
  {
    id: "SKY-006",
    name: "Sarah Akinyi",
    phone: "0766 890 123",
    email: "sarah@example.com",
    savings: 98000,
    status: "Active",
    joined: "16 Apr 2025",
  },
];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Members() {
  const [members, setMembers] = useState(initialMembers);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [selectedMember, setSelectedMember] =
    useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    savings: "",
    status: "Active",
  });

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        member.name.toLowerCase().includes(searchText) ||
        member.id.toLowerCase().includes(searchText) ||
        member.phone.includes(searchText) ||
        member.email.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        member.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [members, search, statusFilter]);

  const totalMembers = members.length;

  const activeMembers = members.filter(
    (member) => member.status === "Active"
  ).length;

  const pendingMembers = members.filter(
    (member) => member.status === "Pending"
  ).length;

  const totalSavings = members.reduce(
    (total, member) => total + member.savings,
    0
  );

  function openAddModal() {
    setSelectedMember(null);

    setForm({
      name: "",
      phone: "",
      email: "",
      savings: "",
      status: "Active",
    });

    setShowModal(true);
  }

  function openEditModal(member) {
    setSelectedMember(member);

    setForm({
      name: member.name,
      phone: member.phone,
      email: member.email,
      savings: member.savings,
      status: member.status,
    });

    setShowModal(true);
  }

  function handleInput(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !form.name ||
      !form.phone ||
      !form.email
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (selectedMember) {
      setMembers((previous) =>
        previous.map((member) =>
          member.id === selectedMember.id
            ? {
                ...member,
                name: form.name,
                phone: form.phone,
                email: form.email,
                savings: Number(form.savings) || 0,
                status: form.status,
              }
            : member
        )
      );
    } else {
      const newMember = {
        id: `SKY-${String(
          members.length + 1
        ).padStart(3, "0")}`,
        name: form.name,
        phone: form.phone,
        email: form.email,
        savings: Number(form.savings) || 0,
        status: form.status,
        joined: new Date().toLocaleDateString(
          "en-GB",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }
        ),
      };

      setMembers((previous) => [
        newMember,
        ...previous,
      ]);
    }

    setShowModal(false);
  }

  function deleteMember(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this member?"
    );

    if (!confirmed) return;

    setMembers((previous) =>
      previous.filter(
        (member) => member.id !== id
      )
    );
  }

  function viewMember(member) {
    alert(
      `Member: ${member.name}\nID: ${member.id}\nPhone: ${member.phone}\nSavings: ${formatCurrency(
        member.savings
      )}`
    );
  }

  return (
    <div className="members-page">

      {/* HEADER */}

      <div className="page-heading">

        <div>
          <p className="breadcrumb">
            MANAGEMENT / MEMBERS
          </p>

          <h1>Members</h1>

          <p>
            Manage SACCO members and their
            account information.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={openAddModal}
        >
          <Plus size={18} />
          Add Member
        </button>

      </div>


      {/* STATISTICS */}

      <div className="stats-grid">

        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">
              <Users size={22} />
            </div>

          </div>

          <p>Total Members</p>

          <h2>
            {totalMembers.toLocaleString()}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">
              <UserCheck size={22} />
            </div>

          </div>

          <p>Active Members</p>

          <h2>
            {activeMembers.toLocaleString()}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">
              <UserPlus size={22} />
            </div>

          </div>

          <p>Pending Members</p>

          <h2>
            {pendingMembers.toLocaleString()}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">
              <Users size={22} />
            </div>

          </div>

          <p>Total Savings</p>

          <h2>
            {formatCurrency(totalSavings)}
          </h2>

        </div>

      </div>


      {/* MEMBER TABLE */}

      <div className="card members-card">

        <div className="members-toolbar">

          <div className="member-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search members..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>


          <div className="member-filters">

            <div className="filter-box">

              <Filter size={16} />

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(
                    event.target.value
                  )
                }
              >

                <option value="All">
                  All Status
                </option>

                <option value="Active">
                  Active
                </option>

                <option value="Pending">
                  Pending
                </option>

                <option value="Inactive">
                  Inactive
                </option>

              </select>

            </div>

          </div>

        </div>


        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>MEMBER</th>

                <th>CONTACT</th>

                <th>SAVINGS</th>

                <th>JOINED</th>

                <th>STATUS</th>

                <th>ACTIONS</th>

              </tr>

            </thead>


            <tbody>

              {filteredMembers.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="empty-state"
                  >
                    No members found.
                  </td>

                </tr>

              ) : (

                filteredMembers.map(
                  (member) => (

                    <tr key={member.id}>

                      <td>

                        <div className="member-cell">

                          <div className="member-avatar">
                            {member.name
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div>

                            <strong>
                              {member.name}
                            </strong>

                            <span>
                              {member.id}
                            </span>

                          </div>

                        </div>

                      </td>


                      <td>

                        <div className="contact-cell">

                          <strong>
                            {member.phone}
                          </strong>

                          <span>
                            {member.email}
                          </span>

                        </div>

                      </td>


                      <td className="amount">

                        {formatCurrency(
                          member.savings
                        )}

                      </td>


                      <td>
                        {member.joined}
                      </td>


                      <td>

                        <span
                          className={`status ${member.status.toLowerCase()}`}
                        >
                          {member.status}
                        </span>

                      </td>


                      <td>

                        <div className="action-buttons">

                          <button
                            title="View"
                            onClick={() =>
                              viewMember(member)
                            }
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            title="Edit"
                            onClick={() =>
                              openEditModal(member)
                            }
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            title="Delete"
                            className="delete-action"
                            onClick={() =>
                              deleteMember(
                                member.id
                              )
                            }
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* ADD / EDIT MODAL */}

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
                  {selectedMember
                    ? "Edit Member"
                    : "Add New Member"}
                </h2>

                <p>
                  Enter the member's
                  information below.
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
              onSubmit={handleSubmit}
              className="member-form"
            >

              <div className="form-group">

                <label>
                  Full Name *
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleInput}
                  placeholder="Enter full name"
                />

              </div>


              <div className="form-row">

                <div className="form-group">

                  <label>
                    Phone Number *
                  </label>

                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleInput}
                    placeholder="07XX XXX XXX"
                  />

                </div>


                <div className="form-group">

                  <label>
                    Email *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleInput}
                    placeholder="member@email.com"
                  />

                </div>

              </div>


              <div className="form-row">

                <div className="form-group">

                  <label>
                    Initial Savings
                  </label>

                  <input
                    type="number"
                    name="savings"
                    value={form.savings}
                    onChange={handleInput}
                    placeholder="0"
                  />

                </div>


                <div className="form-group">

                  <label>
                    Status
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleInput}
                  >

                    <option value="Active">
                      Active
                    </option>

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Inactive">
                      Inactive
                    </option>

                  </select>

                </div>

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
                  {selectedMember
                    ? "Update Member"
                    : "Add Member"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}