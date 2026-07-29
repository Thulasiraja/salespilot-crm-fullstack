import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";

function Invoices() {
  const role = localStorage.getItem("role");
  const [invoices, setInvoices] = useState([]);

  const [form, setForm] = useState({
    order_id: "",
    customer_name: "",
    total_amount: "",
    payment_status: "Pending",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/invoices", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setInvoices(res.data.invoices);
    } catch (err) {
      console.log(err);
    }
  };

  const saveInvoice = async () => {
    try {
      const token = localStorage.getItem("token");

      if (editingId) {
        await API.put(`/invoices/${editingId}`, form, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Invoice Updated Successfully");
        setEditingId(null);
      } else {
        await API.post("/invoices", form, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Invoice Created Successfully");
      }

      setForm({
        order_id: "",
        customer_name: "",
        total_amount: "",
        payment_status: "Pending",
      });

      fetchInvoices();
    } catch (err) {
      console.log(err);
      alert("Operation Failed");
    }
  };

  const editInvoice = (invoice) => {
    setEditingId(invoice._id);

    setForm({
      order_id: invoice.order_id,
      customer_name: invoice.customer_name,
      total_amount: invoice.total_amount,
      payment_status: invoice.payment_status,
    });
  };

  const deleteInvoice = async (id) => {
    if (!window.confirm("Delete this invoice?")) return;

    const token = localStorage.getItem("token");

    await API.delete(`/invoices/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("Invoice Deleted Successfully");

    fetchInvoices();
  };

  return (
<Layout>
    <h2 className="mb-4">
        Invoices
    </h2>
    {role === "admin" && (
    <div className="card p-3 mb-4">
        <input
      className="form-control mb-2"
      placeholder="Order ID"
      value={form.order_id}
      onChange={(e) =>
        setForm({ ...form, order_id: e.target.value })
      }
    />
        <input
      className="form-control mb-2"
      placeholder="Customer Name"
      value={form.customer_name}
      onChange={(e) =>
        setForm({ ...form, customer_name: e.target.value })
      }
    />
        <input
      type="number"
      className="form-control mb-2"
      placeholder="Total Amount"
      value={form.total_amount}
      onChange={(e) =>
        setForm({ ...form, total_amount: e.target.value })
      }
    />
        <select
      className="form-select mb-3"
      value={form.payment_status}
      onChange={(e) =>
            setForm({
          ...form,
          payment_status: e.target.value,
        })
      }
    >
            <option>
                Pending
            </option>
            <option>
                Paid
            </option>
            <option>
                Partial
            </option>
        </select>
        <button
      className={`btn ${editingId ? "btn-warning" : "btn-success"}`}
      onClick={saveInvoice}
    >
            {editingId ? "Update Invoice" : "Create Invoice"}
        </button>
    </div>
    )}
    <table className="table table-bordered table-hover">
        <thead className="table-dark">
            <tr>
                <th>
                    Invoice No
                </th>
                <th>
                    Customer
                </th>
                <th>
                    Order ID
                </th>
                <th>
                    Total
                </th>
                <th>
                    Status
                </th>
                <th>
                    Actions
                </th>
            </tr>
        </thead>
        <tbody>
            {invoices.map((invoice) => (
            <tr key={invoice._id}>
                <td>
                    {invoice.invoice_number}
                </td>
                <td>
                    {invoice.customer_name}
                </td>
                <td>
                    {invoice.order_id}
                </td>
                <td>
                    ₹ {invoice.total_amount}
                </td>
                <td>
                    {invoice.payment_status}
                </td>
                <td>
                    {role === "admin" ? (
    <>
                    <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
                        editInvoice(invoice)}
      >
        Edit
                    </button>
                    <button
        className="btn btn-danger btn-sm"
        onClick={() =>
                        deleteInvoice(invoice._id)}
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

export default Invoices;