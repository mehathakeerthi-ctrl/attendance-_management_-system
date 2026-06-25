import { Link } from "react-router-dom";

function AttendanceTable({ data, deleteAttendance }) {
  const styles = {
    table: {
      width: "90%",
      margin: "20px auto",
      borderCollapse: "collapse",
    },

    th: {
      background: "#1e293b",
      color: "white",
      padding: "12px",
    },

    td: {
      border: "1px solid #ddd",
      padding: "10px",
      textAlign: "center",
    },

    edit: {
      background: "#16a34a",
      color: "white",
      padding: "8px 12px",
      marginRight: "10px",
      textDecoration: "none",
      borderRadius: "5px",
    },

    delete: {
      background: "#dc2626",
      color: "white",
      padding: "8px 12px",
      border: "none",
      cursor: "pointer",
      borderRadius: "5px",
    },
  };

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>Student ID</th>
          <th style={styles.th}>Name</th>
          <th style={styles.th}>Department</th>
          <th style={styles.th}>Status</th>
          <th style={styles.th}>Actions</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item) => (
          <tr key={item._id}>
            <td style={styles.td}>{item.studentId}</td>
            <td style={styles.td}>{item.studentName}</td>
            <td style={styles.td}>{item.department}</td>
            <td style={styles.td}>{item.status}</td>

            <td style={styles.td}>
              <Link
                style={styles.edit}
                to={`/edit/${item._id}`}
              >
                Edit
              </Link>

              <button
                style={styles.delete}
                onClick={() =>
                  deleteAttendance(item._id)
                }
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AttendanceTable;