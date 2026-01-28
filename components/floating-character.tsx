'use client';

import React from "react"

import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  x: number;
  y: number;
}

export function FloatingCharacter() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [characterPos, setCharacterPos] = useState({ x: 0, y: 0 });
  const [eyeRotation, setEyeRotation] = useState({ left: 0, right: 0 });
  const [isClicked, setIsClicked] = useState(false);
  const [hearts, setHearts] = useState<Heart[]>([]);

  // Track scroll
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = Math.min(scrolled / documentHeight, 1);
      setScrollProgress(progress);
      setIsVisible(scrolled > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track mouse position and calculate eye rotation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      // Calculate character position
      const charYPos = Math.max(20, scrollProgress * 80);
      const charX = window.innerWidth - 32;
      const charY = (charYPos / 100) * window.innerHeight;

      setCharacterPos({ x: charX, y: charY });

      // Calculate eye rotation toward mouse
      const angle = Math.atan2(e.clientY - charY, e.clientX - charX);
      setEyeRotation({
        left: angle,
        right: angle,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [scrollProgress]);

  // Handle character click
  const handleCharacterClick = () => {
    setIsClicked(true);
    
    // Create heart particles
    const newHearts: Heart[] = [];
    for (let i = 0; i < 8; i++) {
      newHearts.push({
        id: Math.random(),
        x: Math.random() * 60 - 30,
        y: Math.random() * 60 - 30,
      });
    }
    setHearts(newHearts);

    // Reset after animation
    setTimeout(() => {
      setIsClicked(false);
      setHearts([]);
    }, 600);
  };

  const yPosition = scrollProgress * 80;
  const isExcited = scrollProgress > 0.85;
  const isAlmostThere = scrollProgress > 0.6;
  const isMiddle = scrollProgress > 0.3 && scrollProgress < 0.7;
  
  // Calculate continuous smooth left-right-left movement throughout entire scroll
  const xOffset = Math.sin(scrollProgress * Math.PI * 2) * 80; // Full oscillation: center → right → left → center

  return (
    <>
      {isVisible && (
        <div
          className="fixed z-20 transition-all duration-300 ease-out"
          style={{
            top: `${Math.max(20, yPosition)}vh`,
            right: `${32 - xOffset}px`,
            opacity: isVisible ? 1 : 0,
            pointerEvents: 'auto',
          }}
        >
          {/* Cute character with floating animation */}
          <div
            className="relative w-20 h-20 cursor-pointer"
            style={{
              animation: isExcited
                ? 'excited-bounce 0.4s ease-in-out infinite'
                : isClicked ? 'pain-shake 0.3s ease-in-out'
                : 'gentle-float 3s ease-in-out infinite',
            }}
            onClick={handleCharacterClick}
          >
            {/* Body with gradient */}
            <div 
              className="absolute inset-0 bg-gradient-to-b from-primary to-accent rounded-full flex items-center justify-center shadow-2xl border-2 border-white/50 transition-all duration-300"
              style={{
                transform: isClicked ? 'scale(0.95)' : isExcited ? 'scale(1.1)' : 'scale(1)',
              }}
            >
              {/* Face container */}
              <div className="relative w-14 h-14 flex items-center justify-center">
                {/* Left Eye */}
                <div className="absolute top-3 left-2">
                  {isClicked ? (
                    <div className="w-3 h-3 bg-white rounded-full flex items-center justify-center">
                      <div className="w-3 h-0.5 bg-foreground" />
                    </div>
                  ) : (
                    <div className="w-3 h-3 bg-white rounded-full flex items-center justify-center overflow-hidden">
                      <div
                        className="w-1.5 h-1.5 bg-foreground rounded-full transition-transform duration-75"
                        style={{
                          transform: `translate(${Math.cos(eyeRotation.left) * 4}px, ${Math.sin(eyeRotation.left) * 4}px)`,
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Right Eye */}
                <div className="absolute top-3 right-2">
                  {isClicked ? (
                    <div className="w-3 h-3 bg-white rounded-full flex items-center justify-center">
                      <div className="w-3 h-0.5 bg-foreground" />
                    </div>
                  ) : (
                    <div className="w-3 h-3 bg-white rounded-full flex items-center justify-center overflow-hidden">
                      <div
                        className="w-1.5 h-1.5 bg-foreground rounded-full transition-transform duration-75"
                        style={{
                          transform: `translate(${Math.cos(eyeRotation.right) * 4}px, ${Math.sin(eyeRotation.right) * 4}px)`,
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Expression - changes based on interaction */}
                {isClicked ? (
                  <>
                    {/* Pain expression - open mouth */}
                    <svg
                      className="absolute top-6 w-5 h-4 transition-all duration-300"
                      viewBox="0 0 20 10"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M 8 2 Q 10 8 12 2" />
                    </svg>
                    {/* Pain - X eyes expression */}
                    <div className="absolute -top-2 left-0 text-lg">💢</div>
                  </>
                ) : isExcited ? (
                  <>
                    {/* Excited smile */}
                    <svg
                      className="absolute top-6 w-5 h-4 transition-all duration-300"
                      viewBox="0 0 20 10"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M 2 4 Q 10 9 18 4" />
                    </svg>
                    {/* Excited eyes (stars) */}
                    <div className="absolute -top-1 left-1 text-xs animate-pulse">✨</div>
                    <div className="absolute -top-1 right-1 text-xs animate-pulse">✨</div>
                  </>
                ) : isAlmostThere ? (
                  <>
                    {/* Happy smile */}
                    <svg
                      className="absolute top-6 w-5 h-4 transition-all duration-300"
                      viewBox="0 0 20 10"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M 2 8 Q 10 2 18 8" />
                    </svg>
                  </>
                ) : isMiddle ? (
                  <>
                    {/* Surprised expression */}
                    <svg
                      className="absolute top-5 w-6 h-5 transition-all duration-300"
                      viewBox="0 0 20 15"
                      fill="none"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    >
                      <ellipse cx="10" cy="9" rx="4" ry="5" />
                    </svg>
                    {/* Surprised eyebrows */}
                    <div className="absolute top-1 left-2 w-2 h-0.5 bg-white transform -rotate-12" />
                    <div className="absolute top-1 right-2 w-2 h-0.5 bg-white transform rotate-12" />
                  </>
                ) : (
                  <>
                    {/* Normal smile */}
                    <svg
                      className="absolute top-6 w-5 h-4 transition-all duration-300"
                      viewBox="0 0 20 10"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M 4 7 Q 10 3 16 7" />
                    </svg>
                  </>
                )}

                {/* Blush - more intense when excited */}
                <div
                  className="absolute left-0 top-5 w-2.5 h-1.5 bg-pink-300 rounded-full opacity-70 transition-opacity duration-300"
                  style={{
                    opacity: isExcited ? 1 : 0.7,
                  }}
                />
                <div
                  className="absolute right-0 top-5 w-2.5 h-1.5 bg-pink-300 rounded-full opacity-70 transition-opacity duration-300"
                  style={{
                    opacity: isExcited ? 1 : 0.7,
                  }}
                />
              </div>
            </div>

            {/* Floating sparkles around character */}
            {!isClicked && (
              <>
                <div
                  className="absolute -top-4 -right-4 text-xl"
                  style={{
                    animation: 'sparkle-orbit 4s linear infinite',
                  }}
                >
                  ✨
                </div>

                <div
                  className="absolute -bottom-3 -left-3 text-lg"
                  style={{
                    animation: 'sparkle-orbit 5s linear infinite 1.5s reverse',
                  }}
                >
                  💗
                </div>

                <div
                  className="absolute top-0 -left-4 text-base opacity-80"
                  style={{
                    animation: 'sparkle-orbit 6s linear infinite 0.5s',
                  }}
                >
                  💕
                </div>
              </>
            )}

            {/* Released hearts when clicked */}
            {hearts.map((heart) => (
              <div
                key={heart.id}
                className="absolute w-5 h-5 text-primary pointer-events-none"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  animation: 'heart-burst 0.8s ease-out forwards',
                  '--heart-x': `${heart.x}px`,
                  '--heart-y': `${heart.y}px`,
                } as React.CSSProperties & { '--heart-x': string; '--heart-y': string }}
              >
                💗
              </div>
            ))}
          </div>

          {/* Thought bubble with expression-based messages */}
          {scrollProgress > 0.3 && scrollProgress <= 0.6 && (
            <div className="absolute -top-14 right-2 bg-white rounded-lg px-3 py-2 shadow-lg text-xs text-foreground whitespace-nowrap animate-bounce border-2 border-primary/20">
              Keep scrolling! 👀
            </div>
          )}

          {scrollProgress > 0.6 && scrollProgress <= 0.85 && (
            <div className="absolute -top-14 right-2 bg-white rounded-lg px-3 py-2 shadow-lg text-xs text-foreground whitespace-nowrap animate-bounce border-2 border-primary/20">
              Almost there! 💕
            </div>
          )}

          {scrollProgress > 0.85 && (
            <div className="absolute -top-14 right-2 bg-white rounded-lg px-3 py-2 shadow-lg text-xs text-foreground whitespace-nowrap animate-bounce border-2 border-accent/50"
              style={{
                animation: 'pulse-intense 0.6s ease-in-out infinite',
              }}
            >
              Open it! 🎉
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        @keyframes gentle-float {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-6px) translateX(2px);
          }
          50% {
            transform: translateY(-10px) translateX(-2px);
          }
          75% {
            transform: translateY(-6px) translateX(2px);
          }
        }

        @keyframes excited-bounce {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) scale(1);
          }
          50% {
            transform: translateY(-12px) translateX(0px) scale(1.05);
          }
        }

        @keyframes pain-shake {
          0%,
          100% {
            transform: translateX(0px);
          }
          25% {
            transform: translateX(-4px);
          }
          75% {
            transform: translateX(4px);
          }
        }

        @keyframes sparkle-orbit {
          0% {
            transform: rotate(0deg) translateX(24px) rotate(0deg) scale(1);
            opacity: 0.8;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: rotate(360deg) translateX(24px) rotate(-360deg) scale(1);
            opacity: 0.8;
          }
        }

        @keyframes pulse-intense {
          0%,
          100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }

        @keyframes heart-burst {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(calc(-50% + var(--heart-x)), calc(-50% + var(--heart-y))) scale(0);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
