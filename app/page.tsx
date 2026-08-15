"use client";

import { useState } from "react";

export default function Home() {
  const [active, setActive] = useState("Dashboard");

  const menu = [
    "Dashboard",
    "Speaking Practice",
    "AI Chat",
    "Group Discussion",
    "AI Interview",
    "Writing Coach",
    "Progress"
  ];

  const cards = [
    ["🎤", "Speaking Practice", "Improve your fluency and confidence."],
    ["💬", "AI Chat", "Practice natural conversations with AI."],
    ["🧑‍🤝‍🧑", "Group Discussion", "Practice GD topics and speaking skills."],
    ["👔", "AI Interview", "Prepare for HR and technical interviews."],
    ["✍️", "Writing Coach", "Improve grammar and vocabulary."],
    ["📊", "Progress", "Track your learning progress."]
  ];

  return (
    <main className="app">
      <aside className="sidebar">
        <div className="logo">
          Speak<span>Up</span> AI
        </div>

        <p className="tag">Communication Coach</p>

        {menu.map((item) => (
          <button
            key={item}
            className={active === item ? "nav active" : "nav"}
            onClick={() => setActive(item)}
          >
            {item}
          </button>
        ))}

        <div className="sideCard">
          <strong>🔥 7 Day Streak</strong>
          <p>Keep practicing every day!</p>
        </div>
      </aside>

      <section className="content">
        <header className="header">
          <div>
            <p className="eyebrow">WELCOME BACK 👋</p>

            <h1>
              Build confidence.
              <br />
              <span>Speak better.</span>
            </h1>

            <p className="subtitle">
              Your AI-powered communication practice platform.
            </p>
          </div>

          <div className="profile">
            <div className="avatar">D</div>
            <div>
              <strong>Dhivya</strong>
              <small>Level 8 • 2,450 XP</small>
            </div>
          </div>
        </header>

        <div className="stats">
          <div className="stat">
            <strong>2,450</strong>
            <span>⚡ Total XP</span>
          </div>

          <div className="stat">
            <strong>7</strong>
            <span>🔥 Day Streak</span>
          </div>

          <div className="stat">
            <strong>82%</strong>
            <span>📈 Confidence</span>
          </div>

          <div className="stat">
            <strong>36</strong>
            <span>🎯 Sessions</span>
          </div>
        </div>

        <section className="hero">
          <div>
            <p className="eyebrow">TODAY'S PRACTICE</p>

            <h2>
              Ready to level up your communication?
            </h2>

            <p>
              Start a speaking session and improve your confidence.
            </p>

            <button
              className="primary"
              onClick={() => setActive("Speaking Practice")}
            >
              🎤 Start Speaking Practice →
            </button>
          </div>

          <div className="heroIcon">
            🎙️
          </div>
        </section>

        <div className="sectionTitle">
          <h2>Practice Hub</h2>
          <p>Choose a skill and start practicing.</p>
        </div>

        <div className="grid">
          {cards.map(([icon, title, description]) => (
            <button
              className="feature"
              key={title}
              onClick={() => setActive(title)}
            >
              <div className="featureIcon">{icon}</div>

              <h3>{title}</h3>

              <p>{description}</p>

              <span>Start →</span>
            </button>
          ))}
        </div>

        <div className="current">
          Current section: <strong>{active}</strong>
        </div>

        <footer>
          <span>SpeakUp AI © 2026</span>
          <span>Practice • Improve • Succeed 🚀</span>
        </footer>
      </section>
    </main>
  );
}
