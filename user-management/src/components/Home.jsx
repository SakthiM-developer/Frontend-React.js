import { useState, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';
import reactimg from '../assets/reactimg.jfif';
import reactimg2 from '../assets/reactimg2.jfif';
import reactimg3 from '../assets/what-is-a-slider.webp';

import './Home.css';

function Home() {

    const images = [reactimg, reactimg2, reactimg3];

    const [currentIndex, setCurrentIndex] = useState(0);

    // Automatic sliding
    useEffect(() => {

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                (prevIndex + 1) % images.length
            );
        }, 3000);

        return () => clearInterval(interval);

    }, [images.length]);

    // Previous image
    const previousImage = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        );
    };

    // Next image
    const nextImage = () => {
        setCurrentIndex((prevIndex) =>
            (prevIndex + 1) % images.length
        );
    };

    const navigate = useNavigate();
    const dashboard = () => {
        navigate('/app/dashboard');
    };

    return (
        <>
            <div>
                <button type='button' onClick={dashboard}>Go to Dashboard</button>
            </div>
            <div className="slider-container">


                <div className="slider-title">
                    <h2>Check the Advertisement</h2>
                </div>

                <button
                    className="arrow left-arrow"
                    onClick={previousImage}
                >
                    ❮
                </button>

                <div className="slider-image-container">
                    <img
                        src={images[currentIndex]}
                        alt="Advertisement banner"
                        className="slider-image"
                    />
                </div>

                <button
                    className="arrow right-arrow"
                    onClick={nextImage}
                >
                    ❯
                </button>

            </div>
        </>
    );
}

export default Home;