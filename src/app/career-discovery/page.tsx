"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const careers = [
  {
    title: "Software Engineer",
    category: "Technology",
    description: "Design and develop software applications that solve real-world problems.",
    skills: ["Programming", "Problem Solving", "DSA"],
    education: "B.Tech / B.E. / BCA",
    salary: "₹4–18 LPA",
    demand: "Very High",
    icon: "⌘",
    match: 96,
  },
  {
    title: "Data Scientist",
    category: "Technology",
    description: "Transform complex data into insights that drive smarter decisions.",
    skills: ["Python", "Statistics", "Machine Learning"],
    education: "B.Tech / B.Sc / MCA",
    salary: "₹5–20 LPA",
    demand: "Very High",
    icon: "◈",
    match: 91,
  },
  {
    title: "AI / ML Engineer",
    category: "Technology",
    description: "Build intelligent systems that learn, predict and automate tasks.",
    skills: ["Python", "Deep Learning", "Mathematics"],
    education: "B.Tech / M.Tech",
    salary: "₹6–25 LPA",
    demand: "Very High",
    icon: "✳",
    match: 94,
  },
  {
    title: "UI/UX Designer",
    category: "Design",
    description: "Create intuitive digital experiences centred around human needs.",
    skills: ["Figma", "Design Thinking", "Research"],
    education: "Any relevant degree",
    salary: "₹3–15 LPA",
    demand: "High",
    icon: "✧",
    match: 86,
  },
  {
    title: "Cybersecurity Analyst",
    category: "Technology",
    description: "Protect digital systems, networks and information from cyber threats.",
    skills: ["Networking", "Security", "Linux"],
    education: "B.Tech / BCA / MCA",
    salary: "₹4–16 LPA",
    demand: "Very High",
    icon: "⬡",
    match: 89,
  },
  {
    title: "Financial Analyst",
    category: "Business",
    description: "Analyse financial information to support strategic business decisions.",
    skills: ["Excel", "Financial Modelling", "Analytics"],
    education: "B.Com / BBA / MBA",
    salary: "₹3–14 LPA",
    demand: "High",
    icon: "↗",
    match: 82,
  },
  {
    title: "Product Manager",
    category: "Business",
    description: "Connect business strategy, technology and user needs to build products.",
    skills: ["Leadership", "Strategy", "Communication"],
    education: "Any relevant degree",
    salary: "₹6–24 LPA",
    demand: "High",
    icon: "◉",
    match: 88,
  },
  {
    title: "Research Scientist",
    category: "Research",
    description: "Explore unanswered questions and develop new scientific knowledge.",
    skills: ["Research", "Mathematics", "Critical Thinking"],
    education: "Relevant degree / Higher studies",
    salary: "Varies by role",
    demand: "Growing",
    icon: "⌬",
    match: 87,
  },
];

const categories = [
  "All Careers",
  "Technology",
  "Design",
  "Business",
  "Research",
];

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

