"use client";

import { useState, type FormEvent } from "react";

type Course = {
  code: string;
  title: string;
  tag: string;
  duration: string;
  progress: number;
  desc: string;
};

const courses: Course[] = [
  { code: "SQL-101", title: "SQL Fundamentals", tag: "DATABASE", duration: "4 weeks", progress: 72, desc: "Learn queries, joins, grouping and database basics." },
  { code: "PY-201", title: "Python Programming", tag: "PROGRAMMING", duration: "6 weeks", progress: 38, desc: "Practise Python fundamentals, functions and file handling." },
  { code: "WD-301", title: "Web Development", tag: "DEVELOPMENT", duration: "5 weeks", progress: 15, desc: "Explore HTML, CSS, JavaScript and modern web applications." }
];

export default function Home() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setMessage("Please enter your name and email.");
      return;
    }
    setMessage("");
    setLoggedIn(true);
  }

  function logout() {
    setLoggedIn(false);
    setName("");
    setEmail("");
  }

  function handleCourseClick() {
    document.getElementById("login")?.scrollIntoView({ behavior: "smooth" });
    if (!loggedIn) setMessage("Please sign in to view this course.");
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">SP</span>Student Portal</a>
        <nav>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
          {loggedIn ? (
            <button className="nav-button" onClick={logout}>Log out</button>
          ) : (
            <a className="nav-cta" href="#login">Student Login</a>
          )}
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">YOUR LEARNING JOURNEY STARTS HERE</span>
          <h1>Learn today.<br /><span>Build your future.</span></h1>
          <p>Access your courses, track your learning progress and take the next step towards your goals.</p>
          <a className="primary-link" href="#courses">Explore courses <span>→</span></a>
          <div className="hero-stats">
            <div><strong>03</strong><small>Demo courses</small></div>
            <div><strong>100%</strong><small>Learning mindset</small></div>
            <div><strong>24/7</strong><small>Learn at your pace</small></div>
          </div>
        </div>

        <section className="login-card" id="login">
          <div className="login-icon">✦</div>
          {loggedIn ? (
            <div className="welcome-state">
              <span className="status-pill">● SIGNED IN</span>
              <h2>Welcome, {name}!</h2>
              <p>You are viewing the Student Portal demo.</p>
              <div className="student-summary">
                <span className="avatar">{name.charAt(0).toUpperCase()}</span>
                <div><strong>{name}</strong><small>{email}</small></div>
              </div>
              <a className="submit-button" href="#courses">View my courses <span>→</span></a>
              <button className="text-button" onClick={logout}>Sign out</button>
            </div>
          ) : (
            <>
              <span className="card-kicker">STUDENT ACCESS</span>
              <h2>Welcome back</h2>
              <p className="card-description">Enter your details to explore the demo portal.</p>
              <form onSubmit={login}>
                <label htmlFor="studentName">Student name</label>
                <input id="studentName" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Ananya Kumar" />
                <label htmlFor="studentEmail">Email address</label>
                <input id="studentEmail" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="student@example.com" />
                {message && <p className="form-message">{message}</p>}
                <button className="submit-button" type="submit">Login to portal <span>→</span></button>
              </form>
              <p className="demo-note">Demo only · No password or real account required</p>
            </>
          )}
        </section>
      </section>

      <section className="courses-section" id="courses">
        <div className="section-heading">
          <div>
            <span className="eyebrow">KEEP MOVING FORWARD</span>
            <h2>Explore your courses</h2>
            <p>Build practical skills with these sample learning paths.</p>
          </div>
          <span className="course-count">03 COURSES</span>
        </div>
        <div className="course-grid">
          {courses.map((course, index) => (
            <article className="course-card" key={course.code}>
              <div className={`course-art art-${index + 1}`}>
                <span>{course.tag}</span><strong>0{index + 1}</strong>
              </div>
              <div className="course-content">
                <div className="course-meta"><span>{course.code}</span><span>{course.duration}</span></div>
                <h3>{course.title}</h3>
                <p>{course.desc}</p>
                <div className="progress-label"><span>Sample progress</span><strong>{course.progress}%</strong></div>
                <div className="progress-track"><span style={{ width: `${course.progress}%` }} /></div>
                <button className="course-button" onClick={handleCourseClick}>View course <span>↗</span></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-strip" id="about">
        <div>
          <span className="eyebrow">LEARN BY DOING</span>
          <h2>Small steps. Real progress.</h2>
          <p>This sample website is a classroom project for practising Next.js, Git, GitHub and deployment.</p>
        </div>
        <div className="about-badge">BUILD<br />LEARN<br />GROW</div>
      </section>

      <footer><span>© 2026 Student Portal Demo</span><span>Built for learning · Next.js</span></footer>
    </main>
  );
}
