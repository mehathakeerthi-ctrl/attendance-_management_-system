function AttendanceForm({
  formData,
  handleChange,
  handleSubmit,
}) {
  const styles = {
    form: {
      width: "450px",
      margin: "30px auto",
      display: "flex",
      flexDirection: "column",
      gap: "15px",
      background: "#fff",
      padding: "25px",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    },

    input: {
      padding: "12px",
      fontSize: "16px",
      borderRadius: "5px",
      border: "1px solid #ccc",
    },

    button: {
      backgroundColor: "#2563eb",
      color: "white",
      padding: "12px",
      border: "none",
      cursor: "pointer",
      borderRadius: "5px",
      fontSize: "18px",
    },
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        style={styles.input}
        type="text"
        name="studentId"
        placeholder="Student ID"
        value={formData.studentId}
        onChange={handleChange}
      />

      <input
        style={styles.input}
        type="text"
        name="studentName"
        placeholder="Student Name"
        value={formData.studentName}
        onChange={handleChange}
      />

      <input
        style={styles.input}
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
      />

      <select
        style={styles.input}
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option value="">Select Status</option>
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <button style={styles.button}>
        Save Attendance
      </button>
    </form>
  );
}

export default AttendanceForm;