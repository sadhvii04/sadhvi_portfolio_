import React from "react";
import "./Footer.css";
import user_icon from "../../assets/user_icon.svg";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-top">
        {/* <div className="footer-top-left">
           <h1>Sadhvi</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
            accusamus tempora quas tempore vitae sunt.
          </p>
          
        </div> */}
        {/* <div className="footer-top-right">
            <div className="footer-email-input">
              <img src={user_icon} alt="" />
              <input type="email" placeholder="Enter your email" />
            </div>
            <div className="footer-subscribe">Subscribe</div>
        </div> */}
        
      </div>
      <hr />
        <div className="footer-bottom">
            <p className="footer-bottom-text">© 2025 Sadhvi Sharma. All Rights Reserved.</p>
            <div className="footer-bottom-right">
                <p>Contact</p>
            </div>
        </div>
    </div>
  );
};

export default Footer;
