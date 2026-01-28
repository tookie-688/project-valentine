'use client';

import { useEffect, useRef, useState } from 'react';

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
}

export function ProposalModal({ isOpen, onClose, onAccept }: ProposalModalProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const paperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Modal backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center p-4 z-50 pointer-events-none">
        {/* Paper/Letter that appears from envelope */}
        <div
          ref={paperRef}
          className={`bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto transition-all duration-700 ease-out ${
            isAnimating
              ? 'translate-y-0 opacity-100 scale-100'
              : 'translate-y-32 opacity-0 scale-95'
          }`}
        >
          {/* Paper Header */}
          <div className="bg-gradient-to-r from-primary to-accent p-8 text-white text-center border-b-4 border-primary">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">VALENTINE'S APPLICATION</h2>
            <p className="text-primary-foreground/90 text-sm md:text-base">Formal Proposal Document</p>
          </div>

          {/* Paper Content */}
          <div className="p-8 md:p-12 bg-gradient-to-b from-white to-pink-50">
            {/* Application Form Style */}
            <div className="space-y-8 font-serif">
              {/* Header Section */}
              <div className="border-b-2 border-primary/30 pb-6">
                <p className="text-sm text-foreground/70 mb-4">
                  <strong>APPLICANT NAME:</strong> Tejas
                </p>
                <p className="text-sm text-foreground/70 mb-4">
                  <strong>POSITION APPLIED FOR:</strong> Your Partner
                </p>
                <p className="text-sm text-foreground/70">
                  <strong>APPLICATION DATE:</strong> January 28, 2026
                </p>
              </div>

              {/* Statement of Purpose */}
              <div>
                <h3 className="text-lg font-bold text-primary mb-4">Statement of Purpose</h3>
                <p className="text-foreground/80 leading-relaxed mb-4">
                 I am writing to formally apply for the position of Your Valentine. While I understand this is an incredibly selective and prestigious role, I believe my feelings for you, Sonali, make me a strong and genuine candidate.

                 Thank you for taking the time to review this application. No matter the outcome, I’m grateful for you.
But I truly hope you’ll accept me as your Valentine.
                </p>
              </div>

              {/* My Qualifications */}
              <div>
                <h3 className="text-lg font-bold text-primary mb-4">My Qualifications</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <span className="text-primary font-bold mr-3">✓</span>
                    <span className="text-foreground/80">
                      Overqualified admirer of Sonali (No amount can be truly enough)
                    </span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-primary font-bold mr-3">✓</span>
                    <span className="text-foreground/80">  6+ months of experience thinking about you (even when I shouldn’t)</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-primary font-bold mr-3">✓</span>
                    <span className="text-foreground/80">Advanced skills in making bad jokes at the right time</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-primary font-bold mr-3">✓</span>
                    <span className="text-foreground/80">
                      A commitment to being there for you through everything
                    </span>
                  </div>
                </div>
              </div>

              {/* Why You Should Accept */}
              <div>
                <h3 className="text-lg font-bold text-primary mb-4">Why You Should Accept This Application</h3>
                <p className="text-foreground/80 leading-relaxed">
                  From the moment I met you, I knew you were special. You make me want to be better just by being yourself. Your smile, your laugh, your kindness, and your amazing spirit mean so much to me. I can’t imagine Valentine’s Day or any day without you. I promise to cherish every moment with you, make you feel loved, and keep making amazing memories together.
                </p>
              </div>

              {/* Closing */}
              <div className="border-t-2 border-primary/30 pt-6">
                <p className="text-foreground/80 leading-relaxed mb-6">
                  If you accept this application, I vow to love you with all my heart, to make you smile, and to show you every single day why you made the right choice.
                </p>
                <p className="text-foreground/70 italic mb-4">
                  With all my love,
                </p>
                <p className="font-bold text-foreground text-lg">Tejas Yeluri</p>
              </div>

              {/* Signature Line */}
              <div className="border-t-2 border-foreground/20 pt-8 mt-8 space-y-6">
                <div>
                  <p className="text-sm text-foreground/60 mb-4 font-semibold">PLEASE SIGN BELOW TO ACCEPT:</p>
                  <textarea
                    placeholder="Write your name here to accept..."
                    className="w-full p-3 border-2 border-primary/30 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-foreground placeholder-foreground/40 min-h-20 resize-none font-handwriting"
                  />
                </div>

                <div className="space-y-4">
                  <button
                    onClick={onAccept}
                    className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold py-4 px-6 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-lg animate-pulse"
                  >
                    ✓ Accept Application
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full bg-muted text-foreground font-semibold py-3 px-6 rounded-lg hover:bg-muted/80 transition-all duration-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