export default function CareerDiscovery() {
  const [activeCategory, setActiveCategory] = useState("All Careers");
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
  const [search, setSearch] = useState("");
  const [savedCareers, setSavedCareers] = useState<string[]>([]);

  const filteredCareers = useMemo(() => {
    return careers.filter((career) => {
      const matchesCategory =
        activeCategory === "All Careers" ||
        career.category === activeCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        career.title.toLowerCase().includes(searchText) ||
        career.description.toLowerCase().includes(searchText) ||
        career.skills.some((skill) =>
          skill.toLowerCase().includes(searchText)
        );

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  function toggleSave(title: string) {
    setSavedCareers((previous) =>
      previous.includes(title)
        ? previous.filter((career) => career !== title)
        : [...previous, title]
    );
  }

  function calculateCareerMatch(career: (typeof careers)[number]) {
  if (!studentProfile) return null;

  const profileText = [
    studentProfile.education,
    studentProfile.stream,
    studentProfile.careerGoal,
    ...(studentProfile.interests || []),
    ...(studentProfile.strengths || []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const careerText = [
    career.title,
    career.category,
    career.description,
    ...career.skills,
  ]
    .join(" ")
    .toLowerCase();

  const words = [
    ...new Set(profileText.match(/[a-z]+/g) || []),
  ].filter((word) => word.length > 2);

  const matches = words.filter((word) =>
    careerText.includes(word)
  );

  return Math.min(95, 40 + matches.length * 12);
}

  return (
    <main className="discovery-page">
      <header className="discovery-topbar">
        <Link href="/" className="discovery-brand">
          acado<span>.</span>
        </Link>

        <Link href="/" className="discovery-back">
          ← Back to Dashboard
        </Link>
      </header>

      <section className="discovery-hero">
        <div className="discovery-hero-content">
          <span className="discovery-eyebrow">
            YOUR FUTURE STARTS HERE
          </span>

          <h1>
            Discover a career
            <br />
            <span>that feels like you.</span>
          </h1>

          <p>
            Explore possibilities, understand your potential and discover
            career paths that could shape your future.
          </p>

          <div className="discovery-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search careers, skills or interests..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <span className="search-shortcut">SEARCH</span>
          </div>
        </div>

        <div className="discovery-hero-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div className="discovery-center">
            <span>✳</span>
            <small>YOUR<br />POTENTIAL</small>
          </div>

          <div className="orbit-label label-one">Technology</div>
          <div className="orbit-label label-two">Creativity</div>
          <div className="orbit-label label-three">Research</div>
          <div className="orbit-label label-four">Business</div>
        </div>
      </section>

      <section className="discovery-section">
        <div className="discovery-section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE POSSIBILITIES</span>
            <h2>Careers worth discovering.</h2>
            <p>Explore different paths and see where your interests could lead.</p>
          </div>

          <span className="career-count">
            {filteredCareers.length} CAREERS
          </span>
        </div>

        <div className="career-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "career-filter active"
                  : "career-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="career-grid">
          {filteredCareers.map((career) => (
            <article className="career-card" key={career.title}>
              <div className="career-card-top">
                <div className="career-icon">{career.icon}</div>

                <button
                  className={
                    savedCareers.includes(career.title)
                      ? "save-career saved"
                      : "save-career"
                  }
                  onClick={() => toggleSave(career.title)}
                  aria-label={`Save ${career.title}`}
                >
                  {savedCareers.includes(career.title) ? "♥" : "♡"}
                </button>
              </div>

              <span className="career-category">{career.category}</span>

              <h3>{career.title}</h3>

              <p className="career-description">
                {career.description}
              </p>

              <div className="career-match">
                <span>PROFILE ALIGNMENT</span>
                <strong>
  {calculateCareerMatch(career) !== null
    ? `${calculateCareerMatch(career)}%`
    : "—"}
</strong>
              </div>

              <div className="career-match-bar">
                <div
  style={{
    width: `${calculateCareerMatch(career) ?? 0}%`,
  }}
/>
              </div>

              <div className="career-details">
                <div>
                  <span>QUALIFICATION</span>
                  <strong>{career.education}</strong>
                </div>

                <div>
                  <span>ESTIMATED SALARY</span>
                  <strong>{career.salary}</strong>
                </div>
              </div>

              <div className="career-skills">
                {career.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <button
                className="career-explore-button"
                onClick={() =>
                  alert(
                    `${career.title} career details will be available in the next development milestone.`
                  )
                }
              >
                Explore Career <span>↗</span>
              </button>
            </article>
          ))}
        </div>

        {filteredCareers.length === 0 && (
          <div className="career-empty">
            <span>⌕</span>
            <h3>No careers found.</h3>
            <p>Try another search term or explore a different category.</p>
          </div>
        )}
      </section>

      <section className="discovery-bottom">
        <div>
          <span>NOT SURE WHERE TO BEGIN?</span>
          <h2>Your interests might hold the answer.</h2>
          <p>
            Your career journey should begin with understanding yourself,
            not randomly choosing a profession.
          </p>
        </div>

        <Link href="/onboarding" className="discovery-bottom-button">
          Review My Profile ↗
        </Link>
      </section>

      <footer className="discovery-footer">
        <span>acado.</span>
        <p>Don't just discover what you can become. Discover how to get there.</p>
      </footer>
    </main>
  );
}

