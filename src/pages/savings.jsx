import { useMemo, useState } from "react";
import {
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  Search,
  Plus,
  X,
} from "lucide-react";

const initialAccounts = [
  {
    id: "SAV-001",
    memberId: "SKY-001",
    member: "John Kamau",
    balance: 85000,
    lastTransaction: "12 Aug 2026",
  },
  {
    id: "SAV-002",
    memberId: "SKY-002",
    member: "Mary Wanjiku",
    balance: 125000,
    lastTransaction: "11 Aug 2026",
  },
  {
    id: "SAV-003",
    memberId: "SKY-003",
    member: "David Mwangi",
    balance: 45000,
    lastTransaction: "10 Aug 2026",
  },
  {
    id: "SAV-004",
    memberId: "SKY-004",
    member: "Grace Njeri",
    balance: 210000,
    lastTransaction: "09 Aug 2026",
  },
];

const initialTransactions = [
  {
    id: "TXN-001",
    member: "John Kamau",
    type: "Deposit",
    amount: 15000,
    date: "12 Aug 2026",
    status: "Completed",
  },
  {
    id: "TXN-002",
    member: "Mary Wanjiku",
    type: "Deposit",
    amount: 25000,
    date: "11 Aug 2026",
    status: "Completed",
  },
  {
    id: "TXN-003",
    member: "David Mwangi",
    type: "Withdrawal",
    amount: 5000,
    date: "10 Aug 2026",
    status: "Completed",
  },
  {
    id: "TXN-004",
    member: "Grace Njeri",
    type: "Deposit",
    amount: 30000,
    date: "09 Aug 2026",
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

export default function Savings() {
  const [accounts, setAccounts] =
    useState(initialAccounts);

  const [transactions, setTransactions] =
    useState(initialTransactions);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] =
    useState(false);

  const [transactionType, setTransactionType] =
    useState("Deposit");

  const [form, setForm] = useState({
    member: "",
    amount: "",
  });

  const totalSavings = accounts.reduce(
    (total, account) =>
      total + account.balance,
    0
  );

  const totalDeposits = transactions
    .filter(
      (transaction) =>
        transaction.type === "Deposit"
    )
    .reduce(
      (total, transaction) =>
        total + transaction.amount,
      0
    );

  const totalWithdrawals = transactions
    .filter(
      (transaction) =>
        transaction.type === "Withdrawal"
    )
    .reduce(
      (total, transaction) =>
        total + transaction.amount,
      0
    );

  const filteredAccounts = useMemo(() => {
    return accounts.filter((account) => {
      const value = search.toLowerCase();

      return (
        account.member
          .toLowerCase()
          .includes(value) ||
        account.memberId
          .toLowerCase()
          .includes(value) ||
        account.id
          .toLowerCase()
          .includes(value)
      );
    });
  }, [accounts, search]);

  function openTransaction(type) {
    setTransactionType(type);

    setForm({
      member: "",
      amount: "",
    });

    setShowModal(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.member || !form.amount) {
      alert("Please fill in all fields.");
      return;
    }

    const amount = Number(form.amount);

    if (amount <= 0) {
      alert("Enter a valid amount.");
      return;
    }

    const account = accounts.find(
      (item) => item.member === form.member
    );

    if (!account) {
      alert("Member savings account not found.");
      return;
    }

    if (
      transactionType === "Withdrawal" &&
      amount > account.balance
    ) {
      alert("Insufficient savings balance.");
      return;
    }

    setAccounts((previous) =>
      previous.map((item) => {
        if (item.member !== form.member) {
          return item;
        }

        const newBalance =
          transactionType === "Deposit"
            ? item.balance + amount
            : item.balance - amount;

        return {
          ...item,
          balance: newBalance,
          lastTransaction: "Today",
        };
      })
    );

    const newTransaction = {
      id: `TXN-${String(
        transactions.length + 1
      ).padStart(3, "0")}`,
      member: form.member,
      type: transactionType,
      amount,
      date: "Today",
      status: "Completed",
    };

    setTransactions((previous) => [
      newTransaction,
      ...previous,
    ]);

    setShowModal(false);
  }

  return (
    <div className="savings-page">

      <div className="page-heading">
        <div>
          <p className="breadcrumb">
            FINANCE / SAVINGS
          </p>

          <h1>Savings</h1>

          <p>
            Manage member savings, deposits and
            withdrawals.
          </p>
        </div>

        <div className="heading-actions">

          <button
            className="secondary-button"
            onClick={() =>
              openTransaction("Withdrawal")
            }
          >
            <ArrowUpFromLine size={17} />
            Withdrawal
          </button>

          <button
            className="primary-button"
            onClick={() =>
              openTransaction("Deposit")
            }
          >
            <ArrowDownToLine size={17} />
            Deposit
          </button>

        </div>
      </div>


      {/* STATISTICS */}

      <div className="stats-grid">

        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <Wallet size={22} />
            </div>
          </div>

          <p>Total Savings</p>

          <h2>
            {formatCurrency(totalSavings)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <ArrowDownToLine size={22} />
            </div>
          </div>

          <p>Total Deposits</p>

          <h2>
            {formatCurrency(totalDeposits)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <ArrowUpFromLine size={22} />
            </div>
          </div>

          <p>Total Withdrawals</p>

          <h2>
            {formatCurrency(totalWithdrawals)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            <div className="stat-icon">
              <Wallet size={22} />
            </div>
          </div>

          <p>Savings Accounts</p>

          <h2>
            {accounts.length}
          </h2>

        </div>

      </div>


      {/* ACCOUNTS */}

      <div className="card members-card">

        <div className="members-toolbar">

          <div className="member-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search savings accounts..."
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
                <th>ACCOUNT</th>
                <th>MEMBER</th>
                <th>BALANCE</th>
                <th>LAST TRANSACTION</th>
                <th>ACTION</th>
              </tr>

            </thead>

            <tbody>

              {filteredAccounts.map(
                (account) => (

                  <tr key={account.id}>

                    <td>
                      <strong>
                        {account.id}
                      </strong>
                    </td>

                    <td>

                      <div className="member-cell">

                        <div className="member-avatar">
                          {account.member
                            .charAt(0)}
                        </div>

                        <div>

                          <strong>
                            {account.member}
                          </strong>

                          <span>
                            {account.memberId}
                          </span>

                        </div>

                      </div>

                    </td>

                    <td className="amount">
                      {formatCurrency(
                        account.balance
                      )}
                    </td>

                    <td>
                      {account.lastTransaction}
                    </td>

                    <td>

                      <button
                        className="table-action"
                        onClick={() =>
                          openTransaction(
                            "Deposit"
                          )
                        }
                      >
                        <Plus size={15} />
                        Transaction
                      </button>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* TRANSACTIONS */}

      <div className="card transactions-card savings-transactions">

        <div className="card-header">

          <div>
            <h3>Recent Transactions</h3>
            <p>
              Latest savings activities
            </p>
          </div>

        </div>


        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>TRANSACTION</th>
                <th>MEMBER</th>
                <th>TYPE</th>
                <th>AMOUNT</th>
                <th>DATE</th>
                <th>STATUS</th>
              </tr>

            </thead>

            <tbody>

              {transactions.map(
                (transaction) => (

                  <tr key={transaction.id}>

                    <td>
                      <strong>
                        {transaction.id}
                      </strong>
                    </td>

                    <td>
                      {transaction.member}
                    </td>

                    <td>

                      <span
                        className={
                          transaction.type ===
                          "Deposit"
                            ? "transaction-deposit"
                            : "transaction-withdrawal"
                        }
                      >
                        {transaction.type}
                      </span>

                    </td>

                    <td className="amount">
                      {formatCurrency(
                        transaction.amount
                      )}
                    </td>

                    <td>
                      {transaction.date}
                    </td>

                    <td>
                      <span className="status completed">
                        {transaction.status}
                      </span>
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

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
                  {transactionType}
                </h2>

                <p>
                  Record a savings{" "}
                  {transactionType.toLowerCase()}.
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
                  Member *
                </label>

                <select
                  value={form.member}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      member:
                        event.target.value,
                    })
                  }
                >

                  <option value="">
                    Select member
                  </option>

                  {accounts.map(
                    (account) => (

                      <option
                        key={account.id}
                        value={account.member}
                      >
                        {account.member} —{" "}
                        {account.id}
                      </option>

                    )
                  )}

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

                  Record{" "}
                  {transactionType}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}