import { useState } from "react";

import Dashboard from "./pages/dashboard";
import Members from "./pages/member";
import Savings from "./pages/savings";
import Loans from "./pages/loans";
import Repayments from "./pages/repayments";
import Reports from "./pages/Reports";
import Finance from "./pages/Finance";
import UsersPage from "./pages/Users";
import Login from "./pages/Login";

import {
  LayoutDashboard,
  Users as UsersIcon,
  UserRound,
  Wallet,
  CreditCard,
  Package,
  ShoppingCart,
  Truck,
  FileText,
  BarChart3,
  Settings,
  Menu,
  Bell,
  Search,
  LogOut,
  ChevronDown,
  CircleDollarSign,
  ShieldCheck,
} from "lucide-react";


// =====================================================
// SIDEBAR
// =====================================================

function Sidebar({
  activePage,
  setActivePage,
  mobileOpen,
  setMobileOpen,
  currentUser,
  setCurrentUser,
}) {

  const permissions = {

    Administrator: [
      "Dashboard",
      "Members",
      "Savings",
      "Loans",
      "Repayments",
      "Finance",
      "Reports",
      "Users",
    ],

    Manager: [
      "Dashboard",
      "Members",
      "Savings",
      "Loans",
      "Repayments",
      "Finance",
      "Reports",
    ],

    "Loan Officer": [
      "Dashboard",
      "Members",
      "Loans",
      "Repayments",
    ],

    Cashier: [
      "Dashboard",
      "Members",
      "Savings",
      "Repayments",
    ],

    Accountant: [
      "Dashboard",
      "Savings",
      "Repayments",
      "Finance",
      "Reports",
    ],

  };

  const allowedPages =
    permissions[currentUser?.role] || [];


  const menu = [

    {
      title: "MAIN",

      items: [
        {
          name: "Dashboard",
          icon: LayoutDashboard,
        },
      ],
    },


    {
      title: "MANAGEMENT",

      items: [
        {
          name: "Members",
          icon: UsersIcon,
        },

        {
          name: "Employees",
          icon: UserRound,
        },

        {
          name: "Customers",
          icon: UsersIcon,
        },
      ],
    },


    {
      title: "FINANCE",

      items: [
        {
          name: "Savings",
          icon: Wallet,
        },

        {
          name: "Loans",
          icon: CreditCard,
        },

        {
          name: "Repayments",
          icon: CircleDollarSign,
        },

        {
          name: "Finance",
          icon: CircleDollarSign,
        },
      ],
    },


    {
      title: "OPERATIONS",

      items: [
        {
          name: "Inventory",
          icon: Package,
        },

        {
          name: "Sales",
          icon: ShoppingCart,
        },

        {
          name: "Purchases",
          icon: Truck,
        },
      ],
    },


    {
      title: "REPORTS",

      items: [
        {
          name: "Reports",
          icon: BarChart3,
        },

        {
          name: "Documents",
          icon: FileText,
        },
      ],
    },


    {
      title: "ADMINISTRATION",

      items: [
        {
          name: "Users",
          icon: UsersIcon,
        },
      ],
    },

  ];


  function logout() {

    localStorage.removeItem("erpUser");

    setCurrentUser(null);

  }


  return (

    <>

      {mobileOpen && (

        <div
          className="sidebar-overlay"
          onClick={() =>
            setMobileOpen(false)
          }
        />

      )}


      <aside
        className={`sidebar ${
          mobileOpen
            ? "sidebar-open"
            : ""
        }`}
      >


        {/* LOGO */}

        <div className="logo">

          <div className="logo-icon">

            <CircleDollarSign
              size={25}
            />

          </div>


          <div>

            <h2>
              SKYLERS
            </h2>

            <span>
              ERP SYSTEM
            </span>

          </div>

        </div>


        {/* MENU */}

        <div className="sidebar-menu">

          {menu.map((section) => {

            const visibleItems =
              section.items.filter(
                (item) =>
                  allowedPages.includes(
                    item.name
                  )
              );


            if (
              visibleItems.length === 0
            ) {
              return null;
            }


            return (

              <div
                className="menu-section"
                key={section.title}
              >

                <p className="menu-title">
                  {section.title}
                </p>


                {visibleItems.map(
                  (item) => {

                    const Icon =
                      item.icon;


                    return (

                      <button
                        key={item.name}
                        className={`menu-item ${
                          activePage ===
                          item.name
                            ? "active"
                            : ""
                        }`}
                        onClick={() => {

                          setActivePage(
                            item.name
                          );

                          setMobileOpen(
                            false
                          );

                        }}
                      >

                        <Icon
                          size={19}
                        />

                        <span>
                          {item.name}
                        </span>

                      </button>

                    );

                  }
                )}

              </div>

            );

          })}


          {/* SYSTEM */}

          <div className="menu-section">

            <p className="menu-title">
              SYSTEM
            </p>


            <button className="menu-item">

              <Settings size={19} />

              <span>
                Settings
              </span>

            </button>


            {/* LOGOUT */}

            <button
              className="menu-item logout"
              onClick={logout}
            >

              <LogOut size={19} />

              <span>
                Logout
              </span>

            </button>

          </div>

        </div>


        {/* USER */}

        <div className="sidebar-user">

          <div className="avatar">

            {currentUser?.name
              ?.charAt(0)
              .toUpperCase()}

          </div>


          <div className="user-info">

            <strong>
              {currentUser?.name}
            </strong>

            <span>
              {currentUser?.role}
            </span>

          </div>


          <ChevronDown
            size={16}
          />

        </div>

      </aside>

    </>

  );

}


