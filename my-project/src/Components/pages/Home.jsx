import React from 'react'
import "../home.css";
const Home = () => { 
  return (
    <div>
      <section className="home">
      <div className="home-left">
        <h1>HIMANSHU CHOUDHARY</h1><br></br>
  <img
  src=""
  alt="Himanshu"
  className="profile-img"
/>
        <h3>Frontend Developer MERN Stack Student</h3><br></br>
        <p>
          I am a Computer Science student passionate about web development. I
          enjoy building responsive and user-friendly websites using HTML, CSS,
          JavaScript, React.js, Node.js, Express.js, and MongoDB. I am
          continuously learning new technologies and improving my
          problem-solving skills by working on real-world projects.
        </p><br></br>
        <div>
          <button className="btn primary">view project</button>
          <button className="btn">Contact Me</button>
          <button className="btn ">resume</button>
          
        </div>
      </div>
    </section>
    </div>
  )
}

export default Home;

