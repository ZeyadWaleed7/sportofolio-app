import React from 'react';
import './NetworkCard.css';
import coverImg from "../../assets/images/cover.webp";
import qrCodeImg from "../../assets/images/qr-code.png";

const NetworkCard = ({ photo, name, position, club, clubLogo, qrCode }) => {
  return (
    <div className="player-card">
      <div className="cover-photo">
        <img src={coverImg} alt="Cover" className="cover-img" />
      </div>
      <div className="player-photo-container">
        <img src={photo} alt={`${name}'s Photo`} className="player-photo" />
      </div>
      <div className="player-content">
        <div className="player-header">
          <div className="player-info">
            <h2 className="player-name">{name}</h2>
            <p className="player-position">{position}</p>
            <div className="club-info">
              <p className="player-club">{club}</p>
              <img src={clubLogo} alt={`${club} Logo`} className="club-logo" />
            </div>
          </div>
          <img src={qrCodeImg} alt="QR Code" className="qr-code" />
        </div>
        <div className="action-buttons">
          <button className="follow-button">Follow</button>
          <button className="network-button">Add to Network</button>
        </div>
      </div>
    </div>
  );
};

export default NetworkCard;

