import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";
import Navbar from "../../components/Navbar/Navbar";
import LeftMenu from "../../components/LeftMenu/LeftMenu";
import { FaCog, FaCheckCircle } from "react-icons/fa";
import { getName, getBio } from "../../data/userData";
import coverImg from "../../assets/images/cover.webp";
import profilePicImg from "../../assets/images/profile-pic.png";

// One profile page for both account types. `role` is "player" or "coach";
// it only changes the accent colour (coach pages use green).
const Profile = ({ role = "player" }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("gallery");

  const name = getName();
  const bio = getBio();

  return (
    <div>
      <Navbar />
      <LeftMenu />
        <div className={`profile-section ${role}`}>
            <div className="profile-cover-photo">
              <img src={coverImg} alt="Cover" className="pofile-cover-img" />
            </div>
            <div className="pprofile-header">
            <img
              src={profilePicImg}
              alt="Profile Picture"
              className="pprofile-picture"
            />
            <div className="d-flex justify-content-between align-center">
              <div className="profile-info">
              <h1 className="profile-name">
                {name}
                <FaCheckCircle className="verification-icon" />
              </h1>
                <p className="profile-bio">
                  {bio}
                </p>
                <div className="profile-stats">
                  <span>1M Followers</span> | <span>30K Ratings</span>
                </div>
              </div>
              <div className="d-flex gap-3">
                <button className="edit-button">Edit Profile</button>
                <button className="edit-button icon-button" onClick={() => navigate('/settings')}>
                  <FaCog />
                </button>
              </div>
            </div>  
        </div>
          {/* Navigation Tabs */}
          <div className="profile-tabs">
            <button
              className={`tab ${activeTab === "gallery" ? "active" : ""}`}
              onClick={() => setActiveTab("gallery")}
              aria-label="Photos and videos"
            >
              <i className="ri-play-line"></i>
            </button>
            <button
              className={`tab ${activeTab === "info" ? "active" : ""}`}
              onClick={() => setActiveTab("info")}
              aria-label="Player info"
            >
              <i className="ri-information-line"></i>
            </button>
          </div>
          
          {/* Profile Content */}
          <div className="profile-content">
            {/* Photos and Videos Section */}
            <div className={`gallery-section ${activeTab === "gallery" ? "active" : ""}`} id="gallery">
              <div className="gallery-grid">
                <img
                  src="https://media.giphy.com/media/hryis7A55UXZNCUTNA/giphy.gif?cid=ecf05e47uxzfhnfjrv62jpfej7vjzo2t1zix22zxfiy9la5l&ep=v1_gifs_search&rid=giphy.gif&ct=g"
                  alt="ronaldo"
                />
                <img
                  src="https://media.giphy.com/media/jIMfuPWTrYgEw/giphy.gif?cid=ecf05e47diwoxjd9n618juxjuh09kkxnj2yfhjkhavrsbuqc&ep=v1_gifs_search&rid=giphy.gif&ct=g"
                  alt="cr7"
                />
                <img
                  src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZjdkaTQ2dWF4cHI0MTRqYndsc2JoeGI2MWp2NHdrYWp5c2V1cXZlZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/SKAQ4kWov6tdC/giphy.gif"
                  alt="ronaldo"
                />
                <img
                  src="https://media.giphy.com/media/ludb5M5f7udlDMGqVA/giphy.gif?cid=ecf05e47zqucb7ri4lcrnkofpvymhuhn4jy8g78yitji4rlc&ep=v1_gifs_search&rid=giphy.gif&ct=g"
                  alt="cr7"
                />
                <img
                  src="https://media.giphy.com/media/4jtODh4Qekmic/giphy.gif?cid=ecf05e47zqucb7ri4lcrnkofpvymhuhn4jy8g78yitji4rlc&ep=v1_gifs_search&rid=giphy.gif&ct=g"
                  alt="cr7"
                />
                <img
                  src="https://media.giphy.com/media/qlMvnlzaeSUwM/giphy.gif?cid=790b7611udtoib8u86wv0dh6hmibyh6ldhfaictyr79tcmwq&ep=v1_gifs_search&rid=giphy.gif&ct=g"
                  alt="cr7"
                />
              </div>
            </div>

            {/* Player Info Section */}
            <div className={`content-section ${activeTab === "info" ? "active" : ""}`} id="info">
              <div className="details-grid">
                <div className="detail-item">
                  <h3>Current Club</h3>
                  <img src="https://upload.wikimedia.org/wikipedia/ar/thumb/2/21/Al_Ahly_SC_logo_23.svg/1538px-Al_Ahly_SC_logo_23.svg.png" alt="Al Ahly logo" />
                  <p>Al Ahly (2022–Present)</p>
                </div>
                <div className="detail-item">
                  <i className="ri-heart-line"></i>
                  <h3>Heart Rate</h3>
                  <p>70 BPM</p>
                </div>
                <div className="detail-item">
                  <i className="ri-calendar-schedule-line"></i>
                  <h3>Age</h3>
                  <p>18 years</p>
                </div>
                <div className="detail-item">
                  <i className="ri-footprint-line"></i>
                  <h3>Used Foot</h3>
                  <p>Right, Left</p>
                </div>
                <div className="detail-item">
                  <i className="ri-ruler-line"></i>
                  <h3>Length</h3>
                  <p>190 cm</p>
                </div>
                <div className="detail-item">
                  <i className="ri-fire-line"></i>
                  <h3>Calories</h3>
                  <p>620.9 kcal</p>
                </div>
                <div className="detail-item">
                  <i className="ri-scales-2-line"></i>
                  <h3>Weight</h3>
                  <p>91 kg</p>
                </div>
                <div className="detail-item">
                  <h3>Previous Clubs</h3>
                  <img src="https://upload.wikimedia.org/wikipedia/ar/thumb/e/ec/Zamalek_Logo.svg/162px-Zamalek_Logo.svg.png" alt="Zamalek logo" />
                  <p>Zamalek (2018–2022)</p>
                </div>
              </div>
            </div>
          </div>
    </div>
    </div>
  );
};

export default Profile;
