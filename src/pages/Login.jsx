import { useState } from "react";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
} from "lucide-react";

const demoAccounts = [
  {
    email: "admin@skylersacco.com",
    password: "admin123",
    role: "Administrator",
    name: "Admin User",
  },
  {
    email: "manager@skylersacco.com",
    password: "manager123",
    role: "Manager",
    name: "James Mwangi",
  },
  {
    email: "loans@skylersacco.com",
    password: "loans123",
    role: "Loan Officer",
    name: "Mary Wanjiku",
  },
  {
    email: "cashier@skylersacco.com",
    password: "cashier123",
    role: "Cashier",
    name: "Peter Otieno",
  },
  {
    email: "accountant@skylersacco.com",
    password: "accountant123",
    role: "Accountant",
    name: "Sarah Njeri",
  },
];

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const account = demoAccounts.find(
        (user) =>
          user.email.toLowerCase() === cleanEmail &&
          user.password === password
      );

      if (!account) {
        setError("Invalid email or password.");
        setLoading(false);
        return;
      }

      // Save logged-in user
      localStorage.setItem(
        "erpUser",
        JSON.stringify(account)
      );

      // Send user to App.jsx
      if (onLogin) {
        onLogin(account);
      }

      setLoading(false);
    }, 500);
  }

  function fillAccount(account) {
    setEmail(account.email);
    setPassword(account.password);
    setError("");
  }

  return (
    <div className="login-page">

      <div className="login-card">

        {/* LOGO */}

        <div className="login-logo">

          <div className="login-logo-icon">
            <ShieldCheck size={30} />
          </div>

          <div>
            <h1>SKYLERS</h1>

            <span>
              SACCO ERP SYSTEM
            </span>
          </div>

        </div>


        {/* HEADING */}

        <div className="login-heading">

          <h2>
            Welcome back
          </h2>

          <p>
            Sign in to access your ERP dashboard.
          </p>

        </div>


        {/* ERROR */}

        {error && (
          <div className="login-error">
            {error}
          </div>
        )}


        {/* LOGIN FORM */}

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          {/* EMAIL */}

          <div className="form-group">

            <label>
              Email Address
            </label>

            <div className="input-icon">

              <Mail size={17} />

              <input
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="admin@skylersacco.com"
                autoComplete="email"
                required
              />

            </div>

          </div>


          {/* PASSWORD */}

          <div className="form-group">

            <label>
              Password
            </label>

            <div className="input-icon">

              <Lock size={17} />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(
                    (previous) => !previous
                  )
                }
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>

            </div>

          </div>


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >

            {loading ? (
              "Signing in..."
            ) : (
              <>
                <LogIn size={18} />
                Sign In
              </>
            )}

          </button>

        </form>


        {/* DEMO ACCOUNTS */}

        <div className="demo-login">

          <strong>
            Demo Accounts
          </strong>

          <p className="demo-hint">
            Click an account to fill the login form.
          </p>

          {demoAccounts.map((account) => (
            <button
              key={account.email}
              type="button"
              className="demo-account"
              onClick={() =>
                fillAccount(account)
              }
            >

              <span>
                {account.role}
              </span>

              <small>
                {account.email}
              </small>

            </button>
          ))}

        </div>


        {/* FOOTER */}

        <div className="login-footer">
          Skylers SACCO LTD • ERP System
        </div>

      </div>

    </div>
  );
}