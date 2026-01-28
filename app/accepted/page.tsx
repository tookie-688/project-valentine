'use client';

import Link from 'next/link';

export default function AcceptedPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-pink-100 flex items-center justify-center p-4">
      <div className="text-center max-w-3xl animate-in fade-in zoom-in duration-700">
        {/* Celebration Icon with glow */}
        <div className="mb-10 relative">
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl w-40 h-40 mx-auto -z-10" />
          <div className="inline-block mb-8 animate-bounce">
            <svg
              className="w-40 h-40 text-primary drop-shadow-xl"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.868 2.884l-.321-.407a.5.5 0 00-.736 0l-.315.407-2.388.565a.5.5 0 00-.27.921l1.7 1.42-.323 2.332a.5.5 0 00.774.56l2.384-1.414 2.384 1.414a.5.5 0 00.774-.56l-.323-2.332 1.7-1.42a.5.5 0 00-.27-.921l-2.388-.565z" />
            </svg>
          </div>
        </div>

        {/* Main Message */}
        <h1 className="text-6xl md:text-7xl font-bold text-foreground mb-4 text-balance leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-primary to-accent">
            Application Accepted!
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-3xl md:text-4xl text-primary font-bold mb-10 text-balance tracking-tight">
          Congratulations, Sonali!
        </p>

        {/* Message */}
        <div className="space-y-8 mb-14 bg-gradient-to-br from-white to-pink-50/30 rounded-2xl p-10 border border-primary/10 shadow-lg">
          <p className="text-xl text-foreground/80 leading-relaxed text-balance font-light">
            You have officially approved my application. I'm the happiest person in the world, and I'm so grateful for your yes.
          </p>

          <p className="text-lg text-foreground/75 leading-relaxed text-balance">
            From this moment forward, I promise to make every single day special, to love you with all my heart, and to show you just how cherished you truly are. Thank you for taking a chance on us.
          </p>

          <div className="pt-4 border-t border-primary/20">
            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-balance">
              I can't wait to celebrate this Valentine's Day with you! 🌹✨
            </p>
          </div>
        </div>

        {/* Confetti Effect Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: '2rem',
                animation: `fall ${3 + Math.random() * 2}s infinite`,
              }}
            >
              {['💕', '✨', '🌹', '💫', '💝'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold rounded-full hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          <span>Back to Home</span>
          <span>💕</span>
        </Link>
          <button
            className="px-8 py-4 bg-accent text-white font-semibold rounded-full hover:bg-accent/90 transition-all duration-300 transform hover:scale-105"
            onClick={() => {
              alert('See you on Valentine\'s Day, Sonali! 💕');
            }}
          >
            Share with Me
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </main>
  );
}
