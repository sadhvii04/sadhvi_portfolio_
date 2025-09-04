import React from "react";
import "./About.css";
import img from "../../assets/IMG-20250726-WA0001[1].jpg";
// import theme_pattern from '../../assets/theme_pattern.svg'

const About = () => {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About Me</h1>
        {/* <img src={theme_pattern} alt="" /> */}
      </div>
      <div className="about-section">
        <div className="about-left">
          <img src={img} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              Hi, I'm Sadhvi Sharma, a Frontend Developer and aspiring UI/UX
              Designer. I'm currently pursuing MCA from SRM Institute and enjoy
              building modern, user-friendly web interfaces using HTML, CSS,
              JavaScript, ReactJS, and TailwindCSS.
            </p>
            <p>
              I’ve created projects like a Spotify clone and an e-commerce
              website, and also participated in a Hackathon. I'm always learning
              and love turning ideas into functional designs.
            </p>
          </div>
          <div className="about-skills">
            <div className="about-skill">
              <p>HTML & CSS</p>
              <hr style={{ width: "80%" }} />
            </div>
            <div className="about-skill">
              <p>React JS</p>
              <hr style={{ width: "70%" }} />
            </div>
            <div className="about-skill">
              <p>JavaScript</p>
              <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <p>UI/UX Design</p>
              <hr style={{ width: "80%" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>2</h1>
          <p>2 months of experience</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>4+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>2+</h1>
          <p>Happy Client</p>
        </div>
      </div>
    </div>
  );
};

export default About;
