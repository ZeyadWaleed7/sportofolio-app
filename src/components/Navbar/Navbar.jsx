import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
import SearchBar from '../SearchBar/SearchBar';
import { getName } from "../../data/userData";
import { FaBell,FaPaperPlane } from 'react-icons/fa';
import elkadyImg from "../../assets/images/elkady.png";
import kareemadelImg from "../../assets/images/kareemadel.png";
import karimashrafImg from "../../assets/images/karimashraf.png";
import logoImg from "../../assets/images/logo.png";
import profilePicImg from "../../assets/images/profile-pic.png";

const Navbar = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const name = getName();

  
  const userDomain = localStorage.getItem("userDomain");
  const profileRoute = userDomain === "coach.com" ? "/CoachProfile" : "/PlayerProfile";
  
  return (
    <div className="navbarr">
      <div className="logo-search-container">
        <div className="logo">
          <img src={logoImg} alt="Sportofolio Logo" className="logo-img" />
        </div>
        <SearchBar />
      </div>
      <div className="nav-right">
      <div className="notification-container" onClick={() => setShowNotifications(!showNotifications)}>
        <div className="notification">
          <FaBell className="bell-icon" />
          <span className="notification-dot"></span>
        </div>
      </div>

      {showNotifications && (
        <div className="notifications-dropdown">
          <h3>Notifications</h3>
          <div className="notifications-list">
            <div className="notification-item">
              <img src={karimashrafImg} alt="User" />
              <div className="notification-content">
                <p><strong>karim Ashraf</strong> <br /> liked your post</p>
                <span>2h ago</span>
              </div>
            </div>
            <div className="notification-item">
              <img src={kareemadelImg} alt="User" />
              <div className="notification-content">
                <p><strong>kareem Adel</strong> <br />Posted new video </p>
                <span>2h ago</span>
              </div>
            </div>
            <div className="notification-item">
              <img src={elkadyImg} alt="User" />
              <div className="notification-content">
                <p><strong>Abdelrahman el Kadi</strong> <br /> sent "please send me you portofolio as so.."</p>
                <span>2h ago</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="notification-container">
        <div className="notification">
          <FaPaperPlane className="bell-icon" />
        </div>
      </div>
        <div className="profile" onClick={() => navigate(profileRoute)}>
          <img src={profilePicImg} alt="Profile" />
          <div className="profile-text">
            <p className="greeting">Hello,</p>
            <p className="name">{name}</p>
          </div>
        </div>
    </div>
    </div>
  );
};

export default Navbar;
