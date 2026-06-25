function Dashboard() {
  const styles = {
    container: {
      padding: "40px",
      textAlign: "center",
    },
    heading: {
      fontSize: "40px",
      color: "#1e293b",
    },
    card: {
      marginTop: "30px",
      padding: "30px",
      backgroundColor: "#f1f5f9",
      borderRadius: "10px",
      width: "500px",
      margin: "30px auto",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Attendance Dashboard</h1>

      <div style={styles.card}>
        <h2>Welcome</h2>
        <p>Manage student attendance records efficiently.</p>
      </div>
    </div>
  );
}

export default Dashboard;