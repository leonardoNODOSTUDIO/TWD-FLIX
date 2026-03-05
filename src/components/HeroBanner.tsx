import React from 'react';
import { motion } from 'motion/react';

export const HeroBanner: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <svg
        viewBox="0 0 1000 400"
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Dramatic Sky Gradient */}
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0a0a0a" />
            <stop offset="40%" stopColor="#1a0505" />
            <stop offset="70%" stopColor="#4a1a0a" />
            <stop offset="100%" stopColor="#8b3a0a" />
          </linearGradient>

          {/* Sun/Horizon Glow */}
          <radialGradient id="sunGlow" cx="50%" cy="100%" r="80%">
            <stop offset="0%" stopColor="#ff6a00" stopOpacity="0.4" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          {/* Vignette */}
          <radialGradient id="heroVignette">
            <stop offset="50%" stopColor="transparent" />
            <stop offset="100%" stopColor="black" stopOpacity="0.8" />
          </radialGradient>

          {/* Noise Filter */}
          <filter id="heroNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="0.15" />
              <feFuncG type="linear" slope="0.15" />
              <feFuncB type="linear" slope="0.15" />
            </feComponentTransfer>
          </filter>

          {/* Blur for Midground */}
          <filter id="midBlur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
          </filter>
        </defs>

        {/* 1. Background: Sky */}
        <rect width="1000" height="400" fill="url(#skyGrad)" />
        <rect width="1000" height="400" fill="url(#sunGlow)" />

        {/* 2. Midground: Silhouettes (Trees and Ruins) */}
        <g filter="url(#midBlur)" opacity="0.6">
          {/* Trees */}
          <path d="M100 400 L110 320 L105 300 L115 280 M110 320 L130 310 M110 340 L80 330" stroke="#000" strokeWidth="2" fill="none" />
          <path d="M250 400 L260 300 L255 270 L270 240 M260 300 L290 280 M260 330 L230 310" stroke="#000" strokeWidth="3" fill="none" />
          <path d="M850 400 L840 310 L845 280 L830 250 M840 310 L810 290 M840 340 L870 320" stroke="#000" strokeWidth="2" fill="none" />
          
          {/* Ruined Building */}
          <path d="M600 400 L600 320 L680 320 L680 400 Z" fill="#050505" />
          <path d="M610 330 L630 330 L630 350 L610 350 Z" fill="#111" />
          <path d="M650 330 L670 330 L670 350 L650 350 Z" fill="#111" />
          <path d="M600 320 L640 280 L680 320" fill="#050505" />
        </g>

        {/* 3. Foreground: Road and Survivors */}
        <g>
          {/* Road */}
          <path d="M0 400 L400 380 L600 380 L1000 400 L1000 420 L0 420 Z" fill="#000" />
          
          {/* Survivors Silhouettes */}
          {/* Person 1 (Center-Left) */}
          <g transform="translate(450, 385) scale(0.6)">
            <ellipse cx="0" cy="-85" rx="8" ry="10" fill="black" /> {/* Head */}
            <path d="M-15 -75 Q0 -80 15 -75 L12 -30 L-12 -30 Z" fill="black" /> {/* Torso */}
            <path d="M-12 -30 L-15 0 L-5 0 L-5 -30 Z" fill="black" /> {/* Leg L */}
            <path d="M12 -30 L15 0 L5 0 L5 -30 Z" fill="black" /> {/* Leg R */}
            <path d="M-15 -75 L-25 -40" stroke="black" strokeWidth="6" strokeLinecap="round" /> {/* Arm L */}
            <path d="M15 -75 L25 -45" stroke="black" strokeWidth="6" strokeLinecap="round" /> {/* Arm R */}
          </g>

          {/* Person 2 (Center-Right) */}
          <g transform="translate(520, 388) scale(0.55)">
            <ellipse cx="0" cy="-85" rx="7" ry="9" fill="black" />
            <path d="M-12 -75 Q0 -80 12 -75 L10 -30 L-10 -30 Z" fill="black" />
            <path d="M-10 -30 L-12 0 L-4 0 L-4 -30 Z" fill="black" />
            <path d="M10 -30 L12 0 L4 0 L4 -30 Z" fill="black" />
            <path d="M-12 -75 L-20 -40" stroke="black" strokeWidth="5" strokeLinecap="round" />
            <path d="M12 -75 L20 -40" stroke="black" strokeWidth="5" strokeLinecap="round" />
            {/* Holding something (Machete/Gun) */}
            <path d="M20 -40 L35 -20" stroke="black" strokeWidth="3" />
          </g>

          {/* Person 3 (Far Left) */}
          <g transform="translate(380, 390) scale(0.5)">
            <ellipse cx="0" cy="-85" rx="7" ry="9" fill="black" />
            <path d="M-12 -75 Q0 -80 12 -75 L10 -30 L-10 -30 Z" fill="black" />
            <path d="M-10 -30 L-12 0 L-4 0 L-4 -30 Z" fill="black" />
            <path d="M10 -30 L12 0 L4 0 L4 -30 Z" fill="black" />
            <path d="M-12 -75 L-18 -45" stroke="black" strokeWidth="5" strokeLinecap="round" />
            <path d="M12 -75 L18 -45" stroke="black" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>

        {/* Atmosphere: Particles (Animated via CSS/Motion) */}
        <g className="particles">
          {[...Array(20)].map((_, i) => (
            <circle
              key={i}
              cx={Math.random() * 1000}
              cy={Math.random() * 400}
              r={Math.random() * 1.5}
              fill="#ffaa00"
              opacity={Math.random() * 0.5}
            >
              <animate
                attributeName="cy"
                from={Math.random() * 400}
                to={Math.random() * 400 - 50}
                dur={`${3 + Math.random() * 5}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;0.5;0"
                dur={`${2 + Math.random() * 3}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>

        {/* Fog Layer */}
        <rect width="1000" height="400" fill="url(#sunGlow)" opacity="0.2">
          <animate attributeName="opacity" values="0.1;0.3;0.1" dur="10s" repeatCount="indefinite" />
        </rect>

        {/* Vignette & Noise */}
        <rect width="1000" height="400" fill="url(#heroVignette)" />
        <rect width="1000" height="400" filter="url(#heroNoise)" opacity="0.4" style={{ mixBlendMode: 'overlay' }} />
      </svg>
      
      {/* Subtle Fog Animation Layer (CSS) */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%'],
          opacity: [0.05, 0.1, 0.05]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 70%)',
          backgroundSize: '200% 200%'
        }}
      />
    </div>
  );
};
