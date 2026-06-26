import React from 'react'
import "./skills.css";

const Skills = () => {
  return (
    <section className="skills">
      <h1 className="heading">TECHNICAL SKILLS</h1>

      <div className="skills-container">
        <div className="skill-card">
          <h2>Programming</h2>
          <p>c</p>
          <p>c++</p>
          <p>python</p>
        </div>

        <div className="skill-card">
          <h2>Web Development</h2>
          <p>HTML</p>
          <p>CSS</p>
          <p>JavaScript</p>
        </div>

        <div className="skill-card">
          <h2>Database</h2>
          <p>MySQL</p>
        </div>

        <div className="skill-card">
          <h2>Tools</h2>
          <p>VS Code</p>
          <p>Git</p>
          <p>GitHub</p>
        </div>

        <div className="skill-card">
          <h2>Soft Skills</h2>
          <p>Communication</p>
          <p>Teamwork</p>
          <p>Leadership</p>
          <p>Problem Solving</p>
        </div>

        <div className="skill-card">
          <h2>Core Subjects</h2>
          <p>DSA (basic)</p>
          <p>OOP</p>
          <p>Operating Systems</p>
        </div>
      </div>
    </section>
  )
}

export default Skills
