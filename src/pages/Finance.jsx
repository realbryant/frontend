import { useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Search,
  Plus,
  X,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";

const initialTransactions = [
  {
    id: "TXN-001",
    description: "Loan repayment - John Kamau",
    category: "Loan Repayment",
    type: "Income",
    amount: 20000,
    method: "M-PESA",
    date: "12 Aug 2026",
  },
  {
    id: "TXN-002",
    description: "Office electricity",
    category: "Utilities",
    type: "Expense",
    amount: 8500,
    method: "Bank",
    date: "11 Aug 2026",
  },
  {
    id: "TXN-003",
    description: "Loan repayment - Mary Wanjiku",
    category: "Loan Repayment",
    type: "Income",
    amount: 10000,
    method: "Cash",
    date: "11 Aug 2026",
  },
  {
    id: "TXN-004",
    description: "Office supplies",
    category: "Office",
    type: "Expense",
    amount: 4500,
    method: "Cash",
    date: "10 Aug 2026",
  },
  {
    id: "TXN-005",
    description: "Membership contribution",
    category: "Membership",
    type: "Income",
    amount: 15000,
    method: "M-PESA",
    date: "09 Aug 2026",
  },
];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Finance() {
  const [transactions, setTransactions] =
    useState(initialTransactions);

  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [form, setForm] = useState({
    description: "",
    category: "General",
    type: "Income",
    amount: "",
    method: "M-PESA",
  });

  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce(
      (sum, item) => sum + item.amount,
      0
    );

  const totalExpenses = transactions
    .filter((item) => item.type === "Expense")
    .reduce(
      (sum, item) => sum + item.amount,
      0
    );

  const netBalance =
    totalIncome - totalExpenses;

  const filteredTransactions = useMemo(() => {
    const value = search.toLowerCase();

    return transactions.filter((item) => {
      const matchesSearch =
        item.description
          .toLowerCase()
          .includes(value) ||
        item.category
          .toLowerCase()
          .includes(value) ||
        item.method
          .toLowerCase()
          .includes(value);

      const matchesType =
        typeFilter === "All" ||
        item.type === typeFilter;

      return (
        matchesSearch &&
        matchesType
      );
    });
  }, [transactions, search, typeFilter]);

  function openModal() {
    setForm({
      description: "",
      category: "General",
      type: "Income",
      amount: "",
      method: "M-PESA",
    });

    setShowModal(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !form.description ||
      !form.amount
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    const amount = Number(form.amount);

    if (amount <= 0) {
      alert("Enter a valid amount.");
      return;
    }

    const transaction = {
      id: `TXN-${String(
        transactions.length + 1
      ).padStart(3, "0")}`,
      description: form.description,
      category: form.category,
      type: form.type,
      amount,
      method: form.method,
      date: "Today",
    };

    setTransactions((previous) => [
      transaction,
      ...previous,
    ]);

    setShowModal(false);
  }

  return (
    <div className="finance-page">

      {/* HEADER */}

      <div className="page-heading">

        <div>
          <p className="breadcrumb">
            FINANCE / ACCOUNTING
          </p>

          <h1>Finance</h1>

          <p>
            Monitor income, expenses and
            financial transactions.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={openModal}
        >
          <Plus size={18} />
          New Transaction
        </button>

      </div>


      {/* STATISTICS */}

      <div className="stats-grid">

        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <TrendingUp size={22} />
            </div>
          </div>

          <p>Total Income</p>

          <h2>
            {formatCurrency(totalIncome)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <TrendingDown size={22} />
            </div>
          </div>

          <p>Total Expenses</p>

          <h2>
            {formatCurrency(totalExpenses)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <Wallet size={22} />
            </div>
          </div>

          <p>Net Balance</p>

          <h2>
            {formatCurrency(netBalance)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <Wallet size={22} />
            </div>
          </div>

          <p>Transactions</p>

          <h2>
            {transactions.length}
          </h2>

        </div>

      </div>


      {/* TRANSACTION TABLE */}

      <div className="card members-card">

        <div className="members-toolbar">

          <div className="member-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>


          <div className="filter-box">

            <select
              value={typeFilter}
              onChange={(event) =>
                setTypeFilter(event.target.value)
              }
            >

              <option value="All">
                All Transactions
              </option>

              <option value="Income">
                Income
              </option>

              <option value="Expense">
                Expenses
              </option>

            </select>

          </div>

        </div>


        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>TRANSACTION</th>
                <th>CATEGORY</th>
                <th>TYPE</th>
                <th>AMOUNT</th>
                <th>METHOD</th>
                <th>DATE</th>
              </tr>

            </thead>


            <tbody>

              {filteredTransactions.map(
                (transaction) => (

                  <tr key={transaction.id}>

                    <td>

                      <strong>
                        {transaction.id}
                      </strong>

                      <div className="table-date">
                        {transaction.description}
                      </div>

                    </td>


                    <td>
                      {transaction.category}
                    </td>


                    <td>

                      <span
                        className={
                          transaction.type ===
                          "Income"
                            ? "transaction-deposit"
                            : "transaction-withdrawal"
                        }
                      >

                        {transaction.type}

                      </span>

                    </td>


                    <td className="amount">

                      <span className={
                        transaction.type === "Income"
                          ? "finance-income"
                          : "finance-expense"
                      }>

                        {transaction.type ===
                        "Income"
                          ? "+"
                          : "-"}

                        {formatCurrency(
                          transaction.amount
                        )}

                      </span>

                    </td>


                    <td>
                      {transaction.method}
                    </td>


                    <td>
                      {transaction.date}
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* CASHBOOK SUMMARY */}

      <div className="finance-bottom-grid">

        <div className="card finance-summary">

          <div className="card-header">

            <div>

              <h3>
                Cashbook Summary
              </h3>

              <p>
                Current financial position
              </p>

            </div>

          </div>


          <div className="finance-summary-row">

            <span>
              Income
            </span>

            <strong className="finance-income">
              +{formatCurrency(totalIncome)}
            </strong>

          </div>


          <div className="finance-summary-row">

            <span>
              Expenses
            </span>

            <strong className="finance-expense">
              -{formatCurrency(totalExpenses)}
            </strong>

          </div>


          <div className="finance-summary-row total">

            <span>
              Net Balance
            </span>

            <strong>
              {formatCurrency(netBalance)}
            </strong>

          </div>

        </div>


        <div className="card finance-summary">

          <div className="card-header">

            <div>

              <h3>
                Transaction Channels
              </h3>

              <p>
                How transactions are received
              </p>

            </div>

          </div>


          <div className="finance-channel">

            <div>
              <span>M-PESA</span>
            </div>

            <strong>
              Active
            </strong>

          </div>


          <div className="finance-channel">

            <div>
              <span>Bank</span>
            </div>

            <strong>
              Active
            </strong>

          </div>


          <div className="finance-channel">

            <div>
              <span>Cash</span>
            </div>

            <strong>
              Active
            </strong>

          </div>

        </div>

      </div>


      {/* MODAL */}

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
                  New Transaction
                </h2>

                <p>
                  Record an income or expense.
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
                  Description *
                </label>

                <input
                  value={form.description}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      description:
                        event.target.value,
                    })
                  }
                  placeholder="e.g. Office rent"
                />

              </div>


              <div className="form-group">

                <label>
                  Category
                </label>

                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      category:
                        event.target.value,
                    })
                  }
                >

                  <option>
                    General
                  </option>

                  <option>
                    Loan Repayment
                  </option>

                  <option>
                    Membership
                  </option>

                  <option>
                    Savings
                  </option>

                  <option>
                    Utilities
                  </option>

                  <option>
                    Office
                  </option>

                  <option>
                    Salaries
                  </option>

                  <option>
                    Rent
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label>
                  Transaction Type
                </label>

                <select
                  value={form.type}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      type:
                        event.target.value,
                    })
                  }
                >

                  <option value="Income">
                    Income
                  </option>

                  <option value="Expense">
                    Expense
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label>
                  Amount (KES) *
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
                    Bank
                  </option>

                  <option>
                    Cash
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
                  <Plus size={16} />
                  Save Transaction
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}