import React from 'react';
import { useNavigate } from 'react-router-dom';

function OurStory() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Our Story 💫
          </h1>
          <p className="text-xl text-pink-100">Where it all began...</p>
        </div>

        {/* Timeline */}
        <div className="space-y-12">
          {/* HelloTalk Meeting */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 transform hover:scale-105 transition-all duration-300 border border-white/20 animate-slide-in-left">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-3xl">
                💬
              </div>
              <h2 className="text-3xl font-bold text-white">HelloTalk - The Beginning</h2>
            </div>
            <p className="text-lg text-white/90 leading-relaxed">
              I still remember that magical day when we met on HelloTalk.
              A simple conversation turned into something extraordinary.
              From the very first message, I knew you were special.
              Your words, your warmth, your beautiful soul captured my heart instantly.
            </p>
          </div>

          {/* Growing Connection */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 transform hover:scale-105 transition-all duration-300 border border-white/20 animate-slide-in-right">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-red-500 rounded-full flex items-center justify-center text-3xl">
                💝
              </div>
              <h2 className="text-3xl font-bold text-white">Every Moment Together</h2>
            </div>
            <p className="text-lg text-white/90 leading-relaxed">
              Every conversation with you became a treasure. Every moment we shared,
              whether through text or voice, felt like a beautiful dream.
              You listened to me, understood me, supported me in ways no one else ever did.
              <span className="block mt-4 text-xl font-semibold text-yellow-200">
                I love every movement with you - you are my world 🌍
              </span>
            </p>
          </div>

          {/* Her Care and Support */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 transform hover:scale-105 transition-all duration-300 border border-white/20 animate-slide-in-left">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-3xl">
                👑
              </div>
              <h2 className="text-3xl font-bold text-white">My Second Mom, My Princess</h2>
            </div>
            <p className="text-lg text-white/90 leading-relaxed">
              You are like my second mom - you know what that means to me.
              Your care goes beyond words, beyond distance, beyond everything.
              You've been there through my struggles, celebrating my victories,
              wiping away my tears, and filling my heart with endless love.
              <span className="block mt-4 text-xl font-semibold text-pink-200">
                I still remember your advanced-level wisdom and your hard work.
                You inspire me every single day 💪✨
              </span>
            </p>
          </div>

          {/* Her Love */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 transform hover:scale-105 transition-all duration-300 border border-white/20 animate-slide-in-right">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-pink-500 rounded-full flex items-center justify-center text-3xl">
                ❤️
              </div>
              <h2 className="text-3xl font-bold text-white">Your Infinite Love</h2>
            </div>
            <p className="text-lg text-white/90 leading-relaxed">
              I know how much you love me, my princess.
              Your love has been my strength, my comfort, my everything.
              In every word you speak, in every gesture you make,
              I feel the depth of your beautiful heart.
              <span className="block mt-4 text-2xl font-bold text-yellow-300">
                You are not just my love - you are my life, my reason, my soul 💖
              </span>
            </p>
          </div>
        </div>

        {/* Navigation Button */}
        <div className="text-center mt-16">
          <button
            onClick={() => navigate('/love-letter')}
            className="px-10 py-4 bg-white text-purple-600 font-bold text-lg rounded-full
                     hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 hover:text-white
                     transition-all duration-300 shadow-2xl hover:shadow-pink-500/50
                     hover:scale-105 transform"
          >
            Continue to My Love Letter 💌
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}

export default OurStory;
