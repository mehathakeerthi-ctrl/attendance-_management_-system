import { useState } from "react";
import API from "../services/api";
import AttendanceForm from "../components/AttendanceForm";

function AddAttendance() {
  const [formData, setFormData] = useState({
    studentId: "",
    studentName: "",
    department: "",
    status: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/add", formData);

      alert("Attendance Added Successfully");

      setFormData({
        studentId: "",
        studentName: "",
        department: "",
        status: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        Add Attendance
      </h1>

      <AttendanceForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />
    </div>
  );
}

export default AddAttendance;