import {
  BarChart3,
  TrendingUp,
  Users,
  Wallet,
  CreditCard,
  Download,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";


const savingsData = [
  { month: "Jan", savings: 420000 },
  { month: "Feb", savings: 480000 },
  { month: "Mar", savings: 510000 },
  { month: "Apr", savings: 590000 },
  { month: "May", savings: 650000 },
  { month: "Jun", savings: 720000 },
  { month: "Jul", savings: 790000 },
  { month: "Aug", savings: 850000 },
];


const loanData = [
  { month: "Jan", loans: 180000 },
  { month: "Feb", loans: 220000 },
  { month: "Mar", loans: 250000 },
  { month: "Apr", loans: 310000 },
  { month: "May", loans: 360000 },
  { month: "Jun", loans: 410000 },
  { month: "Jul", loans: 460000 },
  { month: "Aug", loans: 520000 },
];


const financeData = [
  {
    month: "Jan",
    income: 80000,
    expenses: 42000,
  },
  {
    month: "Feb",
    income: 95000,
    expenses: 48000,
  },
  {
    month: "Mar",
    income: 110000,
    expenses: 52000,
  },
  {
    month: "Apr",
    income: 125000,
    expenses: 60000,
  },
  {
    month: "May",
    income: 140000,
    expenses: 65000,
  },
  {
    month: "Jun",
    income: 155000,
    expenses: 72000,
  },
  {
    month: "Jul",
    income: 175000,
    expenses: 80000,
  },
  {
    month: "Aug",
    income: 190000,
    expenses: 85000,
  },
];


const loanTypes = [
  {
    name: "Business",
    value: 45,
  },
  {
    name: "School Fees",
    value: 25,
  },
  {
    name: "Emergency",
    value: 20,
  },
  {
    name: "Development",
    value: 10,
  },
];


function formatCurrency(value) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(value);
}


export default function Reports() {

  function exportReport() {

    const report = `
SKYLERS SACCO LTD
FINANCIAL REPORT
==========================

Total Savings:
KES 850,000

Loan Portfolio:
KES 520,000

Members:
128

Monthly Income:
KES 190,000

Monthly Expenses:
KES 85,000

Net Income:
KES 105,000
`;

    const blob = new Blob(
      [report],
      {
        type: "text/plain",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      "skylers-financial-report.txt";

    link.click();

    URL.revokeObjectURL(url);
  }


  return (

    <div className="reports-page">


      {/* HEADER */}

      <div className="page-heading">

        <div>

          <p className="breadcrumb">
            REPORTS / ANALYTICS
          </p>

          <h1>
            Reports & Analytics
          </h1>

          <p>
            Monitor SACCO performance,
            financial growth and member
            activity.
          </p>

        </div>


        <button
          className="primary-button"
          onClick={exportReport}
        >

          <Download size={17} />

          Export Report

        </button>

      </div>


      {/* SUMMARY */}

      <div className="stats-grid">


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">

              <Wallet size={22} />

            </div>

          </div>

          <p>
            Total Savings
          </p>

          <h2>
            {formatCurrency(850000)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">

              <CreditCard size={22} />

            </div>

          </div>

          <p>
            Loan Portfolio
          </p>

          <h2>
            {formatCurrency(520000)}
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">

              <Users size={22} />

            </div>

          </div>

          <p>
            Total Members
          </p>

          <h2>
            128
          </h2>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">

              <TrendingUp size={22} />

            </div>

          </div>

          <p>
            Net Income
          </p>

          <h2>
            {formatCurrency(105000)}
          </h2>

        </div>

      </div>


      {/* SAVINGS CHART */}

      <div className="card chart-card">

        <div className="card-header">

          <div>

            <h3>
              Savings Growth
            </h3>

            <p>
              Monthly savings performance
            </p>

          </div>

        </div>


        <div className="chart-container">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <LineChart
              data={savingsData}
            >

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="month"
              />

              <YAxis />

              <Tooltip
                formatter={(value) =>
                  formatCurrency(value)
                }
              />

              <Line
                type="monotone"
                dataKey="savings"
                stroke="currentColor"
                strokeWidth={3}
                dot={{ r: 4 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>


      {/* TWO CHARTS */}

      <div className="reports-grid">


        {/* LOANS */}

        <div className="card chart-card">

          <div className="card-header">

            <div>

              <h3>
                Loan Portfolio
              </h3>

              <p>
                Monthly loan growth
              </p>

            </div>

          </div>


          <div className="chart-container">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <BarChart
                data={loanData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="month"
                />

                <YAxis />

                <Tooltip
                  formatter={(value) =>
                    formatCurrency(value)
                  }
                />

                <Bar
                  dataKey="loans"
                  fill="currentColor"
                  radius={[5, 5, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* LOAN TYPES */}

        <div className="card chart-card">

          <div className="card-header">

            <div>

              <h3>
                Loan Distribution
              </h3>

              <p>
                Portfolio by loan type
              </p>

            </div>

          </div>


          <div className="chart-container pie-chart">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <PieChart>

                <Pie
                  data={loanTypes}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >

                  {loanTypes.map(
                    (entry, index) => (

                      <Cell
                        key={`cell-${index}`}
                        fill={`hsl(${
                          index * 70
                        }, 65%, 55%)`}
                      />

                    )
                  )}

                </Pie>

                <Tooltip />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>


      {/* INCOME VS EXPENSES */}

      <div className="card chart-card">

        <div className="card-header">

          <div>

            <h3>
              Income vs Expenses
            </h3>

            <p>
              Monthly financial performance
            </p>

          </div>

        </div>


        <div className="chart-container">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <BarChart
              data={financeData}
            >

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="month"
              />

              <YAxis />

              <Tooltip
                formatter={(value) =>
                  formatCurrency(value)
                }
              />

              <Legend />

              <Bar
                dataKey="income"
                name="Income"
                fill="currentColor"
              />

              <Bar
                dataKey="expenses"
                name="Expenses"
                fill="currentColor"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>


      {/* PERFORMANCE */}

      <div className="card performance-card">

        <div className="card-header">

          <div>

            <h3>
              Performance Summary
            </h3>

            <p>
              Current operational indicators
            </p>

          </div>

        </div>


        <div className="performance-grid">


          <div className="performance-item">

            <span>
              Savings Growth
            </span>

            <strong>
              +102%
            </strong>

          </div>


          <div className="performance-item">

            <span>
              Loan Growth
            </span>

            <strong>
              +189%
            </strong>

          </div>


          <div className="performance-item">

            <span>
              Collection Rate
            </span>

            <strong>
              94%
            </strong>

          </div>


          <div className="performance-item">

            <span>
              Member Growth
            </span>

            <strong>
              +18%
            </strong>

          </div>


        </div>

      </div>

    </div>
  );
}