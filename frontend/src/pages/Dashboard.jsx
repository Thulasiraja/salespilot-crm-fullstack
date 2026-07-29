import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";
import {
  FaUsers,
  FaBullseye,
  FaBoxOpen,
  FaFileInvoiceDollar,
  FaUserCheck,
  FaUserPlus,
  FaCheckCircle,
  FaStar,
} from "react-icons/fa";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);



function Dashboard() {
  const role = localStorage.getItem("role");
  const [data, setData] = useState({
    total_customers: 0,
    total_leads: 0,
    total_orders: 0,
    total_invoices: 0,
    active_users: 0,
    new_leads: 0,
    qualified_leads: 0,
    converted_leads: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      

      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  
  const barData = {
  labels: ["Customers", "Leads", "Orders", "Invoices"],
  datasets: [
    {
      label: "CRM Data",
      data: [
        data.total_customers,
        data.total_leads,
        data.total_orders,
        data.total_invoices,
      ],
      backgroundColor: [
        "#4facfe",
        "#667eea",
        "#43e97b",
        "#ff9966",
      ],
      borderRadius: 8,
    },
  ],
};

const doughnutData = {
  labels: ["New", "Qualified", "Converted"],
  datasets: [
    {
      data: [
        data.new_leads,
        data.qualified_leads,
        data.converted_leads,
      ],
      backgroundColor: [
        "#36d1dc",
        "#ffd200",
        "#38ef7d",
      ],
    },
  ],
};

  return (
    <Layout>
      <div className="container mt-4">

        <h2 className="mb-4 fw-bold">
          📊 SalesPilot CRM Dashboard
        </h2>

        {/* Top Cards */}
         
         <div className="row g-4">

  <div className="col-lg-3 col-md-6">
    <div className="dashboard-card customers">
      <FaUsers className="dashboard-icon"/>
      <h6>Total Customers</h6>
      <h2>{data.total_customers}</h2>
    </div>
  </div>

  <div className="col-lg-3 col-md-6">
    <div className="dashboard-card leads">
      <FaBullseye className="dashboard-icon"/>
      <h6>Total Leads</h6>
      <h2>{data.total_leads}</h2>
    </div>
  </div>

  <div className="col-lg-3 col-md-6">
    <div className="dashboard-card orders">
      <FaBoxOpen className="dashboard-icon"/>
      <h6>Total Orders</h6>
      <h2>{data.total_orders}</h2>
    </div>
  </div>

  <div className="col-lg-3 col-md-6">
    <div className="dashboard-card invoices">
      <FaFileInvoiceDollar className="dashboard-icon"/>
      <h6>Total Invoices</h6>
      <h2>{data.total_invoices}</h2>
    </div>
  </div>

</div>

        {/* Second Row */}
         
         <div className="row g-4 mt-2">

  <div className="col-lg-3 col-md-6">
    <div className="dashboard-card newlead">
      <FaUserPlus className="dashboard-icon"/>
      <h6>New Leads</h6>
      <h2>{data.new_leads}</h2>
    </div>
  </div>

  <div className="col-lg-3 col-md-6">
    <div className="dashboard-card qualified">
      <FaStar className="dashboard-icon"/>
      <h6>Qualified</h6>
      <h2>{data.qualified_leads}</h2>
    </div>
  </div>

  <div className="col-lg-3 col-md-6">
    <div className="dashboard-card converted">
      <FaCheckCircle className="dashboard-icon"/>
      <h6>Converted</h6>
      <h2>{data.converted_leads}</h2>
    </div>
  </div>

  {role === "admin" && (
  <div className="col-lg-3 col-md-6">
    <div className="dashboard-card users">
      <FaUserCheck className="dashboard-icon"/>
      <h6>Active Users</h6>
      <h2>{data.active_users}</h2>
    </div>
  </div>
)}

</div>
        <div className="row mt-4">

  <div className="col-lg-8">
    <div className="card p-4 shadow border-0">
      <h5 className="mb-3">📈 CRM Overview</h5>
      <Bar data={barData} />
    </div>
  </div>

  <div className="col-lg-4">
    <div className="card p-4 shadow border-0">
      <h5 className="mb-3">🎯 Lead Status</h5>
      <Doughnut data={doughnutData} />
    </div>
  </div>

</div>

      </div>
    </Layout>
  );
}

export default Dashboard;