import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import { Toaster } from "react-hot-toast";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <aside className="sidebar">
          <nav>
            <Link to="/"><h2 className="logo">HRMS Lite</h2></Link>
            <Link to="/employees">Employees</Link>
            <Link to="/attendance">Attendance</Link>
          </nav>
        </aside>

        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/attendance" element={<Attendance />} />
          </Routes>
        </main>
      </div>
      <Toaster
  position="top-right"
  toastOptions={{
    style: {
      background: "#111827",
      color: "#fff"
    }
  }}
/>
    </Router>
  );
}

export default App;
