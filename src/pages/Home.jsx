import React, { useState, useEffect } from 'react';

export default function Home() {
    const fullHeading = "Welcome to RecipeShare";
    const fullParagraph = "Discover, share, and enjoy delicious recipes from around the world. Join our community and start your culinary journey today!";

    const [displayedHeading, setDisplayedHeading] = useState('');
    const [showParagraph, setShowParagraph] = useState(false);
    const [isHeadingTyping, setIsHeadingTyping] = useState(true);

    useEffect(() => {
        // Hide scrollbars when component mounts
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        
        // Restore scrollbars when component unmounts
        return () => {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        };
    }, []);

    // Typewriter Effect Logic for heading only
    useEffect(() => {
        const headingSpeed = 70; // Speed for heading in ms

        // Typing effect for the heading
        if (isHeadingTyping && displayedHeading.length < fullHeading.length) {
            const headingTimer = setTimeout(() => {
                setDisplayedHeading(fullHeading.substring(0, displayedHeading.length + 1));
            }, headingSpeed);
            return () => clearTimeout(headingTimer);
        } else if (isHeadingTyping && displayedHeading.length === fullHeading.length) {
            setIsHeadingTyping(false);
            // Show the paragraph after a short delay
            setTimeout(() => setShowParagraph(true), 500);
        }
    }, [displayedHeading, isHeadingTyping, fullHeading]);

    return (
        <>
            <style>{`
                html, body {
                    margin: 0;
                    padding: 0;
                    overflow: hidden;
                    height: 100%;
                    width: 100%;
                }
                
                #root {
                    height: 100%;
                    width: 100%;
                    overflow: hidden;
                }
                
                .home-container {
                    position: relative;
                    height: 100vh;
                    width: 100vw;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background-image: url('https://www.tastingtable.com/img/gallery/20-delicious-indian-dishes-you-have-to-try-at-least-once/intro-1733153567.webp');
                    background-size: cover;
                    background-position: center;
                    background-attachment: fixed;
                    color: white;
                    padding: 2rem;
                    box-sizing: border-box;
                    overflow: hidden;
                }

                .home-container::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.6);
                    z-index: 1;
                }

                .content-wrapper {
                    position: relative;
                    z-index: 2;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    max-width: 90%;
                    transform: translateY(-50px);
                }

                .home-container h1 {
                    font-size: 3rem;
                    margin-bottom: 1.5rem;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
                    min-height: 4rem; /* Prevents layout shift */
                }

                .home-container p {
                    font-size: 1.5rem;
                    line-height: 1.6;
                    max-width: 900px;
                    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
                    min-height: 2.5em; /* Prevents layout shift */
                    opacity: 0;
                    transition: opacity 1s ease-in-out;
                }
                
                /* Show paragraph with fade-in effect */
                .home-container p.visible {
                    opacity: 1;
                }
                
                /* Typewriter Cursor Styles */
                .typewriter {
                    border-right: 3px solid white;
                    animation: blink 1s step-end infinite;
                }

                @keyframes blink {
                    from, to { border-color: transparent; }
                    50% { border-color: white; }
                }

                @media (max-width: 768px) {
                    .home-container h1 {
                        font-size: 2rem;
                        min-height: 2.5rem;
                    }
                    
                    .home-container p {
                        font-size: 1.2rem;
                    }
                    
                    .home-container {
                        background-attachment: scroll;
                    }

                    .content-wrapper {
                        transform: translateY(-30px);
                    }
                }
            `}</style>
            
            <div className="home-container">
                <div className="content-wrapper">
                    <h1 className={isHeadingTyping ? 'typewriter' : ''}>
                        {displayedHeading}
                    </h1>
                    <p className={showParagraph ? 'visible' : ''}>
                        {fullParagraph}
                    </p>
                </div>
            </div>
        </>
    );
}