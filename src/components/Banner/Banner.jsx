import React, { useState, useEffect } from 'react';
import './Banner.css';
import banner1Img from "../../assets/images/banner1.png";
import banner2Img from "../../assets/images/banner2.png";
import banner3Img from "../../assets/images/banner3.png";

const images = [banner1Img, banner2Img, banner3Img];

const Banner = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 3000); 

        return () => clearInterval(interval); 
    }, []);

    const handleButtonClick = (index) => {
        setCurrentImageIndex(index);
    };

    return (
        <div className="banner-container">
            <div className="banner-image">
                <img src={images[currentImageIndex]} alt="Banner" />
            </div>
            <div className="banner-buttons">
                {images.map((_, index) => (
                    <button
                        key={index}
                        className={`banner-button ${index === currentImageIndex ? 'active' : ''}`}
                        onClick={() => handleButtonClick(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Banner;
