import React from 'react';

interface LogoProps {
  size?: number;
  className?: string;
}

export function Logo({ size = 32, className = "" }: LogoProps) {
  return (
    <div 
      style={{ width: size, height: size }} 
      className={`flex items-center justify-center rounded-[24%] shadow-sm bg-gradient-to-br from-[#4F86F7] to-[#2563EB] overflow-hidden ${className}`}
    >
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-[62%] h-[62%]"
      >
        {/* Main G body */}
        <path 
          d="M84 50C84 68.7777 68.7777 84 50 84C31.2223 84 16 68.7777 16 50C16 31.2223 31.2223 16 50 16C59.5 16 68 20 74 26.5L85 15.5C76.5 7 64 2 50 2C23.4903 2 2 23.4903 2 50C2 76.5097 23.4903 98 50 98C76.5097 98 98 76.5097 98 50H84Z" 
          fill="white" 
        />
        {/* Horizontal bar */}
        <path 
          d="M50 43H98V57H50V43Z" 
          fill="white" 
        />
        {/* Stylized swoosh at the bottom left curve */}
        <path 
          d="M22 72C26 82 36 89 48 91L36 99C22 95 14 82 14 68L22 72Z" 
          fill="white" 
        />
      </svg>
    </div>
  );
}
