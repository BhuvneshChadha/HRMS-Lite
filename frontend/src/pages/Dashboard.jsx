import { useEffect, useState } from "react";
import api from "../api";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const empRes = await api.get("/employees/");
    setEmployees(empRes.data);

    const allAttendance = [];

    for (let emp of empRes.data) {
      const res = await api.get(`/attendance/${emp.id}`);
      allAttendance.push(...res.data);
    }

    setAttendance(allAttendance);
  };

  const totalPresent = attendance.filter(a => a.status === "Present").length;
  const totalAbsent = attendance.filter(a => a.status === "Absent").length;

  return (
    <div>
  <h2 style={{ marginBottom: "20px" }}>Dashboard</h2>

  <div style={{ display: "flex", gap: "20px" }}>
    <div className="card" style={{ flex: 1 }}>
      <h3>Total Employees</h3>
      <h1>{employees.length}</h1>
    </div>

    <div className="card" style={{ flex: 1 }}>
      <h3>Total Present</h3>
      <h1>{totalPresent}</h1>
    </div>

    <div className="card" style={{ flex: 1 }}>
      <h3>Total Absent</h3>
      <h1>{totalAbsent}</h1>
    </div>
  </div>
</div>

  );
}

export default Dashboard;
