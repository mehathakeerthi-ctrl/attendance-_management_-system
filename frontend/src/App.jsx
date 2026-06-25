import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AttendanceList from "./pages/AttendanceList";
import AddAttendance from "./pages/AddAttendance";
import EditAttendance from "./pages/EditAttendance";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/attendance" element={<AttendanceList />} />
        <Route path="/add" element={<AddAttendance />} />
        <Route path="/edit/:id" element={<EditAttendance />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;