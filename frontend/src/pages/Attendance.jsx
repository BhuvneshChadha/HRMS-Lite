import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import getErrorMessage from "../getErrorMsg";
import api from "../api";

import Card from "../components/Card";
import Button from "../components/Button";
import Spinner from "../components/Spinner";
import EmptyState from "../components/EmptyState";
import StatusBadge from "../components/StatusBadge";

function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");
  const [attendance, setAttendance] = useState([]);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees/");
      setEmployees(res.data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const fetchAttendance = async (employeeId) => {
    if (!employeeId) return;

    setLoading(true);

    try {
      let url = `/attendance/${employeeId}`;
      if (fromDate && toDate) {
        url += `?from_date=${fromDate}&to_date=${toDate}`;
      }

      const res = await api.get(url);
      setAttendance(res.data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    fetchAttendance(selectedEmployee);
  }, [selectedEmployee]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedEmployee || !date) {
      toast.error("Please select employee and date");
      return;
    }

    setSubmitting(true);

    try {
      await api.post("/attendance/", {
        employee_id: Number(selectedEmployee),
        date,
        status
      });

      setDate("");
      await fetchAttendance(selectedEmployee);
      toast.success("Attendance marked successfully");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }

    setSubmitting(false);
  };

  return (
    <div>
      <Card>
        <h2>Mark Attendance</h2>

        <form onSubmit={handleSubmit}>
          <select
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
          >
            <option value="">Select Employee</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>
                {emp.full_name} ({emp.employee_id})
              </option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>

          <Button loading={submitting}>
            Mark Attendance
          </Button>
        </form>
      </Card>

      <Card className="fade-in">
        <h2>Attendance Records</h2>

        <div style={{ marginBottom: "15px" }}>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            style={{ marginLeft: "10px" }}
          />
          <Button
            onClick={() => fetchAttendance(selectedEmployee)}
            style={{ marginLeft: "10px" }}
          >
            Filter
          </Button>
        </div>

        {loading && (
          <div className="loading">
            <Spinner />
          </div>
        )}

        {!loading && selectedEmployee && attendance.length === 0 && (
          <EmptyState message="No attendance records found." />
        )}

        {!loading &&
          attendance.map(record => (
            <div
              key={record.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px"
              }}
            >
              <div>{record.date}</div>
              <StatusBadge status={record.status} />
            </div>
          ))}

        {attendance.length > 0 && (
          <p style={{ marginTop: "15px" }}>
            <strong>
              Total Present Days:{" "}
              {attendance.filter(a => a.status === "Present").length}
            </strong>
          </p>
        )}
      </Card>
    </div>
  );
}

export default Attendance;
