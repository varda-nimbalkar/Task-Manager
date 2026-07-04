import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>Task Manager</h1>
      <h3>Welcome to Task Manager Application</h3>

      <div style={{ marginTop: "40px" }}>
        <Link to="/login">
          <button
            style={{
              marginRight: "20px",
              padding: "10px 20px",
            }}
          >
            Login
          </button>
        </Link>

        <Link to="/register">
          <button
            style={{
              padding: "10px 20px",
            }}
          >
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}

export default HomePage;