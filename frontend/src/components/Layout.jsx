import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div className="d-flex">

      <Sidebar />

      <div
        className="main-content"
        style={{
          width: "calc(100% - 260px)",
          marginLeft: "260px",
          minHeight: "100vh",
        }}
      >
        <Navbar />

        <div className="container-fluid py-4 px-4">
          {children}
        </div>

      </div>

    </div>
  );
}

export default Layout;