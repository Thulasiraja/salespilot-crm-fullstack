import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";

function Orders() {

  const role = localStorage.getItem("role");

  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState({
    customer_name: "",
    lead_id: "",
    product_name: "",
    quantity: 1,
    price: 0,
    total_amount: 0,
    order_status: "Pending",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    const res = await API.get("/orders", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setOrders(res.data.orders);
  };

  const saveOrder = async () => {
    const token = localStorage.getItem("token");

    const data = {
      ...form,
      total_amount: Number(form.quantity) * Number(form.price),
    };

    if (editingId) {
      await API.put(`/orders/${editingId}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Order Updated Successfully");
      setEditingId(null);
    } else {
      await API.post("/orders", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Order Added Successfully");
    }

    setForm({
      customer_name: "",
      lead_id: "",
      product_name: "",
      quantity: 1,
      price: 0,
      total_amount: 0,
      order_status: "Pending",
    });

    fetchOrders();
  };

  const editOrder = (order) => {
    setEditingId(order._id);
    setForm(order);
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Delete this order?")) return;

    const token = localStorage.getItem("token");

    await API.delete(`/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchOrders();
  };

  return (
<Layout>
    <h2 className="mb-4">
        Orders
    </h2>
    {role === "admin" && (
    <div className="card p-3 mb-4">
        <input
      className="form-control mb-2"
      placeholder="Customer Name"
      value={form.customer_name}
      onChange={(e) =>
        setForm({ ...form, customer_name: e.target.value })
      }
    />
        <input
      className="form-control mb-2"
      placeholder="Lead ID"
      value={form.lead_id}
      onChange={(e) =>
        setForm({ ...form, lead_id: e.target.value })
      }
    />
        <input
      className="form-control mb-2"
      placeholder="Product Name"
      value={form.product_name}
      onChange={(e) =>
        setForm({ ...form, product_name: e.target.value })
      }
    />
        <input
      type="number"
      className="form-control mb-2"
      placeholder="Quantity"
      value={form.quantity}
      onChange={(e) =>
        setForm({ ...form, quantity: e.target.value })
      }
    />
        <input
      type="number"
      className="form-control mb-2"
      placeholder="Price"
      value={form.price}
      onChange={(e) =>
        setForm({ ...form, price: e.target.value })
      }
    />
        <select
      className="form-select mb-3"
      value={form.order_status}
      onChange={(e) =>
            setForm({ ...form, order_status: e.target.value })
      }
    >
            <option>
                Pending
            </option>
            <option>
                Processing
            </option>
            <option>
                Completed
            </option>
            <option>
                Cancelled
            </option>
        </select>
        <button
      className={`btn ${editingId ? "btn-warning" : "btn-success"}`}
      onClick={saveOrder}
    >
            {editingId ? "Update Order" : "Save Order"}
        </button>
    </div>
    )}
    <table className="table table-bordered">
        <thead className="table-dark">
            <tr>
                <th>
                    Customer
                </th>
                <th>
                    Product
                </th>
                <th>
                    Qty
                </th>
                <th>
                    Price
                </th>
                <th>
                    Total
                </th>
                <th>
                    Status
                </th>
                <th>
                    Action
                </th>
            </tr>
        </thead>
        <tbody>
            {orders.map((order) => (
            <tr key={order._id}>
                <td>
                    {order.customer_name}
                </td>
                <td>
                    {order.product_name}
                </td>
                <td>
                    {order.quantity}
                </td>
                <td>
                    {order.price}
                </td>
                <td>
                    {order.total_amount}
                </td>
                <td>
                    {order.order_status}
                </td>
                <td>
                    {role === "admin" ? (
    <>
                    <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
                        editOrder(order)}
      >
        Edit
                    </button>
                    <button
        className="btn btn-danger btn-sm"
        onClick={() =>
                        deleteOrder(order._id)}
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

export default Orders;  