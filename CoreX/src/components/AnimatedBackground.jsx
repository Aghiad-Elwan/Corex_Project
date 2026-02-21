import React from 'react';

const AnimatedBackground = () => {
    return (
        <div className="bg-animation pointer-events-none">
            {/* Gradient Blobs */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px] animate-blob mix-blend-screen"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-600/15 rounded-full blur-[120px] animate-blob animation-delay-2000 mix-blend-screen"></div>
            <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[120px] animate-blob animation-delay-4000 mix-blend-screen"></div>
            
            {/* Stars/Particles */}
            {[...Array(20)].map((_, i) => (
                <div 
                    key={i} 
                    className="star"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`
                    }}
                ></div>
            ))}
        </div>
    );
};

export default AnimatedBackground;