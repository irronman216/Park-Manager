import React, { useState, useRef } from 'react';
import { ChevronRight } from 'lucide-react';

const SlideToAccept = ({ onAccept, label = "Slide to Accept Retrieval", color = "#00E676" }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [slidePosition, setSlidePosition] = useState(0);
    const [isAccepted, setIsAccepted] = useState(false);

    const sliderRef = useRef(null);
    const containerRef = useRef(null);

    const handleStart = (e) => {
        if (isAccepted) return;
        setIsDragging(true);
    };

    const handleMove = (e) => {
        if (!isDragging || isAccepted) return;

        let clientX = e.clientX;
        if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
        } else if (e.type === 'touchmove') {
            return; // sometimes touchmove doesn't have touches array mapped cleanly, skip
        }

        const containerRect = containerRef.current.getBoundingClientRect();
        const maxSlide = containerRect.width - 60; // 60 is approx slider thumb width

        // Calculate new position relative to container
        let newX = clientX - containerRect.left - 30; // offset for center of thumb

        if (newX < 0) newX = 0;
        if (newX > maxSlide) newX = maxSlide;

        setSlidePosition(newX);

        // If reached the end
        if (newX >= maxSlide - 5) {
            setIsAccepted(true);
            setIsDragging(false);
            setSlidePosition(maxSlide);

            // Haptic Feedback if supported
            if (navigator.vibrate) {
                navigator.vibrate([100, 50, 100]);
            }

            // Trigger action instantly
            onAccept();
        }
    };

    const handleEnd = () => {
        if (!isAccepted) {
            setIsDragging(false);
            setSlidePosition(0); // Snap back
        }
    };

    return (
        <div
            ref={containerRef}
            style={{
                width: '100%',
                height: '56px',
                background: isAccepted ? `rgba(${color === '#00E676' ? '0,230,118' : '255,255,255'}, 0.2)` : 'rgba(0,0,0,0.4)',
                borderRadius: '50px',
                border: '1px solid rgba(255,255,255,0.1)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                userSelect: 'none',
                touchAction: 'none' // Prevent scroll while sliding on mobile
            }}
            onMouseMove={handleMove}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchMove={handleMove}
            onTouchEnd={handleEnd}
        >
            {/* Background progress fill */}
            <div style={{
                position: 'absolute',
                left: 0, top: 0, bottom: 0,
                width: `${slidePosition + 30}px`, // +30 so it looks filled behind the thumb
                background: `linear-gradient(90deg, ${color}33 0%, ${color}88 100%)`,
                transition: isDragging ? 'none' : 'width 0.3s ease',
            }}></div>

            {/* Background Text */}
            <span style={{
                color: isAccepted ? '#fff' : '#888',
                fontWeight: 'bold',
                fontSize: '0.9rem',
                letterSpacing: '1px',
                zIndex: 1,
                opacity: slidePosition > 10 ? Math.max(0, 1 - (slidePosition / 100)) : 1, // Fade text as slider moves
                transition: 'opacity 0.2s'
            }}>
                {isAccepted ? 'Accepted' : label}
            </span>

            {/* Slider Thumb */}
            <div
                ref={sliderRef}
                onMouseDown={handleStart}
                onTouchStart={handleStart}
                style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: isAccepted ? color : '#fff',
                    position: 'absolute',
                    left: '5px',
                    transform: `translateX(${slidePosition}px)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: isAccepted ? 'default' : 'grab',
                    transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), background 0.3s',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                    zIndex: 2
                }}
            >
                {isAccepted ? <Check color="#000" size={24} /> : <ChevronRight color="#000" size={24} />}
            </div>
        </div>
    );
};

// Simple stand-in icon for the accepted state above
const Check = ({ color, size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

export default SlideToAccept;
