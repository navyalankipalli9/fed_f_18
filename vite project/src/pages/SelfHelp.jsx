import React from "react";

function SelfHelp() {
  return (
    <div className="self-help">
      <h2>Self-Help Toolkit ✨</h2>
      <p>Discover tools and techniques to support your mental wellness journey.</p>

      <div className="affirmation">
        <h4>Daily Affirmation</h4>
        <blockquote>"I am capable of handling whatever challenges come my way today."</blockquote>
        <button className="btn">New Affirmation</button>
      </div>

      <div className="quick-self-care">
        <h4>Quick Self-Care</h4>
        <ul>
          <li>Take a 10-minute walk</li>
          <li>Do gentle stretches</li>
          <li>Drink a glass of water</li>
          <li>Practice gratitude</li>
        </ul>
      </div>
    </div>
  );
}

export default SelfHelp;
