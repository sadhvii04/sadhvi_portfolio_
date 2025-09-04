import React from "react";
import "./Hero.css";
import photo from "../../assets/photo.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <img src={photo} alt="" />
      <h4>I'm <span>Sadhvi Sharma,</span> Frontend Developer and a UI/UX Designer.
      </h4>
      <p>
        MCA student, Web Developer & UI/UX Designer skilled in HTML, CSS, JavaScript, ReactJS, and TailwindCSS.
      </p>
      <div className="hero-action">
        <div className="hero-connect"> <AnchorLink className="anchor-link" offset={50} href="#contact">Connect with me</AnchorLink></div>
        <div className="hero-resume">
          <a href="https://drive.google.com/file/d/1hE-V010v4JFh496TkEcMwu-NHICu1I-m/view?usp=sharing" className="anchor-link" target="_blank" >My Resume</a></div>
        
      </div>
    </div>
  );
};

export default Hero;
