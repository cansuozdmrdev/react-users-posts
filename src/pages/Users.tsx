import React, { useEffect, useState } from "react";
import "./Users.css"; 

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

export const Users = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  const handleEdit = (id: number) => {
    alert(`Edit user with ID: ${id}`);
  };

  const handleDelete = (id: number) => {
    alert(`Delete user with ID: ${id}`);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "1rem", color: "#333" }}>Users List</h1>
      <table style={{
        borderCollapse: "collapse",
        width: "100%",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
      }}>
        <thead style={{ backgroundColor: "#3498db", color: "#fff" }}>
          <tr>
            <th style={{ padding: "0.5rem" }}>ID</th>
            <th style={{ padding: "0.5rem" }}>Name</th>
            <th style={{ padding: "0.5rem" }}>Username</th>
            <th style={{ padding: "0.5rem" }}>Email</th>
            <th style={{ padding: "0.5rem" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} style={{
              backgroundColor: "#f9f9f9",
              transition: "0.2s",
              cursor: "pointer"
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = "#e0f7fa"}
            onMouseOut={e => e.currentTarget.style.backgroundColor = "#f9f9f9"}>
              <td style={{ padding: "0.5rem" }}>{user.id}</td>
              <td style={{ padding: "0.5rem" }}>{user.name}</td>
              <td style={{ padding: "0.5rem" }}>{user.username}</td>
              <td style={{ padding: "0.5rem" }}>{user.email}</td>
              <td style={{ padding: "0.5rem", display: "flex", gap: "0.5rem" }}>
                <button style={{
                  padding: "0.3rem 0.6rem",
                  border: "none",
                  borderRadius: "6px",
                  backgroundColor: "#f1c40f",
                  cursor: "pointer"
                }} onClick={() => handleEdit(user.id)}>Edit</button>
                <button style={{
                  padding: "0.3rem 0.6rem",
                  border: "none",
                  borderRadius: "6px",
                  backgroundColor: "#e74c3c",
                  color: "#fff",
                  cursor: "pointer"
                }} onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
