import { NavLink } from "react-router-dom";
import {
  FaChartPie,
  FaUsers,
  FaBullseye,
  FaBoxOpen,
  FaFileInvoice,
} from "react-icons/fa";

function Sidebar() {
  const role = localStorage.getItem("role");

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        SalesPilot CRM
      </div>

      <div className="sidebar-menu">

        <NavLink to={role === "admin" ? "/dashboard" : "/member-dashboard"}>
          <FaChartPie />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/customers">
          <FaUsers />
          <span>Customers</span>
        </NavLink>

        <NavLink to="/leads">
          <FaBullseye />
          <span>Leads</span>
        </NavLink>

        <NavLink to="/orders">
          <FaBoxOpen />
          <span>Orders</span>
        </NavLink>

        <NavLink to="/invoices">
          <FaFileInvoice />
          <span>Invoices</span>
        </NavLink>

        {role === "admin" && (
          <div
            style={{
              color: "#00ff99",
              fontSize: "12px",
              marginTop: "20px",
              textAlign: "center",
            }}
          >
            👑 Administrator
          </div>
        )}

        {role === "member" && (
          <div
            style={{
              color: "#66ccff",
              fontSize: "12px",
              marginTop: "20px",
              textAlign: "center",
            }}
          >
            👤 Member
          </div>
        )}

      </div>
    </div>
  );
}

export default Sidebar;