import React from 'react';
import './ProfileCard.css';
import { getName } from "../../data/userData";
import coverImg from "../../assets/images/cover.webp";
import profilePicImg from "../../assets/images/profile-pic.png";
import qrCodeImg from "../../assets/images/qr-code.png";
import realMadridCFSvgImg from "../../assets/images/Real_Madrid_CF.svg.webp";

const ProfileCard = () => {
   const name = getName();

    return (
      <div className="sp-player-card">
        <div className="cover-photo">
          <img src={coverImg} alt="Cover" className="cover-img" />
        </div>
        <div className="player-photo-container">
          <img src={profilePicImg} alt="Player" className="player-photo" />
        </div>
        <div className="player-content">
          <div className="player-header">
            <div className="player-info">
              <h2 className="sp-player-name">{name}</h2>
              <p className="player-position">Midfielder</p>
              <div className="club-info">
                <p className="player-club">Real Madrid</p>
                <img src={realMadridCFSvgImg} alt="Club Logo" className="club-logo" />
              </div>
            </div>
            <img src={qrCodeImg} alt="QR Code" className="qr-codde" />
          </div>
        </div>
      </div>
    );
};

export default ProfileCard;
