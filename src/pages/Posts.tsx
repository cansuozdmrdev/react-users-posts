import React, { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
}

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export const Posts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    // Users verisini çek
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));

    // Posts verisini çek
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error(err));
  }, []);

  const handleEdit = (id: number) => {
    alert(`Edit post with ID: ${id}`);
  };

  const handleDelete = (id: number) => {
    alert(`Delete post with ID: ${id}`);
  };

  // userId ile user adını eşleştiren fonksiyon
  const getUserName = (userId: number) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name : "Unknown";
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "1rem", color: "#333" }}>Posts List</h1>
      <table style={{
        borderCollapse: "collapse",
        width: "100%",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
      }}>
        <thead style={{ backgroundColor: "#28a745", color: "#fff" }}>
          <tr>
            <th style={{ padding: "0.5rem" }}>User Name</th>
            <th style={{ padding: "0.5rem" }}>User ID</th>
            <th style={{ padding: "0.5rem" }}>Post ID</th>
            <th style={{ padding: "0.5rem" }}>Title</th>
            <th style={{ padding: "0.5rem" }}>Body</th>
            <th style={{ padding: "0.5rem" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id} style={{
              backgroundColor: "#f9f9f9",
              transition: "0.2s",
              cursor: "pointer"
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = "#d0f0c0"}
            onMouseOut={e => e.currentTarget.style.backgroundColor = "#f9f9f9"}>
              <td style={{ padding: "0.5rem" }}>{getUserName(post.userId)}</td>
              <td style={{ padding: "0.5rem" }}>{post.userId}</td>
              <td style={{ padding: "0.5rem" }}>{post.id}</td>
              <td style={{ padding: "0.5rem" }}>{post.title}</td>
              <td style={{ padding: "0.5rem" }}>{post.body}</td>
              <td style={{ padding: "0.5rem", display: "flex", gap: "0.5rem" }}>
                <button style={{
                  padding: "0.3rem 0.6rem",
                  border: "none",
                  borderRadius: "6px",
                  backgroundColor: "#f1c40f",
                  cursor: "pointer"
                }} onClick={() => handleEdit(post.id)}>Edit</button>
                <button style={{
                  padding: "0.3rem 0.6rem",
                  border: "none",
                  borderRadius: "6px",
                  backgroundColor: "#e74c3c",
                  color: "#fff",
                  cursor: "pointer"
                }} onClick={() => handleDelete(post.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
