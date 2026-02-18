import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import getErrorMessage from "../getErrorMsg";
import api from "../api";

import Card from "../components/Card";
import Button from "../components/Button";
import Spinner from "../components/Spinner";
import EmptyState from "../components/EmptyState";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: ""
  });

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await api.get("/employees/");
      setEmployees(res.data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post("/employees/", form);
      setForm({
        employee_id: "",
        full_name: "",
        email: "",
        department: ""
      });

      await fetchEmployees();
      toast.success("Employee added successfully");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }

    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );
    if (!confirmDelete) return;

    setDeletingId(id);

    try {
      await api.delete(`/employees/${id}`);
      await fetchEmployees();
      toast.success("Employee deleted");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }

    setDeletingId(null);
  };

  return (
    <div>
      <Card>
        <h2>Add Employee</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Employee ID"
            value={form.employee_id}
            onChange={(e) => setForm({ ...form, employee_id: e.target.value })}
            required
          />
          <input
            placeholder="Full Name"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            required
          />

          <Button loading={submitting}>
            Add Employee
          </Button>
        </form>
      </Card>

      <Card className="fade-in">
        <h2>Employee List</h2>

        {loading && (
          <div className="loading">
            <Spinner />
          </div>
        )}

        {!loading && employees.length === 0 && (
          <EmptyState message="No employees found. Add your first employee." />
        )}

        {!loading && employees.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.employee_id}</td>
                  <td>{emp.full_name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>
                    <Button
                      loading={deletingId === emp.id}
                      onClick={() => handleDelete(emp.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}

export default Employees;
