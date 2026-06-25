import { useEffect, useState } from "react";
import API from "../services/api";
import AttendanceTable from "../components/AttendanceTable";

function AttendanceList() {
  const [attendance, setAttendance] = useState([]);

  const fetchAttendance = async () => {
    try {
      const res = await API.get("/");
      setAttendance(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const deleteAttendance = async (id) => {
    await API.delete(`/${id}`);
    fetchAttendance();
  };

  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        Attendance Records
      </h1>

      <AttendanceTable
        data={attendance}
        deleteAttendance={deleteAttendance}
      />
    </div>
  );
}

export default AttendanceList;