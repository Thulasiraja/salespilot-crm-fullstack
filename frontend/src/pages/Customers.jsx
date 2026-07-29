import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";

function Customers() {
  const role = localStorage.getItem("role");
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
  name: "",
  email: "",
  phone: "",
});

const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/customers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(res.data);    
  
      setCustomers(res.data.customers);
    } catch (err) {
      console.error(err);
    }
  };
  
  const addCustomer = async () => {
  try {
    const token = localStorage.getItem("token");

    if (editingId) {
      await API.put(`/customers/${editingId}`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Customer Updated Successfully");
      setEditingId(null);
    } else {
      await API.post("/customers", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Customer Added Successfully");
    }

    setForm({
      name: "",
      email: "",
      phone: "",
    });

    fetchCustomers();
  } catch (err) {
    console.error(err);
    alert("Operation Failed");
  }
};

 const deleteCustomer = async (id) => {
  if (!window.confirm("Are you sure you want to delete this customer?")) {
    return;
  }
  try {
    const token = localStorage.getItem("token");

    await API.delete(`/customers/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("Customer Deleted Successfully");

    fetchCustomers();
  } catch (err) {
    console.error(err);
    alert("Delete Failed");
  }
};

const editCustomer = (customer) => {
  setEditingId(customer._id);

  setForm({
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
  });
};  



  return (
<Layout>
    <h2 className="mb-4">
        Customers
    </h2>
    {role === "admin" && (
    <div className="card p-3 mb-4">
        <input
      className="form-control mb-2"
      placeholder="Customer Name"
      value={form.name}
      onChange={(e) =>
        setForm({ ...form, name: e.target.value })}
    />
        <input
      className="form-control mb-2"
      placeholder="Email"
      value={form.email}
      onChange={(e) =>
        setForm({ ...form, email: e.target.value })}
    />
        <input
      className="form-control mb-2"
      placeholder="Phone"
      value={form.phone}
      onChange={(e) =>
        setForm({ ...form, phone: e.target.value })}
    />
        <button
      className={`btn ${editingId ? "btn-warning" : "btn-success"}`}
      onClick={addCustomer}
    >
            {editingId ? "Update Customer" : "Save Customer"}
        </button>
    </div>
    )}
    <table className="table table-bordered table-hover">
        <thead className="table-dark">
            <tr>
                <th>
                    Name
                </th>
                <th>
                    Email
                </th>
                <th>
                    Phone
                </th>
                <th>
                    Actions
                </th>
            </tr>
        </thead>
        <tbody>
            {customers.map((customer) => (
            <tr key={customer._id}>
                <td>
                    {customer.name}
                </td>
                <td>
                    {customer.email}
                </td>
                <td>
                    {customer.phone}
                </td>
                <td>
                    {role === "admin" ? (
    <>
                    <button
            className="btn btn-warning btn-sm me-2"
        onClick={() =>
                        editCustomer(customer)}
      >
        Edit
                    </button>
                    <button
        className="btn btn-danger btn-sm"
        onClick={() =>
                        deleteCustomer(customer._id)}
      >
        Delete
                    </button>
                </>
                ) : (
                <span className="text-success fw-bold">
                    View Only
                </span>
                )}
            </td>
        </tr>
        ))}
    </tbody>
</table>
</Layout>
);
}

export default Customers;