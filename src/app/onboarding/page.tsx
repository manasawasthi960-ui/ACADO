"use client";

import { useState } from "react";
import Link from "next/link";

type Profile = {
  name: string;
  age: string;
  location: string;
  education: string;
  institution: string;
  stream: string;
  marks: string;
  interests: string[];
  strengths: string[];
  careerGoal: string;
};

const initialProfile: Profile = {
  name: "",
  age: "",
  location: "",
  education: "",
  institution: "",
  stream: "",
  marks: "",
  interests: [],
  strengths: [],
  careerGoal: "",
};

const interestOptions = [
  "Technology",
  "Science",
  "Mathematics",
  "Business",
  "Arts & Design",
  "Healthcare",
  "Research",
  "Law",
  "Psychology",
  "Finance",
  "Sports",
  "Social Impact",
];

const strengthOptions = [
  "Problem Solving",
  "Communication",
  "Creativity",
  "Leadership",
  "Analytical Thinking",
  "Critical Thinking",
  "Teamwork",
  "Adaptability",
];

const educationOptions = [
  "Class 10",
  "Class 11",
  "Class 12",
  "Undergraduate",
  "Postgraduate",
  "Other",
];

const careerOptions = [
  "Technology & Engineering",
  "Research & Academia",
  "Business & Management",
  "Healthcare & Medicine",
  "Creative Industries",
  "Government & Civil Services",
  "Law & Policy",
  "Still Exploring",
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [errors, setErrors] = useState("");
  const [completed, setCompleted] = useState(false);

  const updateProfile = (key: keyof Profile, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
    setErrors("");
  };

  const toggleOption = (
    key: "interests" | "strengths",
    value: string
  ) => {
    setProfile((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((item) => item !== value)
        : [...prev[key], value],
    }));
    setErrors("");
  };

  const validateStep = () => {
    if (step === 1) {
      if (!profile.name.trim() || !profile.age || !profile.location.trim()) {
        setErrors("Please complete all personal information.");
        return false;
      }

      if (
        Number(profile.age) < 13 ||
        Number(profile.age) > 100
      ) {
        setErrors("Please enter a valid age between 13 and 100.");
        return false;
      }
    }

    if (step === 2) {
      if (!profile.education || !profile.institution.trim() || !profile.stream.trim()) {
        setErrors("Please complete your education details.");
        return false;
      }
    }

    if (step === 3) {
      if (!profile.marks.trim()) {
        setErrors("Please enter your academic performance.");
        return false;
      }

      const marks = Number(profile.marks);

      if (Number.isNaN(marks) || marks < 0 || marks > 100) {
        setErrors("Please enter a valid percentage between 0 and 100.");
        return false;
      }
    }

    if (step === 4) {
      if (profile.interests.length === 0 || profile.strengths.length === 0) {
        setErrors("Select at least one interest and one strength.");
        return false;
      }
    }

    if (step === 5 && !profile.careerGoal) {
      setErrors("Please select a career preference.");
      return false;
    }

    setErrors("");
    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;

    if (step < 5) {
      setStep(step + 1);
    } else {
      localStorage.setItem("acado_student_profile", JSON.stringify(profile));
      setCompleted(true);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors("");
    }
  };

  if (completed) {
    return (
      <main className="onboarding-page">
        <div className="completion-card">
          <div className="completion-icon">✓</div>
          <span className="onboarding-eyebrow">PROFILE CREATED</span>
          <h1>Your journey starts <em>here.</em></h1>
          <p>
            Welcome to ACADO, {profile.name}.
            Your student profile has been saved successfully.
          </p>

          <div className="summary-box">
            <div><span>Name</span><strong>{profile.name}</strong></div>
            <div><span>Education</span><strong>{profile.education}</strong></div>
            <div><span>Academic score</span><strong>{profile.marks}%</strong></div>
            <div><span>Career interest</span><strong>{profile.careerGoal}</strong></div>
          </div>

          <Link href="/" className="onboarding-primary">
            Go to my dashboard ↗
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="onboarding-page">
      <header className="onboarding-header">
        <Link href="/" className="onboarding-brand">
          <span className="onboarding-brand-mark">A.</span>
          <span>acado</span>
        </Link>

        <span className="onboarding-header-text">
          YOUR FUTURE, MAPPED.
        </span>
      </header>

      <section className="onboarding-container">
        <div className="onboarding-intro">
          <span className="onboarding-eyebrow">
            LET'S GET TO KNOW YOU
          </span>

          <h1>
            Every journey begins<br />
            with <em>you.</em>
          </h1>

          <p>
            Tell us a little about yourself. We'll use this information
            to help you discover opportunities that match your potential.
          </p>
        </div>

        <div className="onboarding-card">
          <div className="step-top">
            <div>
              <span className="step-label">
                STEP {String(step).padStart(2, "0")} OF 05
              </span>
              <h2>
                {[
                  "Personal information",
                  "Your education",
                  "Academic performance",
                  "Interests & strengths",
                  "Career aspirations",
                ][step - 1]}
              </h2>
            </div>

            <span className="step-count">
              {Math.round((step / 5) * 100)}%
            </span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>

          <div className="step-content">

            {step === 1 && (
              <div className="form-section">
                <p className="form-description">
                  First, let's start with the basics.
                </p>

                <label>Full name</label>
                <input
                  placeholder="Enter your full name"
                  value={profile.name}
                  onChange={(e) => updateProfile("name", e.target.value)}
                />

                <label>Age</label>
                <input
                  type="number"
                  placeholder="Your age"
                  value={profile.age}
                  onChange={(e) => updateProfile("age", e.target.value)}
                />

                <label>City / Location</label>
                <input
                  placeholder="Where are you based?"
                  value={profile.location}
                  onChange={(e) => updateProfile("location", e.target.value)}
                />
              </div>
            )}

            {step === 2 && (
              <div className="form-section">
                <p className="form-description">
                  Tell us where you currently stand academically.
                </p>

                <label>Current education level</label>
                <div className="option-grid">
                  {educationOptions.map((option) => (
                    <button
                      key={option}
                      className={`option-card ${profile.education === option ? "selected" : ""}`}
                      onClick={() => updateProfile("education", option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <label>School / College / University</label>
                <input
                  placeholder="Enter your institution name"
                  value={profile.institution}
                  onChange={(e) => updateProfile("institution", e.target.value)}
                />

                <label>Stream / Course / Specialisation</label>
                <input
                  placeholder="e.g. Science, Commerce, Computer Science"
                  value={profile.stream}
                  onChange={(e) => updateProfile("stream", e.target.value)}
                />
              </div>
            )}

            {step === 3 && (
              <div className="form-section">
                <p className="form-description">
                  Your academic journey helps us understand your current position.
                </p>

                <label>Overall academic percentage</label>
                <input
                  type="number"
                  placeholder="e.g. 85"
                  value={profile.marks}
                  onChange={(e) => updateProfile("marks", e.target.value)}
                />

                <div className="academic-note">
                  <span>✦</span>
                  <p>
                    Don't worry about your current score.
                    ACADO focuses on your potential and future growth,
                    not just your marks.
                  </p>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="form-section">
                <p className="form-description">
                  Choose the areas that genuinely interest you.
                  You can select multiple options.
                </p>

                <label>Your interests</label>
                <div className="option-grid">
                  {interestOptions.map((option) => (
                    <button
                      key={option}
                      className={`option-card ${profile.interests.includes(option) ? "selected" : ""}`}
                      onClick={() => toggleOption("interests", option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <label>Your strengths</label>
                <div className="option-grid">
                  {strengthOptions.map((option) => (
                    <button
                      key={option}
                      className={`option-card ${profile.strengths.includes(option) ? "selected" : ""}`}
                      onClick={() => toggleOption("strengths", option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="form-section">
                <p className="form-description">
                  What kind of future would you like to explore?
                  It's okay if you're still figuring things out.
                </p>

                <label>Preferred career direction</label>
                <div className="option-grid career-options">
                  {careerOptions.map((option) => (
                    <button
                      key={option}
                      className={`option-card ${profile.careerGoal === option ? "selected" : ""}`}
                      onClick={() => updateProfile("careerGoal", option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <div className="academic-note">
                  <span>✦</span>
                  <p>
                    Your preferences aren't permanent decisions.
                    You can explore and change your direction anytime.
                  </p>
                </div>
              </div>
            )}

            {errors && (
              <div className="form-error">
                {errors}
              </div>
            )}

          </div>

          <div className="onboarding-actions">
            {step > 1 ? (
              <button className="back-btn" onClick={previousStep}>
                ← Previous
              </button>
            ) : (
              <Link href="/" className="back-btn">
                ← Dashboard
              </Link>
            )}

            <button className="onboarding-primary" onClick={nextStep}>
              {step === 5 ? "Complete my profile" : "Continue →"}
            </button>
          </div>
        </div>

        <p className="onboarding-footer">
          ACADO © 2026 · DISCOVER YOUR DIRECTION. DESIGN YOUR FUTURE.
        </p>
      </section>
    </main>
  );
}