import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
          
          <radialGradient id="grad1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: '#125CFA', stopOpacity: 0.15 }} />
            <stop offset="100%" style={{ stopColor: '#125CFA', stopOpacity: 0 }} />
          </radialGradient>
          
          <radialGradient id="grad2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: '#00D4FF', stopOpacity: 0.1 }} />
            <stop offset="100%" style={{ stopColor: '#00D4FF', stopOpacity: 0 }} />
          </radialGradient>
        </defs>
        
        {/* Animated orbs */}
        <g filter="url(#goo)">
          <circle cx="10%" cy="20%" r="200" fill="url(#grad1)">
            <animate
              attributeName="cx"
              values="10%;15%;10%"
              dur="20s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              values="20%;25%;20%"
              dur="15s"
              repeatCount="indefinite"
            />
          </circle>
          
          <circle cx="85%" cy="70%" r="250" fill="url(#grad2)">
            <animate
              attributeName="cx"
              values="85%;80%;85%"
              dur="25s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              values="70%;75%;70%"
              dur="18s"
              repeatCount="indefinite"
            />
          </circle>
          
          <circle cx="50%" cy="50%" r="180" fill="url(#grad1)">
            <animate
              attributeName="r"
              values="180;220;180"
              dur="12s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              values="50%;45%;50%"
              dur="16s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
      </svg>
      
      {/* Gradient mesh overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#125CFA]/5"></div>
    </div>
  );
};

export default AnimatedBackground;
