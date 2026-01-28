'use client';

import { useState } from 'react';
import { Envelope } from '@/components/envelope';
import { ProposalModal } from '@/components/proposal-modal';
import { FloatingCharacter } from '@/components/floating-character';
import Link from 'next/link';

export default function Home() {
  const [isProposalOpen, setIsProposalOpen] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  if (isAccepted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-pink-100 flex items-center justify-center p-4">
        <div className="text-center max-w-2xl animate-in fade-in zoom-in duration-500">
          <div className="mb-8">
            <svg
              className="w-24 h-24 mx-auto text-primary mb-6 animate-bounce"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.868 2.884l-.321-.407a.5.5 0 00-.736 0l-.315.407-2.388.565a.5.5 0 00-.27.921l1.7 1.42-.323 2.332a.5.5 0 00.774.56l2.384-1.414 2.384 1.414a.5.5 0 00.774-.56l-.323-2.332 1.7-1.42a.5.5 0 00-.27-.921l-2.388-.565z" />
            </svg>
          </div>
          <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">
            I LOVEE YOUUU
          </h1>
          <p className="text-xl text-foreground/80 mb-8 text-balance">
            You have officially approved my application to be your Valentine.
          </p>
          <p className="text-lg text-primary font-semibold mb-12 text-balance">
            The chocolates are on their way! ;)
          </p>

          <Link
            href="/"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
          >
            Go back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-pink-100 relative">
      {/* Floating Character */}
      <FloatingCharacter />

      {/* Header Section - College Style */}
      <header className="bg-gradient-to-r from-primary via-accent to-primary text-white py-14 px-4 sticky top-0 z-30 shadow-2xl backdrop-blur-sm bg-opacity-95">
        <div className="max-w-5xl mx-auto text-center space-y-2">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Valentine's Admissions</h1>
          <p className="text-lg text-white/95 font-light">Official Admission Portal</p>
          <div className="flex justify-center gap-1 mt-4">
            <div className="w-2 h-2 rounded-full bg-white/60" />
            <div className="w-2 h-2 rounded-full bg-white/40" />
            <div className="w-2 h-2 rounded-full bg-white/60" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="w-full py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Welcome Section */}
          <section className="bg-gradient-to-br from-white to-pink-50/30 rounded-2xl shadow-lg p-8 md:p-14 animate-slide-up hover:shadow-2xl transition-all duration-300 border border-primary/5">
            <h2 className="text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
              <span className="animate-pulse-glow w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-primary">Welcome</span>
            </h2>
            <p className="text-lg text-foreground/75 leading-relaxed space-y-4">
              <span className="block">You're viewing the most exclusive and prestigious institution in the world: Sonali Valentine's University.</span>
              <span className="block">Renowned for its incredible spirit, warmth, and unwavering charm, this university has transformed the lives of everyone lucky enough to experience it. Admission is highly competitive, but for the right applicant, it's a life changing opportunity.</span>
            </p>
          </section>

          {/* About Me Section */}
          <section className="bg-gradient-to-br from-white to-pink-50/30 rounded-2xl shadow-lg p-8 md:p-14 animate-slide-up hover:shadow-2xl transition-all duration-300 border border-primary/5" style={{ animationDelay: '100ms' }}>
            <h2 className="text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
              <span className="text-3xl animate-float">💫</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-primary">Why Choose Sonali Valentine's University:</span>
            </h2>
            <div className="space-y-6 text-foreground/75 leading-relaxed text-lg">
              <p>
                Admission here is competitive because the experience is unparalleled. Students (like me!) have the chance to grow, be inspired, and create lifelong memories under the guidance of the exceptional Dean: Ms. Sonali Jain herself.

              </p>
              <p>
                Learning from the best for a small price of a few Kinder-joys and a Lip Gloss or two!
              </p>
            </div>
          </section>

          {/* Why You Section */}
          <section className="bg-gradient-to-br from-white to-pink-50/30 rounded-2xl shadow-lg p-8 md:p-14 animate-slide-up hover:shadow-2xl transition-all duration-300 relative overflow-hidden border border-primary/5" style={{ animationDelay: '200ms' }}>
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/8 rounded-full -mr-20 -mt-20 animate-spin-slow" />
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-foreground mb-10 flex items-center gap-3">
                <span className="text-3xl animate-heart-pop">💕</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-primary">Courses we offer:</span>
              </h2>
              <ul className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-6">
                <li className="flex items-start text-foreground/75 hover:translate-x-2 transition-transform duration-300 group bg-gradient-to-r from-primary/5 to-accent/5 p-4 rounded-xl">
                  <span className="text-primary font-bold mr-4 text-2xl animate-pulse group-hover:animate-wiggle flex-shrink-0">✓</span>
                  <span className="text-base font-medium">B.A in Fashion Sensee/ Make up</span>
                </li>
                <li className="flex items-start text-foreground/75 hover:translate-x-2 transition-transform duration-300 group bg-gradient-to-r from-primary/5 to-accent/5 p-4 rounded-xl">
                  <span className="text-primary font-bold mr-4 text-2xl animate-pulse group-hover:animate-wiggle flex-shrink-0" style={{ animationDelay: '0.2s' }}>✓</span>
                  <span className="text-base font-medium">B.A in Baddiee-ology</span>
                </li>
                <li className="flex items-start text-foreground/75 hover:translate-x-2 transition-transform duration-300 group bg-gradient-to-r from-primary/5 to-accent/5 p-4 rounded-xl">
                  <span className="text-primary font-bold mr-4 text-2xl animate-pulse group-hover:animate-wiggle flex-shrink-0" style={{ animationDelay: '0.4s' }}>✓</span>
                  <span className="text-base font-medium">B.Sc & M.Sc in Gift Giving/ Gossipology</span>
                </li>
                <li className="flex items-start text-foreground/75 hover:translate-x-2 transition-transform duration-300 group bg-gradient-to-r from-primary/5 to-accent/5 p-4 rounded-xl">
                  <span className="text-primary font-bold mr-4 text-2xl animate-pulse group-hover:animate-wiggle flex-shrink-0" style={{ animationDelay: '0.6s' }}>✓</span>
                  <span className="text-base font-medium">PhD. in Kyunki Saas Bhi Kabhi Bahu Thi</span>
                </li>
              </ul>
            </div>
          </section>

          {/* The Proposal Section */}
          <section className="bg-gradient-to-br from-white to-pink-50/30 rounded-2xl shadow-lg p-8 md:p-14 animate-slide-up hover:shadow-2xl transition-all duration-300 border border-primary/5" style={{ animationDelay: '300ms' }}>
            <h2 className="text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
              <span className="text-3xl animate-float">💌</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-primary">The Opportunity</span>
            </h2>
            <p className="text-lg text-foreground/75 leading-relaxed mb-6">
              You get to learn from our top tier expert Ms. Sonali Jain, who is best described in two words as: "The Best". She has done exceptional work in the fields of Being a Goddess, Having the best fashion sensee, Being incredibly kind to her friendss, just to list a few. 

            </p>
            <p className="text-lg text-foreground/75 leading-relaxed">
              It'll be an absolute honour to learn from the best, you will get the latest fashion tips, trends and skin care routine to fix EVERYTHING. 
            </p>
          </section>

          {/* Envelope Section - At Bottom */}
          <section className="flex justify-center py-16 animate-fade-in-up">
            <div className="text-center space-y-8">
              <p className="text-foreground/60 text-lg font-light animate-bounce-subtle"></p>
              <div className="flex justify-center transform transition-all duration-300 hover:scale-105">
                <Envelope onOpen={() => setIsProposalOpen(true)} />
              </div>
              <div className="space-y-3 animate-glow-pulse">
                <p className="text-foreground/70 text-base font-medium"></p>
                <p className="text-primary text-sm font-semibold tracking-wide"></p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Proposal Modal */}
      <ProposalModal
        isOpen={isProposalOpen}
        onClose={() => setIsProposalOpen(false)}
        onAccept={() => setIsAccepted(true)}
      />
    </main>
  );
}
