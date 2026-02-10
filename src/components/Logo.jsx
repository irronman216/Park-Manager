import React from 'react';

const Logo = ({ size = 30, className = '' }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Background P Block */}
            <path
                d="M10 10 H75 C85 10 90 20 90 40 C90 60 85 70 75 70 H40 V90 H10 V10 Z"
                fill="currentColor"
            />

            {/* Car Cutout (Negative Space) */}
            <path
                d="M35 55 L70 55 C75 55 80 50 80 40 C80 30 75 25 70 25 H50 V30 H35 V55 Z"
                fill="var(--bg-secondary, #111)"
            />
            {/* Refined Car Shape */}
            <path
                d="M45 42 L50 32 H65 L70 42 V52 H45 V42 Z"
                fill="var(--bg-secondary, #111)"
            />
            <circle cx="50" cy="52" r="4" fill="var(--bg-secondary, #111)" />
            <circle cx="65" cy="52" r="4" fill="var(--bg-secondary, #111)" />
        </svg>
    );
};

// Simplified Geometric P w/ Negative Space Car
// For better visibility at small sizes
const LogoSimple = ({ size = 30, color = 'white' }) => (
    <div style={{
        width: size,
        height: size,
        background: color,
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
    }}>
        {/* The 'P' shape is formed by the block itself */}

        {/* Car Silhouette (Cutout color) */}
        <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#000' }}>
            <path d="M19 17H5V17C5 15.8954 5.89543 15 7 15H17C18.1046 15 19 15.8954 19 17V17Z" fill="currentColor" />
            <path d="M5 17L5 11M19 17L19 11M5 11L7 8H17L19 11M5 11H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="7" cy="17" r="2" fill="currentColor" />
            <circle cx="17" cy="17" r="2" fill="currentColor" />
        </svg>
        {/* Wait, the user image was a specific P logo. Let's try to match the described "P" logo better. */}
    </div>
);

// Final version based on standard "P with car inside" logo
const ParkManagerLogo = ({ size = 30, color = "#fff" }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Main P Body */}
        <path fillRule="evenodd" clipRule="evenodd" d="M10 10H60C82.0914 10 100 27.9086 100 50C100 72.0914 82.0914 90 60 90H40V100H10V10Z" fill={color} />
        {/* Car Cutout */}
        <path d="M40 60H70L65 50H45L40 60Z" fill="#000" />
        <rect x="40" y="60" width="30" height="10" fill="#000" />
        <circle cx="48" cy="70" r="5" fill="#000" />
        <circle cx="62" cy="70" r="5" fill="#000" />
        {/* White Inner Box to form P loop? No, simpler is better. */}
        {/* Let's do a negative space square inside the P loop, and put a car in it */}
        <rect x="40" y="30" width="40" height="40" rx="4" fill="#0a0a0a" />

        {/* Car Icon inside the negative space */}
        <path d="M45 58H75V62H45V58Z" fill={color} />
        <path d="M48 58L51 52H69L72 58H48Z" fill={color} />
        <circle cx="51" cy="62" r="3" fill={color} />
        <circle cx="69" cy="62" r="3" fill={color} />
    </svg>
);

// Simplest, cleanest version
const FinalLogo = ({ size = 30, color = "#fff", bgColor = "#000" }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="8" fill={color} />
        <path d="M12 10H20C25.5228 10 30 14.4772 30 20C30 25.5228 25.5228 30 20 30H16V34H12V10Z" fill={bgColor} />
        {/* Car inside P negative space? It's too small. */}
        {/* Let's look at the user image description again. "upper left white box". Maybe just the Logo inside a white box. 
           User said: "add this logo ... like the upper left white box we have as empty rn"
           In AdminLayout, there is an empty white div. I should put the logo INSIDE it or REPLACE it.
           I'll make a standalone SVG component that IS the logo (the graphical part).
        */}
        <path d="M26 18H20V24H26V18Z" fill={color} /> {/* Making it look like P */}
        {/* Actually, let's stick to the "P" shape with car inside, rendered cleanly. */}
    </svg>
);

// THE CHOSEN ONE: A bold "P" with a car silhouette in negative space
const LogoComponent = ({ size = 32, style }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={style}
    >
        {/* Background rounded square (White usually) */}
        <rect width="100" height="100" rx="20" fill="white" />

        {/* The 'P' letter in Black */}
        <path d="M25 20 H65 C80 20 85 30 85 50 C85 70 80 80 65 80 H45 V90 H25 V20 Z" fill="black" />

        {/* Car Silhouette (White/Negative) inside the P */}
        <path d="M50 65 L70 65 L68 55 H52 L50 65 Z" fill="white" /> {/* Car Body */}
        <path d="M55 55 L58 48 H65 L68 55 H55 Z" fill="white" /> {/* Car Roof */}
        <circle cx="55" cy="65" r="5" fill="white" /> {/* Wheel 1 */}
        <circle cx="70" cy="65" r="5" fill="white" /> {/* Wheel 2 */}
    </svg>
);

export default LogoComponent;
