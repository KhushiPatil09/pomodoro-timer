import { useState, useEffect, useRef } from "react";

const MODES = {
  pomodoro: { label: "Pomodoro", duration: 25 * 60 },
  short: { label: "Short Break", duration: 5 * 60 },
  long: { label: "Long Break", duration: 15 * 60 },
};

function formatTime(s) {
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export default function PomodoroTimer() {
  const [mode, setMode] = useState("pomodoro");
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro.duration);
  const [running, setRunning] = useState(false);
  const [rounds, setRounds] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            if (mode === "pomodoro") setRounds((r) => r + 1);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, mode]);

  const switchMode = (m) => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setMode(m);
    setTimeLeft(MODES[m].duration);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setTimeLeft(MODES[mode].duration);
  };

  const progress = 1 - timeLeft / MODES[mode].duration;

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f5f5f5",
      fontFamily: "sans-serif",
    }}>
      <div style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "40px 48px",
        textAlign: "center",
        boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
        width: "320px",
      }}>
        <h2 style={{ margin: "0 0 24px", fontSize: "18px", fontWeight: "600", color: "#111" }}>
          Pomodoro Timer
        </h2>

        <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: "32px" }}>
          {Object.entries(MODES).map(([key, val]) => (
            <button
              key={key}
              onClick={() => switchMode(key)}
              style={{
                padding: "6px 12px",
                borderRadius: "8px",
                border: "1px solid",
                borderColor: mode === key ? "#e05c3a" : "#ddd",
                background: mode === key ? "#e05c3a" : "#fff",
                color: mode === key ? "#fff" : "#555",
                fontSize: "12px",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              {val.label}
            </button>
          ))}
        </div>

        <div style={{ fontSize: "72px", fontWeight: "700", color: "#111", letterSpacing: "-2px", marginBottom: "8px" }}>
          {formatTime(timeLeft)}
        </div>

        <div style={{ height: "4px", background: "#eee", borderRadius: "4px", marginBottom: "32px" }}>
          <div style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: "#e05c3a",
            borderRadius: "4px",
            transition: "width 1s linear",
          }} />
        </div>

        <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginBottom: "28px" }}>
          <button
            onClick={() => setRunning((r) => !r)}
            style={{
              padding: "10px 32px",
              borderRadius: "8px",
              border: "none",
              background: "#e05c3a",
              color: "#fff",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {running ? "Pause" : "Start"}
          </button>
          <button
            onClick={reset}
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              background: "#fff",
              color: "#555",
              fontSize: "15px",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Reset
          </button>
        </div>

        <p style={{ margin: 0, fontSize: "13px", color: "#aaa" }}>
          🍅 {rounds} {rounds === 1 ? "round" : "rounds"} completed today
        </p>
      </div>
    </div>
  );
}
