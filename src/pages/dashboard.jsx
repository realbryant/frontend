import {
  Users,
  Wallet,
  CreditCard,
  Banknote,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  FileText,
  UserPlus,
  CircleDollarSign,
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const financialData = [
  { month: "Jan", income: 45000, expenses: 28000 },
  { month: "Feb", income: 52000, expenses: 31000 },
  { month: "Mar", income: 49000, expenses: 27000 },
  { month: "Apr", income: 68000, expenses: 39000 },
  { month: "May", income: 74000, expenses: 42000 },
  { month: "Jun", income: 82000, expenses: 47000 },
  { month: "Jul", income: 91000, expenses: 51000 },
];

const transactions = [
  {
    id: "#TRX-001",
    name: "John Kamau",
    type: "Loan Repayment",
    amount: "KES 45,000",
    status: "Completed",
  },
  {
    id: "#TRX-002",
    name: "Mary Wanjiku",
    type: "Savings Deposit",
    amount: "KES 15,000",
    status: "Completed",
  },
  {
    id: "#TRX-003",
    name: "David Mwangi",
    type: "Loan Application",
    amount: "KES 120,000",
    status: "Pending",
  },
  {
    id: "#TRX-004",
    name: "Grace Njeri",
    type: "Withdrawal",
    amount: "KES 8,500",
    status: "Completed",
  },
];

function StatCard({
  title,
  value,
  change,
  positive,
  icon: Icon,
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-icon">
          <Icon size={22} />
        </div>

        <div
          className={`stat-change ${
            positive ? "positive" : "negative"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={15} />
          ) : (
            <ArrowDownRight size={15} />
          )}

          {change}
        </div>
      </div>

      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="dashboard">

      {/* HEADER */}

      <div className="page-heading">
        <div>
          <p className="breadcrumb">
          
          </p>


        </div>

        <button className="primary-button">
          <Plus size={18} />
          Add New
        </button>
      </div>


      {/* STATISTICS */}

      <div className="stats-grid">

        <StatCard
          title="Total Members"
          value="2,450"
          change="+12.5%"
          positive={true}
          icon={Users}
        />

        <StatCard
          title="Total Savings"
          value="KES 4.25M"
          change="+8.2%"
          positive={true}
          icon={Wallet}
        />

        <StatCard
          title="Active Loans"
          value="KES 2.18M"
          change="+5.7%"
          positive={true}
          icon={CreditCard}
        />

        <StatCard
          title="Monthly Revenue"
          value="KES 820K"
          change="-2.4%"
          positive={false}
          icon={Banknote}
        />

      </div>


      {/* CHART + QUICK ACTIONS */}

      <div className="dashboard-grid">

        <div className="card chart-card">

          <div className="card-header">

            <div>
              <h3>Financial Overview</h3>
              <p>Income vs expenses</p>
            </div>

            <select>
              <option>Last 7 months</option>
              <option>This year</option>
              <option>Last year</option>
            </select>

          </div>


          <div className="chart">

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <LineChart data={financialData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  dot={false}
                />

                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#94a3b8"
                  strokeWidth={3}
                  dot={false}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>


          <div className="chart-legend">

            <span>
              <i className="legend-income"></i>
              Income
            </span>

            <span>
              <i className="legend-expenses"></i>
              Expenses
            </span>

          </div>

        </div>


        {/* QUICK ACTIONS */}

        <div className="card quick-card">

          <div className="card-header">

            <div>
              <h3>Quick Actions</h3>
              <p>Frequently used actions</p>
            </div>

          </div>


          <div className="quick-actions">

            <button>
              <UserPlus />
              <span>Add Member</span>
            </button>

            <button>
              <CreditCard />
              <span>New Loan</span>
            </button>

            <button>
              <Wallet />
              <span>Deposit</span>
            </button>

            <button>
              <FileText />
              <span>Generate Report</span>
            </button>

          </div>

        </div>

      </div>


      {/* TRANSACTIONS */}

      <div className="card transactions-card">

        <div className="card-header">

          <div>
            <h3>Recent Transactions</h3>
            <p>Latest financial activities</p>
          </div>

          <button className="view-button">
            View All
          </button>

        </div>


        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>TRANSACTION</th>
                <th>MEMBER</th>
                <th>TYPE</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
              </tr>

            </thead>


            <tbody>

              {transactions.map((transaction) => (

                <tr key={transaction.id}>

                  <td>
                    <strong>
                      {transaction.id}
                    </strong>
                  </td>

                  <td>
                    {transaction.name}
                  </td>

                  <td>
                    {transaction.type}
                  </td>

                  <td className="amount">
                    {transaction.amount}
                  </td>

                  <td>

                    <span
                      className={`status ${
                        transaction.status ===
                        "Completed"
                          ? "completed"
                          : "pending"
                      }`}
                    >
                      {transaction.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}