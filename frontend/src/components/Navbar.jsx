import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="top-navbar">

      <div className="d-flex align-items-center gap-3">
        <h3 className="page-title mb-0">Dashboard</h3>
      </div>

      <div className="navbar-right">

        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search..."
          />
        </div>

        <FaBell className="nav-icon" />

        <div className="profile-box">
          <FaUserCircle className="profile-icon" />

          <div>
            <h6 className="mb-0">Admin</h6>
            <small>SalesPilot CRM</small>
          </div>
        </div>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;