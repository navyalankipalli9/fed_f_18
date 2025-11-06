import React from "react";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Welcome back, Alex! 👋</h2>
      <p>Let's continue your wellness journey.</p>

      <div className="quick-actions">
        <div className="card">
          <h4>Daily Mood Check-in</h4>
          <button className="btn">Log Mood</button>
        </div>

        <div className="card">
          <h4>Schedule Therapy Session</h4>
          <p>Book an appointment with a licensed counselor.</p>
        </div>

        <div className="card">
          <h4>Join Support Group</h4>
          <p>Connect with peers facing similar challenges.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
