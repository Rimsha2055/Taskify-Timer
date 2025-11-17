import React from "react";

function Timer({ seconds }) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const label = `${String(mins).padStart(2, "0")}:{""}${String(secs).padStart(2, "0")}`;

  return (
    <time className="timer" dateTime={`PT${seconds}S`} aria-label={`Time spent ${mins} minutes and ${secs} seconds`}>
      {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
    </time>
  );
}

export default Timer;
