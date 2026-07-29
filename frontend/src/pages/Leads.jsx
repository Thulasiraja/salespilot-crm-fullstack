import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";

function Leads() {
  const role = localStorage.getItem("role");

  const [leads, setLeads] = useState([]);

  const [form, setForm] = useState({
  name: "",
  email: "",
  phone: "",
  company: "",
  source: "",
  status: "New",
});


  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/leads", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setLeads(res.data.leads);
    } catch (err) {
      console.log(err);
    }
  };

  const saveLead = async () => {
    try {
      const token = localStorage.getItem("token");

      if (editingId) {
        await API.put(`/leads/${editingId}`, form, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Lead Updated Successfully");
        setEditingId(null);
      } else {
        await API.post("/leads", form, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Lead Added Successfully");
      }

      setForm({
  name: "",
  email: "",
  phone: "",
  company: "",
  source: "",
  status: "New",
});


      fetchLeads();
    } catch (err) {
      console.log(err);
      alert("Operation Failed");
    }
  };

  const editLead = (lead) => {
    setEditingId(lead._id);

     
    setForm({
  name: lead.name,
  email: lead.email,
  phone: lead.phone,
  company: lead.company || "",
  source: lead.source,
  status: lead.status,
});

  };

  const deleteLead = async (id) => {
    if (!window.confirm("Delete this lead?")) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/leads/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Lead Deleted Successfully");

      fetchLeads();
    } catch (err) {
      console.log(err);
    }
  };

  return (
<Layout>
    <h2 className="mb-4">
        Leads
    </h2>
    {role === "admin" && (
    <div className="card p-3 mb-4">
        <input
      className="form-control mb-2"
      placeholder="Lead Name"
      value={form.name}
      onChange={(e) =>
        setForm({ ...form, name: e.target.value })
      }
    />
        <input
      className="form-control mb-2"
      placeholder="Email"
      value={form.email}
      onChange={(e) =>
        setForm({ ...form, email: e.target.value })
      }
    />
        <input
      className="form-control mb-2"
      placeholder="Phone"
      value={form.phone}
      onChange={(e) =>
        setForm({ ...form, phone: e.target.value })
      }
    />
        <input
      className="form-control mb-2"
      placeholder="Company"
      value={form.company}
      onChange={(e) =>
        setForm({ ...form, company: e.target.value })
      }
    />
        <input
      className="form-control mb-2"
      placeholder="Source"
      value={form.source}
      onChange={(e) =>
        setForm({ ...form, source: e.target.value })
      }
    />
        <select
      className="form-select mb-3"
      value={form.status}
      onChange={(e) =>
            setForm({ ...form, status: e.target.value })
      }
    >
            <option>
                New
            </option>
            <option>
                Contacted
            </option>
            <option>
                Qualified
            </option>
            <option>
                Proposal Sent
            </option>
            <option>
                Won
            </option>
            <option>
                Lost
            </option>
        </select>
        <button
      className={`btn ${editingId ? "btn-warning" : "btn-success"}`}
      onClick={saveLead}
    >
            {editingId ? "Update Lead" : "Save Lead"}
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
                    Status
                </th>
                <th>
                    Actions
                </th>
            </tr>
        </thead>
        <tbody>
            {leads.map((lead) => (
            <tr key={lead._id}>
                <td>
                    {lead.name}
                </td>
                <td>
                    {lead.email}
                </td>
                <td>
                    {lead.phone}
                </td>
                <td>
                    {lead.status}
                </td>
                <td>
                    <button
    className="btn btn-warning btn-sm me-2"
    onClick={() =>
                        editLead(lead)}
  >
    Edit
                    </button>
                    <button
    className="btn btn-danger btn-sm"
    onClick={() =>
                        deleteLead(lead._id)}
  >
    Delete
                    </button>
                </td>
            </tr>
            ))}
        </tbody>
    </table>
</Layout>
);
}

export default Leads;