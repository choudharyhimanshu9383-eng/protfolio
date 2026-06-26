import React from "react";
import "./About.css";
function About() {
  return (
    <section className="about">

      <div className="about-left">
        <h1>About Me</h1>

        <p>
          I am a Computer Science student and an aspiring Frontend Developer
          with a strong interest in building modern, responsive, and
          user-friendly web applications. I have hands-on experience with
          HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB.
          I enjoy learning new technologies and solving real-world problems
          through coding and personal projects.
        </p>
      </div>

      <div className="about-right">

        <div className="box">
          <h2>10+</h2>
          <p>Projects Completed</p>
        </div>

        <div className="box">
          <h2>5+</h2>
          <p>Technologies Learned</p>
        </div>

        <div className="box">
          <h2>100%</h2>
          <p>Learning Passion</p>
        </div>

        <div className="box">
          <h2>2029</h2>
          <p>Expected Graduation</p>
        </div>

      </div>

    </section>
  );
}

export default About;