import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>MindConnect</h1>
      <p>
        Your trusted mental health companion. Connect with professionals, join
        supportive communities, and access tools designed specifically for
        student wellbeing.
      </p>
      <div className="home-buttons">
        <Link to="/login"><button className="btn primary">Get Started for Free</button></Link>
        <Link to="/login"><button className="btn secondary">Sign In</button></Link>
      </div>
    </div>
  );
}

export default Home;