// =====================================================
// NAVBAR
// =====================================================

function Navbar({
  setMobileOpen,
  currentUser,
}) {

  return (

    <header className="navbar">

      <div className="navbar-left">

        <button
          className="mobile-menu"
          onClick={() =>
            setMobileOpen(true)
          }
        >

          <Menu size={22} />

        </button>


        <div className="search-box">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search anything..."
          />

          <span>
            Ctrl K
          </span>

        </div>

      </div>


      <div className="navbar-right">

        <button className="notification">

          <Bell size={20} />

          <span className="notification-dot">
          </span>

        </button>


        <div className="profile">

          <div className="profile-avatar">

            {currentUser?.name
              ?.charAt(0)
              .toUpperCase()}

          </div>


          <div className="profile-text">

            <strong>
              {currentUser?.name}
            </strong>

            <span>
              {currentUser?.role}
            </span>

          </div>


          <ChevronDown
            size={17}
          />

        </div>

      </div>

    </header>

  );

}


// =====================================================
// PLACEHOLDER
// =====================================================

function Placeholder({
  title,
}) {

  return (

    <div className="placeholder-page">

      <div className="placeholder-icon">

        <LayoutDashboard
          size={40}
        />

      </div>


      <h1>
        {title}
      </h1>


      <p>
        {title} module coming next.
      </p>

    </div>

  );

}


// =====================================================
// MAIN APP
// =====================================================

export default function App() {


  // ===================================================
  // CURRENT USER
  // ===================================================

  const [currentUser, setCurrentUser] =
    useState(() => {

      const savedUser =
        localStorage.getItem(
          "erpUser"
        );


      return savedUser
        ? JSON.parse(savedUser)
        : null;

    });


  // ===================================================
  // ACTIVE PAGE
  // ===================================================

  const [activePage, setActivePage] =
    useState("Dashboard");


  // ===================================================
  // MOBILE SIDEBAR
  // ===================================================

  const [mobileOpen, setMobileOpen] =
    useState(false);


  // ===================================================
  // PERMISSIONS
  // ===================================================

  const permissions = {

    Administrator: [
      "Dashboard",
      "Members",
      "Savings",
      "Loans",
      "Repayments",
      "Finance",
      "Reports",
      "Users",
    ],

    Manager: [
      "Dashboard",
      "Members",
      "Savings",
      "Loans",
      "Repayments",
      "Finance",
      "Reports",
    ],

    "Loan Officer": [
      "Dashboard",
      "Members",
      "Loans",
      "Repayments",
    ],

    Cashier: [
      "Dashboard",
      "Members",
      "Savings",
      "Repayments",
    ],

    Accountant: [
      "Dashboard",
      "Savings",
      "Repayments",
      "Finance",
      "Reports",
    ],

  };


  const allowedPages =
    permissions[
      currentUser?.role
    ] || [];


  // ===================================================
  // LOGIN CHECK
  // ===================================================

  if (!currentUser) {

    return (

      <Login
        onLogin={(user) =>
          setCurrentUser(user)
        }
      />

    );

  }


  // ===================================================
  // RENDER PAGE
  // ===================================================

  function renderPage() {


    // -----------------------------------------------
    // ACCESS CONTROL
    // -----------------------------------------------

    if (
      !allowedPages.includes(
        activePage
      )
    ) {

      return (

        <div className="access-denied">

          <ShieldCheck
            size={45}
          />

          <h2>
            Access Restricted
          </h2>

          <p>
            Your role does not have
            permission to access this
            module.
          </p>

        </div>

      );

    }


    // -----------------------------------------------
    // PAGES
    // -----------------------------------------------

    if (
      activePage ===
      "Dashboard"
    ) {

      return <Dashboard />;

    }


    if (
      activePage ===
      "Members"
    ) {

      return <Members />;

    }


    if (
      activePage ===
      "Savings"
    ) {

      return <Savings />;

    }


    if (
      activePage ===
      "Loans"
    ) {

      return <Loans />;

    }


    if (
      activePage ===
      "Repayments"
    ) {

      return <Repayments />;

    }


    if (
      activePage ===
      "Finance"
    ) {

      return <Finance />;

    }


    if (
      activePage ===
      "Reports"
    ) {

      return <Reports />;

    }


    if (
      activePage ===
      "Users"
    ) {

      return <UsersPage />;

    }


    return (

      <Placeholder
        title={activePage}
      />

    );

  }


  // ===================================================
  // MAIN LAYOUT
  // ===================================================

  return (

    <div className="app">


      <Sidebar

        activePage={
          activePage
        }

        setActivePage={
          setActivePage
        }

        mobileOpen={
          mobileOpen
        }

        setMobileOpen={
          setMobileOpen
        }

        currentUser={
          currentUser
        }

        setCurrentUser={
          setCurrentUser
        }

      />


      <div className="main">


        <Navbar

          setMobileOpen={
            setMobileOpen
          }

          currentUser={
            currentUser
          }

        />


        <main className="content">

          {renderPage()}

        </main>


      </div>


    </div>

  );

}