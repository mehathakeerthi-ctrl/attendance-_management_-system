import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import AttendanceForm from "../components/AttendanceForm";

function EditAttendance() {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    studentId: "",
    studentName: "",
    department: "",
    status: "",
  });

  const loadAttendance = async () => {
    const res = await API.get(`/${id}`);

    setFormData({
      studentId: res.data.studentId,
      studentName: res.data.studentName,
      department: res.data.department,
      status: res.data.status,
    });
  };

  useEffect(() => {
    loadAttendance();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.put(`/${id}`, formData);

    alert("Attendance Updated");
  };

  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        Edit Attendance
      </h1>

      <AttendanceForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />
    </div>
  );
}

export default EditAttendance;