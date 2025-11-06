import React from "react";

function NotFound() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        color: "#333",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "48px", color: "#e63946" }}>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist or has been moved.</p>
      <a
        href="/"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#457b9d",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        Go Back Home
      </a>
    </div>
  );
}

export default NotFound;
