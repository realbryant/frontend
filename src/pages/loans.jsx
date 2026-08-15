import { useMemo, useState } from "react";

import {
  CreditCard,
  Search,
  Plus,
  X,
  CheckCircle,
  Clock,
  AlertCircle,
  Wallet,
} from "lucide-react";


const initialLoans = [
  {
    id: "LN-001",
    member: "John Kamau",
    memberId: "SKY-001",
    type: "Business Loan",
    amount: 250000,
    paid: 95000,
    balance: 155000,
    status: "Active",
    date: "10 Aug 2026",
  },

  {
    id: "LN-002",
    member: "Mary Wanjiku",
    memberId: "SKY-002",
    type: "School Fees Loan",
    amount: 150000,
    paid: 60000,
    balance: 90000,
    status: "Active",
    date: "05 Aug 2026",
  },

  {
    id: "LN-003",
    member: "David Mwangi",
    memberId: "SKY-003",
    type: "Emergency Loan",
    amount: 80000,
    paid: 0,
    balance: 80000,
    status: "Pending",
    date: "12 Aug 2026",
  },

  {
    id: "LN-004",
    member: "Grace Njeri",
    memberId: "SKY-004",
    type: "Business Loan",
    amount: 400000,
    paid: 400000,
    balance: 0,
    status: "Completed",
    date: "01 Jul 2026",
  },

  {
    id: "LN-005",
    member: "Peter Otieno",
    memberId: "SKY-005",
    type: "Emergency Loan",
    amount: 50000,
    paid: 10000,
    balance: 40000,
    status: "Active",
    date: "02 Aug 2026",
  },
];


function formatCurrency(amount) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}


