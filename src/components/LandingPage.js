import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const [showContent, setShowContent] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setShowContent(true), 1000);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-400 via-fuchsia-500 to-indigo-600 flex items-center justify-center overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 text-center px-4">
        {/* Animated FARA Letters */}
        <div className="mb-12">
          <div className="flex justify-center gap-4 md:gap-8">
            {['F', 'A', 'R', 'A'].map((letter, index) => (
              <div
                key={index}
                className="animate-letter-bounce"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <span className="text-8xl md:text-9xl font-bold text-white drop-shadow-2xl inline-block hover:scale-110 transition-transform cursor-pointer animate-pulse-glow">
                  {letter}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Subtitle with fade-in */}
        <div className={`transform transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6 tracking-wider">
            My Princess, My World
          </h2>
          <p className="text-xl md:text-2xl text-pink-100 mb-12 font-light">
            A special journey of love & memories
          </p>

          {/* Enter Button */}
          <button
            onClick={() => navigate('/story')}
            className="group relative px-12 py-4 bg-white text-purple-600 font-bold text-lg rounded-full
                     hover:bg-pink-500 hover:text-white transition-all duration-300
                     shadow-2xl hover:shadow-pink-500/50 hover:scale-105 transform"
          >
            <span className="relative z-10">Enter Our World ❤️</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>

          {/* Floating Hearts */}
          <div className="mt-12 text-4xl animate-bounce">
            💕 ✨ 💖
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes letter-bounce {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-30px) rotate(-5deg);
          }
          50% {
            transform: translateY(0) rotate(5deg);
          }
          75% {
            transform: translateY(-15px) rotate(-3deg);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            text-shadow: 0 0 20px rgba(255, 255, 255, 0.8),
                         0 0 40px rgba(255, 192, 203, 0.6),
                         0 0 60px rgba(255, 192, 203, 0.4);
          }
          50% {
            text-shadow: 0 0 30px rgba(255, 255, 255, 1),
                         0 0 60px rgba(255, 192, 203, 0.8),
                         0 0 90px rgba(255, 192, 203, 0.6);
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }

        .animate-letter-bounce {
          animation: letter-bounce 2s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

export default LandingPage;
