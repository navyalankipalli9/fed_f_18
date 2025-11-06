import React from "react";

function MoodTracker() {
  return (
    <div className="mood-tracker">
      <h2>Mood Tracker 📈</h2>
      <p>Track your emotional wellbeing and discover patterns in your journey.</p>

      <div className="mood-section">
        <h4>How are you feeling today?</h4>
        <div className="mood-options">
          {["Very Low", "Low", "Neutral", "Good", "Excellent"].map((mood) => (
            <button key={mood} className="mood-btn">{mood}</button>
          ))}
        </div>
        <textarea placeholder="Additional notes..."></textarea>
      </div>
    </div>
  );
}

export default MoodTracker;
