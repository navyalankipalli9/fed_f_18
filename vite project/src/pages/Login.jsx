import React, { useState } from "react";

function Login() {
  const [role, setRole] = useState("student");

  return (
    <div className="login">
      <h2>Welcome Back to MindConnect</h2>
      <p>Sign in to continue your wellness journey</p>

      <div className="role-toggle">
        <button onClick={() => setRole("student")} className={role === "student" ? "active" : ""}>Student</button>
        <button onClick={() => setRole("admin")} className={role === "admin" ? "active" : ""}>Admin</button>
      </div>

      <input type="email" placeholder="Enter your email" />
      <input type="password" placeholder="Enter your password" />
      <button className="btn login-btn">Sign In</button>
      <a href="/">Forgot password?</a>
    </div>
  );
}

export default Login;
