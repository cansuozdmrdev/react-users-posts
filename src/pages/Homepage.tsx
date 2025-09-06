import React from "react";
import { Link } from "react-router-dom";

export const Homepage = () => {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #71b7e6, #9b59b6)",
      fontFamily: "Arial, sans-serif",
      color: "#fff",
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Welcome to the Dashboard</h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>
        Navigate to see Users or Posts.
      </p>
      <div style={{ display: "flex", gap: "1rem" }}>
        <Link to="/users">
          <button style={{
            padding: "1rem 2rem",
            fontSize: "1rem",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#3498db",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#2980b9")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#3498db")}
          >
            Users List
          </button>
        </Link>
        <Link to="/posts">
          <button style={{
            padding: "1rem 2rem",
            fontSize: "1rem",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#2ecc71",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#27ae60")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#2ecc71")}
          >
            Posts List
          </button>
        </Link>
      </div>
    </div>
  );
};
