import { Link } from "react-router-dom";

function Navbar() {
  const styles = {
    nav: {
      background: "#1e293b",
      padding: "15px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    logo: {
      color: "white",
      fontSize: "24px",
      fontWeight: "bold",
    },
    links: {
      display: "flex",
      gap: "20px",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontSize: "18px",
    },
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Attendance System</h2>

      <div style={styles.links}>
        <Link style={styles.link} to="/">
          Dashboard
        </Link>

        <Link style={styles.link} to="/attendance">
          Records
        </Link>

        <Link style={styles.link} to="/add">
          Add Attendance
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;