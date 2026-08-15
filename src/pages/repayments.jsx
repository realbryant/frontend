import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Wallet,
  CheckCircle,
  Clock,
  X,
} from "lucide-react";

const initialLoans = [
  {
    id: "LN-001",
    member: "John Kamau",
    memberId: "SKY-001",
    loanType: "Business Loan",
    principal: 250000,
    paid: 95000,
    balance: 155000,
  },
  {
    id: "LN-002",
    member: "Mary Wanjiku",
    memberId: "SKY-002",
    loanType: "School Fees Loan",
    principal: 150000,
    paid: 60000,
    balance: 90000,
  },
  {
    id: "LN-005",
    member: "Peter Otieno",
    memberId: "SKY-005",
    loanType: "Emergency Loan",
    principal: 50000,
    paid: 10000,
    balance: 40000,
  },
];

const initialPayments = [
  {
    id: "PAY-001",
    member: "John Kamau",
    loanId: "LN-001",
    amount: 15000,
    method: "M-PESA",
    date: "12 Aug 2026",
    status: "Completed",
  },
  {
    id: "PAY-002",
    member: "Mary Wanjiku",
    loanId: "LN-002",
    amount: 10000,
    method: "Cash",
    date: "11 Aug 2026",
    status: "Completed",
  },
  {
    id: "PAY-003",
    member: "Peter Otieno",
    loanId: "LN-005",
    amount: 5000,
    method: "Bank",
    date: "10 Aug 2026",
    status: "Completed",
  },
];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Repayments() {
  const [loans, setLoans] = useState(initialLoans);

  const [payments, setPayments] =
    useState(initialPayments);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] =
    useState(false);

  const [form, setForm] = useState({
    loanId: "",
    amount: "",
    method: "M-PESA",
  });

  const totalOutstanding = loans.reduce(
    (sum, loan) => sum + loan.balance,
    0
  );

  const totalPaid = loans.reduce(
    (sum, loan) => sum + loan.paid,
    0
  );

  const totalPayments = payments.reduce(
    (sum, payment) => sum + payment.amount,
    0
  );

  const filteredLoans = useMemo(() => {
    const value = search.toLowerCase();

    return loans.filter(
      (loan) =>
        loan.member
          .toLowerCase()
          .includes(value) ||
        loan.memberId
          .toLowerCase()
          .includes(value) ||
        loan.id
          .toLowerCase()
          .includes(value)
    );
  }, [loans, search]);

  function openModal() {
    setForm({
      loanId: "",
      amount: "",
      method: "M-PESA",
    });

    setShowModal(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.loanId || !form.amount) {
      alert("Please fill in all fields.");
      return;
    }

    const amount = Number(form.amount);

    if (amount <= 0) {
      alert("Enter a valid payment amount.");
      return;
    }

    const loan = loans.find(
      (item) => item.id === form.loanId
    );

    if (!loan) {
      alert("Loan not found.");
      return;
    }

    if (amount > loan.balance) {
      alert(
        `Payment cannot exceed the outstanding balance of ${formatCurrency(
          loan.balance
        )}.`
      );
      return;
    }

    const newPaid = loan.paid + amount;
    const newBalance = loan.balance - amount;

    setLoans((previous) =>
      previous.map((item) =>
        item.id === loan.id
          ? {
              ...item,
              paid: newPaid,
              balance: newBalance,
            }
          : item
      )
    );

    const newPayment = {
      id: `PAY-${String(
        payments.length + 1
      ).padStart(3, "0")}`,
      member: loan.member,
      loanId: loan.id,
      amount,
      method: form.method,
      date: "Today",
      status: "Completed",
    };

    setPayments((previous) => [
      newPayment,
      ...previous,
    ]);

    setShowModal(false);
  }

  return (
    <div className="repayments-page">

      {/* HEADER */}

      <div className="page-heading">

        <div>
          <p className="breadcrumb">
            FINANCE / LOAN REPAYMENTS
          </p>

          <h1>Loan Repayments</h1>

          <p>
            Record and monitor member loan
            repayments.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={openModal}
        >
          <Plus size={18} />
          Record Payment
        </button>

      </div>


      {/* STATISTICS */}

      <div className="stats-grid">

        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <Wallet size={22} />
            </div>
          </div>

          <p>Total Repaid</p>

          <h2>
            {formatCurrency(totalPaid)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <Clock size={22} />
            </div>
          </div>

          <p>Outstanding</p>

          <h2>
            {formatCurrency(totalOutstanding)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <CheckCircle size={22} />
            </div>
          </div>

          <p>Payments Recorded</p>

          <h2>{payments.length}</h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <Wallet size={22} />
            </div>
          </div>

          <p>Recent Payments</p>

          <h2>
            {formatCurrency(totalPayments)}
          </h2>

        </div>

      </div>


      {/* OUTSTANDING LOANS */}

      <div className="card members-card">

        <div className="members-toolbar">

          <div className="member-search">

            <Search size={18} />

            <input
              placeholder="Search member or loan..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>

        </div>


        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>LOAN</th>
                <th>MEMBER</th>
                <th>LOAN TYPE</th>
                <th>PRINCIPAL</th>
                <th>PAID</th>
                <th>BALANCE</th>
                <th>ACTION</th>
              </tr>

            </thead>


            <tbody>

              {filteredLoans.map((loan) => (

                <tr key={loan.id}>

                  <td>
                    <strong>
                      {loan.id}
                    </strong>
                  </td>


                  <td>

                    <div className="member-cell">

                      <div className="member-avatar">
                        {loan.member.charAt(0)}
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
                    {loan.loanType}
                  </td>


                  <td className="amount">
                    {formatCurrency(
                      loan.principal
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

                    <button
                      className="table-action"
                      onClick={() => {
                        setForm({
                          loanId: loan.id,
                          amount: "",
                          method: "M-PESA",
                        });

                        setShowModal(true);
                      }}
                    >
                      <Plus size={14} />
                      Pay
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>


      {/* PAYMENT HISTORY */}

      <div className="card transactions-card">

        <div className="card-header">

          <div>
            <h3>Payment History</h3>

            <p>
              Recent loan repayment transactions
            </p>
          </div>

        </div>


        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>PAYMENT</th>
                <th>MEMBER</th>
                <th>LOAN</th>
                <th>AMOUNT</th>
                <th>METHOD</th>
                <th>DATE</th>
                <th>STATUS</th>
              </tr>

            </thead>


            <tbody>

              {payments.map((payment) => (

                <tr key={payment.id}>

                  <td>
                    <strong>
                      {payment.id}
                    </strong>
                  </td>

                  <td>
                    {payment.member}
                  </td>

                  <td>
                    {payment.loanId}
                  </td>

                  <td className="amount">
                    {formatCurrency(
                      payment.amount
                    )}
                  </td>

                  <td>
                    {payment.method}
                  </td>

                  <td>
                    {payment.date}
                  </td>

                  <td>
                    <span className="status completed">
                      {payment.status}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>


      {/* PAYMENT MODAL */}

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
                  Record Loan Payment
                </h2>

                <p>
                  Enter the repayment
                  details below.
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
                  Loan *
                </label>

                <select
                  value={form.loanId}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      loanId:
                        event.target.value,
                    })
                  }
                >

                  <option value="">
                    Select loan
                  </option>

                  {loans.map((loan) => (

                    <option
                      key={loan.id}
                      value={loan.id}
                    >
                      {loan.id} —{" "}
                      {loan.member} —{" "}
                      {formatCurrency(
                        loan.balance
                      )}{" "}
                      outstanding
                    </option>

                  ))}

                </select>

              </div>


              <div className="form-group">

                <label>
                  Payment Amount (KES) *
                </label>

                <input
                  type="number"
                  min="1"
                  value={form.amount}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      amount:
                        event.target.value,
                    })
                  }
                  placeholder="Enter amount"
                />

              </div>


              <div className="form-group">

                <label>
                  Payment Method
                </label>

                <select
                  value={form.method}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      method:
                        event.target.value,
                    })
                  }
                >

                  <option>
                    M-PESA
                  </option>

                  <option>
                    Cash
                  </option>

                  <option>
                    Bank
                  </option>

                  <option>
                    Cheque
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
                  <CheckCircle size={16} />
                  Record Payment
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}