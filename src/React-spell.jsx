import React, { useEffect, useState, useRef } from "react";
import './React-spell.css';

const TIME_LIMIT = 30;

export const ReactSpell = () => {
  const [task, setTask] = useState({
    time: TIME_LIMIT,
    wpm: 0,
    accuracy: 0,
    isRunning: false,
    isCompleted: false,
    text: "",
    userInput: "",
    finishedTime: "",
    feedback: "",
    showResult: false,
    isInitial: true
  });

  const textList = [
    "Consistency is more important than motivation.",
    "Learning to code opens many career opportunities.",
    "Small daily improvements lead to big results.",
    "Debugging teaches patience and problem solving.",
    "JavaScript is powerful and flexible.",
    "A strong foundation makes advanced topics easier.",
    "Good developers write readable code.",
    "Errors help you learn faster.",
    "Clean code saves time in the future.",
    "Typing speed improves with regular practice."
  ];

  const inputRef = useRef(null);

  const getFeedback = (wpm) => {
    if (wpm >= 60) return "Legendary Speed! You are a Typing Ninja! 🥷";
    if (wpm >= 40) return "Fantastic! Your fingers are flying! 🚀";
    if (wpm >= 25) return "Great job! Keep practicing for pro level. ✨";
    return "Nice effort! Focus on rhythm to get faster. 💪";
  };

  const handleStart = () => {
    const random = Math.floor(Math.random() * textList.length);
    setTask({
      time: TIME_LIMIT,
      wpm: 0,
      accuracy: 0,
      isRunning: true,
      isCompleted: false,
      text: textList[random],
      userInput: "",
      finishedTime: "",
      feedback: "",
      showResult: false,
      isInitial: false
    });
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleFinish = () => {
    if (!task.isRunning) return;

    const original = task.text;
    const typed = task.userInput;
    let correct = 0;

    const minLength = Math.min(typed.length, original.length);
    for (let i = 0; i < minLength; i++) {
      if (typed[i] === original[i]) correct++;
    }

    const accuracy = Math.round((correct / original.length) * 100);
    const timeTaken = TIME_LIMIT - task.time;
    const minutes = (timeTaken / 60) || 0.01;
    const wpm = Math.round((typed.length / 5) / minutes);

    setTask(prev => ({
      ...prev,
      isRunning: false,
      isCompleted: true,
      showResult: true,
      accuracy,
      wpm,
      feedback: getFeedback(wpm),
      finishedTime: `${timeTaken}s`
    }));
  };

  useEffect(() => {
    let interval;
    if (task.isRunning && task.time > 0) {
      interval = setInterval(() => {
        setTask(prev => ({ ...prev, time: prev.time - 1 }));
      }, 1000);
    } else if (task.time === 0 && task.isRunning) {
      handleFinish();
    }
    return () => clearInterval(interval);
  }, [task.isRunning, task.time]);

  return (
    <div className="app-container">
      <div className="main-card">
        {task.isInitial ? (
          <div className="fade-in">
            <h1 className="main-title">Type<span className="cyan">Master</span> Pro</h1>
            <p className="subtitle">Enhance your typing speed with daily challenges.</p>
            <button className="btn btn-primary pulse" onClick={handleStart}>
              Start Challenge
            </button>
          </div>
        ) : (
          <div className="fade-in">
            <div className="stats-header">
              <div className={`stat-item ${task.time < 10 ? 'critical' : ''}`}>
                Time: <span>{task.time}s</span>
              </div>
              <div className="stat-item">WPM: <span>{task.wpm}</span></div>
            </div>

            <div className="text-preview">
              {task.text.split("").map((char, i) => {
                let statusColor = "#64748b";
                if (i < task.userInput.length) {
                  statusColor = char === task.userInput[i] ? "#22c55e" : "#ef4444";
                }
                return (
                  <span
                    key={i}
                    style={{ color: statusColor, userSelect: "none" }}
                    onCopy={e => e.preventDefault()}
                    onContextMenu={e => e.preventDefault()}
                  >
                    {char}
                  </span>
                );
              })}
            </div>

            <textarea
              ref={inputRef}
              className="typing-area"
              placeholder="Start typing the text above..."
              value={task.userInput}
              onChange={(e) => setTask(prev => ({ ...prev, userInput: e.target.value }))}
              onKeyDown={(e) => e.key === 'Enter' && handleFinish()}
            />

            <div className="action-row">
              <button
                className={`btn btn-primary ${task.userInput.length > 0 ? 'active' : 'disabled'}`}
                onClick={handleFinish}
                disabled={task.userInput.length === 0}
              >
                Submit Result 🏁
              </button>
            </div>
          </div>
        )}

        {task.showResult && (
          <div className="modal-backdrop">
            <div className="modal-content">
              <div className="trophy">🏆</div>
              <h2>Assessment Report</h2>
              <p className="feedback-text">{task.feedback}</p>

              <div className="grid-stats">
                <div className="grid-item"><small>SPEED</small><strong>{task.wpm} WPM</strong></div>
                <div className="grid-item"><small>ACCURACY</small><strong>{task.accuracy}%</strong></div>
                <div className="grid-item"><small>TIME</small><strong>{task.finishedTime}</strong></div>
              </div>

              <div className="modal-buttons">
                <button className="btn btn-outline" onClick={() => setTask(prev => ({ ...prev, isInitial: true, showResult: false }))}>
                  Back to Home
                </button>
                <button className="btn btn-primary" onClick={handleStart}>
                  Again Challenge
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
