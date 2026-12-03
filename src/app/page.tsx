"use client";

import { useEffect, useState } from "react";

type StudentProfile = {
  name?: string;
  age?: string;
  location?: string;
  education?: string;
  institution?: string;
  stream?: string;
  marks?: string;
  interests?: string[];
  strengths?: string[];
  careerGoal?: string;
};

const stats = [
  { label: "Career matches", value: "12", icon: "✦" },
  { label: "Skills identified", value: "08", icon: "◇" },
  { label: "Goals completed", value: "04", icon: "✓" },
];

const careers = [
  { name: "Software Engineer", category: "Technology", match: "96%", color: "gold" },
  { name: "Data Scientist", category: "Data & Analytics", match: "91%", color: "blue" },
  { name: "AI Researcher", category: "Artificial Intelligence", match: "87%", color: "brown" },
];

export default function Home() {
  const [studentProfile, setStudentProfile] =
    useState<StudentProfile | null>(null);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("acado_student_profile");

      if (savedProfile) {
        setStudentProfile(JSON.parse(savedProfile));
      }
    } catch (error) {
      console.error("Unable to load student profile:", error);
    }
  }, []);

  const studentName = studentProfile?.name?.trim() || "Student";
  const studentInitial = studentName.charAt(0).toUpperCase();

  return (
    <main className="dashboard">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">A.</div>
          <div>
            <h2>acado</h2>
            <span>YOUR FUTURE, MAPPED.</span>
          </div>
        </div>

        <div className="nav-section">
          <p className="nav-label">WORKSPACE</p>
          <a className="nav-item active"><span>⌂</span> Overview</a>
          <a className="nav-item"><span>✦</span> Career Discovery</a>
          <a className="nav-item"><span>▤</span> My Roadmap</a>
          <a className="nav-item"><span>◎</span> Explore Colleges</a>
          <a className="nav-item"><span>◷</span> Entrance Exams</a>
        </div>

        <div className="nav-section">
          <p className="nav-label">GROWTH</p>
          <a className="nav-item"><span>◇</span> Skill Development</a>
          <a className="nav-item"><span>☆</span> Opportunities</a>
          <a className="nav-item"><span>◉</span> AI Career Assistant</a>
        </div>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span>✦</span>
            <h4>A little guidance goes a long way.</h4>
            <p>Your next step is closer than you think.</p>
            <button>Explore guidance ↗</button>
          </div>

          <div className="profile">
            <div className="avatar">{studentInitial}</div>
            <div>
              <strong>{studentName}</strong>
              <span>{studentProfile?.education || "Personal workspace"}</span>
            </div>
            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">WORKSPACE / </span>
            <span className="breadcrumb-current">OVERVIEW</span>
          </div>

          <div className="topbar-right">
            <span className="date">YOUR JOURNEY STARTS HERE</span>
            <button className="notification">♧</button>
            <div className="top-avatar">{studentInitial}</div>
          </div>
        </header>

        <div className="content">

          <section className="welcome">
            <div>
              <span className="eyebrow">
                WELCOME BACK, {studentName.toUpperCase()}
              </span>

              <h1>
                Your future isn't<br />a <em>guessing game.</em>
              </h1>

              <p>
                Every great career begins with understanding yourself.
                Let's make your next move count.
              </p>

              {studentProfile && (
                <p>
                  {studentProfile.education || ""}
                  {studentProfile.stream
                    ? ` · ${studentProfile.stream}`
                    : ""}
                  {studentProfile.location
                    ? ` · ${studentProfile.location}`
                    : ""}
                </p>
              )}

              <button className="primary-btn">
                Explore my career path <span>↗</span>
              </button>
            </div>

            <div className="welcome-art">
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="sun"></div>
              <div className="art-center">A.</div>
              <span className="art-label label-one">DISCOVER</span>
              <span className="art-label label-two">GROW</span>
              <span className="art-label label-three">ACHIEVE</span>
            </div>
          </section>

          <section className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div className="stat-top">
                  <span>{stat.label}</span>
                  <span className="stat-icon">{stat.icon}</span>
                </div>
                <strong>{stat.value}</strong>
                <small>Personalised insights</small>
              </div>
            ))}
          </section>

          <section className="section-heading">
            <div>
              <span className="eyebrow">BUILT AROUND YOU</span>
              <h2>Your career possibilities</h2>
              <p>Explore paths that align with your interests and strengths.</p>
            </div>
            <button className="text-btn">View all careers ↗</button>
          </section>

          <section className="career-grid">
            {careers.map((career, index) => (
              <article className="career-card" key={career.name}>
                <div className={`career-symbol ${career.color}`}>
                  {index === 0 ? "⌘" : index === 1 ? "◈" : "✳"}
                </div>
                <span className="match">{career.match} MATCH</span>
                <h3>{career.name}</h3>
                <p>{career.category}</p>
                <div className="career-footer">
                  <span>Explore career</span>
                  <span>↗</span>
                </div>
              </article>
            ))}
          </section>

          <section className="bottom-grid">
            <div className="roadmap-card">
              <div className="card-heading">
                <div>
                  <span className="eyebrow">YOUR NEXT CHAPTER</span>
                  <h2>Build your roadmap</h2>
                </div>
                <span className="roadmap-icon">⌁</span>
              </div>
              <p>
                A clear direction makes every step meaningful.
                Start building a plan towards your dream career.
              </p>
              <button className="outline-btn">Create my roadmap ↗</button>
            </div>

            <div className="insight-card">
              <span className="eyebrow">A THOUGHT TO TAKE WITH YOU</span>
              <div className="quote-mark">“</div>
              <h3>You don't have to<br />have it all figured out.</h3>
              <p>You just need to know what your next step is.</p>
              <span className="quote-author">THE ACADO PHILOSOPHY</span>
            </div>
          </section>

          <footer className="footer">
            <span>ACADO © 2026</span>
            <span>DISCOVER YOUR DIRECTION. DESIGN YOUR FUTURE.</span>
          </footer>

        </div>
      </section>
    </main>
  );
}