export default function Loans() {

  const [loans, setLoans] =
    useState(initialLoans);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [form, setForm] = useState({
    member: "",
    type: "Business Loan",
    amount: "",
  });


  /* ================= STATISTICS ================= */

  const totalLoans = loans.reduce(
    (total, loan) =>
      total + loan.amount,
    0
  );


  const outstandingLoans = loans.reduce(
    (total, loan) =>
      total + loan.balance,
    0
  );


  const activeLoans = loans.filter(
    (loan) =>
      loan.status === "Active"
  ).length;


  const pendingLoans = loans.filter(
    (loan) =>
      loan.status === "Pending"
  ).length;


  /* ================= FILTER ================= */

  const filteredLoans = useMemo(() => {

    return loans.filter((loan) => {

      const value =
        search.toLowerCase();

      const matchesSearch =
        loan.member
          .toLowerCase()
          .includes(value) ||

        loan.memberId
          .toLowerCase()
          .includes(value) ||

        loan.id
          .toLowerCase()
          .includes(value);


      const matchesStatus =
        statusFilter === "All" ||
        loan.status === statusFilter;


      return (
        matchesSearch &&
        matchesStatus
      );

    });

  }, [
    loans,
    search,
    statusFilter,
  ]);


  /* ================= MODAL ================= */

  function openModal() {

    setForm({
      member: "",
      type: "Business Loan",
      amount: "",
    });

    setShowModal(true);

  }


  function handleInput(event) {

    const {
      name,
      value,
    } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

  }


  /* ================= ADD LOAN ================= */

  function handleSubmit(event) {

    event.preventDefault();


    if (
      !form.member ||
      !form.amount
    ) {

      alert(
        "Please fill in all required fields."
      );

      return;
    }


    const amount =
      Number(form.amount);


    if (amount <= 0) {

      alert(
        "Enter a valid loan amount."
      );

      return;
    }


    const newLoan = {

      id: `LN-${String(
        loans.length + 1
      ).padStart(3, "0")}`,

      member: form.member,

      memberId: "SKY-NEW",

      type: form.type,

      amount,

      paid: 0,

      balance: amount,

      status: "Pending",

      date: new Date().toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      ),
    };


    setLoans((previous) => [
      newLoan,
      ...previous,
    ]);


    setShowModal(false);

  }


  /* ================= APPROVE ================= */

  function approveLoan(id) {

    setLoans((previous) =>

      previous.map((loan) =>

        loan.id === id

          ? {
              ...loan,
              status: "Active",
            }

          : loan

      )

    );

  }


  return (

    <div className="loans-page">


      {/* HEADER */}

      <div className="page-heading">

        <div>

          <p className="breadcrumb">
            FINANCE / LOANS
          </p>

          <h1>
            Loans
          </h1>

          <p>
            Manage loan applications,
            repayments and outstanding
            balances.
          </p>

        </div>


        <button
          className="primary-button"
          onClick={openModal}
        >

          <Plus size={18} />

          New Loan

        </button>

      </div>


      {/* STATISTICS */}

      <div className="stats-grid">


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">

              <CreditCard size={22} />

            </div>

          </div>

          <p>
            Total Loans
          </p>

          <h2>
            {formatCurrency(
              totalLoans
            )}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">

              <Wallet size={22} />

            </div>

          </div>

          <p>
            Outstanding
          </p>

          <h2>
            {formatCurrency(
              outstandingLoans
            )}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">

              <CheckCircle
                size={22}
              />

            </div>

          </div>

          <p>
            Active Loans
          </p>

          <h2>
            {activeLoans}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">

              <Clock size={22} />

            </div>

          </div>

          <p>
            Pending Applications
          </p>

          <h2>
            {pendingLoans}
          </h2>

        </div>

      </div>


      {/* LOANS TABLE */}

      <div className="card members-card">


        {/* TOOLBAR */}

        <div className="members-toolbar">


          <div className="member-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search loans..."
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

              <option value="Pending">
                Pending
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Completed">
                Completed
              </option>

            </select>

          </div>

        </div>


        {/* TABLE */}

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>
                  LOAN
                </th>

                <th>
                  MEMBER
                </th>

                <th>
                  TYPE
                </th>

                <th>
                  AMOUNT
                </th>

                <th>
                  PAID
                </th>

                <th>
                  BALANCE
                </th>

                <th>
                  STATUS
                </th>

                <th>
                  ACTION
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredLoans.length === 0 ? (

                <tr>

                  <td
                    colSpan="8"
                    className="empty-state"
                  >
                    No loans found.
                  </td>

                </tr>

              ) : (

                filteredLoans.map(
                  (loan) => (

                    <tr
                      key={loan.id}
                    >

                      <td>

                        <strong>
                          {loan.id}
                        </strong>

                        <div className="table-date">
                          {loan.date}
                        </div>

                      </td>


                      <td>

                        <div className="member-cell">

                          <div className="member-avatar">

                            {loan.member
                              .charAt(0)
                              .toUpperCase()}

                          </div>


                          <div>

                            <strong>
                              {loan.member}
                            </strong>

                            <span>
                              {loan.memberId}
                            </span>

                          </div>

                        </div>

                      </td>


                      <td>

                        {loan.type}

                      </td>


                      <td className="amount">

                        {formatCurrency(
                          loan.amount
                        )}

                      </td>


                      <td className="amount">

                        {formatCurrency(
                          loan.paid
                        )}

                      </td>


                      <td className="amount">

                        {formatCurrency(
                          loan.balance
                        )}

                      </td>


                      <td>

                        <span
                          className={`status ${loan.status.toLowerCase()}`}
                        >

                          {loan.status}

                        </span>

                      </td>


                      <td>

                        {loan.status ===
                          "Pending" ? (

                          <button
                            className="approve-button"
                            onClick={() =>
                              approveLoan(
                                loan.id
                              )
                            }
                          >

                            <CheckCircle
                              size={14}
                            />

                            Approve

                          </button>

                        ) : (

                          <button
                            className="table-action"
                          >

                            View

                          </button>

                        )}

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* APPLICATION MODAL */}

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
                  New Loan Application
                </h2>

                <p>
                  Create a new member
                  loan application.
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
              onSubmit={
                handleSubmit
              }
            >


              <div className="form-group">

                <label>
                  Member *
                </label>

                <input
                  name="member"
                  value={form.member}
                  onChange={
                    handleInput
                  }
                  placeholder="Enter member name"
                />

              </div>


              <div className="form-group">

                <label>
                  Loan Type *
                </label>

                <select
                  name="type"
                  value={form.type}
                  onChange={
                    handleInput
                  }
                >

                  <option>
                    Business Loan
                  </option>

                  <option>
                    Emergency Loan
                  </option>

                  <option>
                    School Fees Loan
                  </option>

                  <option>
                    Development Loan
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label>
                  Loan Amount (KES) *
                </label>

                <input
                  type="number"
                  name="amount"
                  min="1"
                  value={
                    form.amount
                  }
                  onChange={
                    handleInput
                  }
                  placeholder="Enter loan amount"
                />

              </div>


              <div className="loan-note">

                <AlertCircle
                  size={16}
                />

                <span>
                  New applications will
                  initially be marked as
                  <strong>
                    {" "}Pending
                  </strong>
                  until approved.
                </span>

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

                  <Plus size={16} />

                  Submit Application

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>

  );
}