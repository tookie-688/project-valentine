'use client';

import { useState } from 'react';

interface EnvelopeProps {
  onOpen: () => void;
}

export function Envelope({ onOpen }: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleClick = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 800);
  };

  return (
    <div className="relative h-96 w-96 cursor-pointer perspective group">
      {/* Envelope body with tear effect */}
      <div
        className={`relative w-full h-full transition-all duration-800 ease-out ${
          isOpening ? 'scale-90 opacity-0 rotate-12' : 'scale-100 opacity-100 rotate-0'
        }`}
        style={{
          transformOrigin: 'center center',
        }}
      >
        {/* Main envelope box */}
        <div className="absolute inset-0 bg-gradient-to-b from-white to-pink-50 rounded-2xl shadow-2xl overflow-hidden border-3 border-primary/30 group-hover:shadow-3xl transition-all duration-300 group-hover:border-primary/50">
          {/* Decorative corner elements */}
          <div className="absolute top-4 right-4 w-12 h-12 bg-primary/5 rounded-full" />
          <div className="absolute bottom-6 left-4 w-8 h-8 bg-accent/10 rounded-full" />
          
          {/* Envelope front */}
          <div className="relative w-full h-full flex flex-col">
            {/* Top decorative line */}
            <div className="h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            
            {/* Heart decoration with animation */}
            <div className="absolute top-8 left-8 animate-float">
              <svg
                className="w-12 h-12 text-primary transition-transform duration-300 group-hover:scale-125"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                  clipRule="evenodd"
                />
              </svg>
            </div>

            {/* Stamp decoration */}
            <div className="absolute top-8 right-8 border-2 border-primary/40 rounded p-2 rotate-12 group-hover:rotate-0 transition-transform duration-300">
              <p className="text-xs font-bold text-primary text-center">💌</p>
            </div>

            {/* Text decoration */}
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
              <p className="text-primary font-bold text-3xl transition-transform duration-300 group-hover:scale-110 text-balance text-center">
                For: Sonali
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-50" />
              <p className="text-primary/70 text-base mt-4 transition-all duration-300 group-hover:text-primary font-medium">
                A special message for you 💌
              </p>
            </div>

            {/* Animated tear line */}
            {isOpening && (
              <div
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary/80 to-primary/0 transition-all duration-700"
                style={{
                  height: isOpening ? '100%' : '0%',
                  opacity: isOpening ? 1 : 0,
                }}
              />
            )}

            {/* Flap (top triangle) with tear animation - larger */}
            <div
              className={`absolute top-0 left-0 right-0 origin-top transition-all duration-700 ease-out ${
                isOpening ? 'opacity-0 -rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
              }`}
              style={{
                width: 0,
                height: 0,
                borderLeft: '192px solid transparent',
                borderRight: '192px solid transparent',
                borderTop: '110px solid #ff69b4',
                transformOrigin: 'top center',
              }}
            />

            {/* Tear particles effect */}
            {isOpening && (
              <>
                <div
                  className="absolute top-10 left-20 w-2 h-2 bg-primary/60 rounded-full"
                  style={{
                    animation: 'tear-particle 0.8s ease-out forwards',
                  }}
                />
                <div
                  className="absolute top-12 right-16 w-2 h-2 bg-primary/60 rounded-full"
                  style={{
                    animation: 'tear-particle 0.8s ease-out forwards 0.1s',
                  }}
                />
                <div
                  className="absolute top-8 left-1/2 w-1 h-1 bg-primary/70 rounded-full"
                  style={{
                    animation: 'tear-particle 0.8s ease-out forwards 0.2s',
                  }}
                />
              </>
            )}

            {/* Bottom part of envelope */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-white to-pink-100/50 border-t-3 border-primary/15 group-hover:border-primary/35 transition-colors duration-300">
              {/* Subtle pattern */}
              <div className="absolute inset-0 opacity-30" style={{
                backgroundImage: 'linear-gradient(45deg, transparent 48%, rgba(255, 105, 180, 0.03) 49%, rgba(255, 105, 180, 0.03) 51%, transparent 52%)',
                backgroundSize: '20px 20px'
              }} />
            </div>
          </div>
        </div>

        {/* Click to open text with pulsing animation */}
        <div
          className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-20 text-center transition-all duration-500 ${
            isOpening ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
          }`}
        >
          <div className="bg-white/80 backdrop-blur px-6 py-3 rounded-full shadow-lg border border-primary/20">
            <p className="text-primary font-bold text-sm animate-pulse">Click to open</p>
            <p className="text-primary/70 text-xs mt-0.5"></p>
          </div>
        </div>
      </div>

      {/* Interactive hover glow */}
      <div
        className={`absolute inset-0 rounded-lg cursor-pointer transition-all duration-300 ${
          isOpening ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'
        }`}
        style={{
          boxShadow: '0 0 30px rgba(255, 20, 147, 0.3)',
        }}
        onClick={handleClick}
      />

      <style jsx>{`
        @keyframes tear-particle {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(var(--tx, 20px), var(--ty, 60px)) scale(0);
            opacity: 0;
          }
        }

        div:nth-child(1) {
          --tx: 30px;
          --ty: 80px;
        }

        div:nth-child(2) {
          --tx: -40px;
          --ty: 90px;
        }

        div:nth-child(3) {
          --tx: 0px;
          --ty: 100px;
        }
      `}</style>
    </div>
  );
}
