import React, { useState, useEffect } from 'react';

function Birthday() {
  const [hearts, setHearts] = useState([]);
  const [fireworks, setFireworks] = useState([]);

  useEffect(() => {
    // Floating hearts animation
    const heartInterval = setInterval(() => {
      const newHeart = {
        id: Date.now() + Math.random(),
        left: Math.random() * 100,
        animationDuration: 3 + Math.random() * 2,
        size: 20 + Math.random() * 30
      };
      setHearts(prev => [...prev.slice(-30), newHeart]);
    }, 200);

    // Fireworks effect
    const fireworkInterval = setInterval(() => {
      const newFirework = {
        id: Date.now() + Math.random(),
        left: 20 + Math.random() * 60,
        top: 20 + Math.random() * 40,
      };
      setFireworks(prev => [...prev.slice(-10), newFirework]);
    }, 800);

    return () => {
      clearInterval(heartInterval);
      clearInterval(fireworkInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 overflow-hidden relative">
      {/* Floating Hearts */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute animate-float-up opacity-80 pointer-events-none"
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            fontSize: `${heart.size}px`,
            animation: `float-up ${heart.animationDuration}s linear`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Fireworks */}
      {fireworks.map(firework => (
        <div
          key={firework.id}
          className="absolute animate-firework pointer-events-none"
          style={{
            left: `${firework.left}%`,
            top: `${firework.top}%`,
          }}
        >
          <div className="text-4xl">🎆</div>
        </div>
      ))}

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="text-center max-w-5xl">
          {/* Birthday Header with Animation */}
          <div className="mb-12 animate-bounce-in">
            <h1 className="text-7xl md:text-9xl font-bold mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 animate-gradient">
                HAPPY BIRTHDAY
              </span>
            </h1>
            <h2 className="text-6xl md:text-8xl font-bold text-white mb-8 animate-pulse-slow">
              FARA! 🎂
            </h2>
          </div>

          {/* Birthday Message Card */}
          <div className="bg-white/20 backdrop-blur-2xl rounded-3xl p-8 md:p-16 shadow-2xl border border-white/30 mb-12 animate-scale-in">
            <div className="space-y-6 text-white">
              <p className="text-3xl font-bold text-yellow-200 mb-8">
                🎉 Today is YOUR Special Day! 🎉
              </p>

              <p className="text-xl md:text-2xl leading-relaxed">
                On this beautiful day, I want to celebrate not just your birthday,
                but the incredible person you are and the amazing impact you've had on my life.
              </p>

              <p className="text-2xl md:text-3xl font-semibold text-pink-200 my-8">
                Wishing you the happiest birthday, my love! 🎈
              </p>

              <div className="bg-gradient-to-r from-yellow-400/20 to-pink-400/20 rounded-2xl p-6 my-8">
                <p className="text-xl md:text-2xl leading-relaxed">
                  May this year bring you endless joy, success in everything you do,
                  perfect health, and all the love your beautiful heart deserves.
                  May all your dreams come true, and may every day be filled with
                  happiness and wonderful surprises! ✨
                </p>
              </div>

              <p className="text-xl md:text-2xl leading-relaxed">
                Thank you for being the most amazing person in my life.
                Thank you for your love, your care, your support, and for simply being YOU.
                You make my world brighter, my heart fuller, and my life complete.
              </p>

              <div className="text-3xl my-8 animate-spin-slow">
                💝 🎁 🌟 🎊 💖
              </div>

              <p className="text-2xl md:text-3xl font-bold text-yellow-300">
                I love you more than words can express! 💕
              </p>

              <p className="text-xl text-pink-200 mt-8">
                Here's to another year of beautiful memories together,
                and to the amazing future that awaits us!
              </p>

              <div className="mt-12 pt-8 border-t border-white/30">
                <p className="text-2xl font-semibold text-white">
                  Happy Birthday, my princess! 👸
                </p>
                <p className="text-3xl font-bold text-yellow-200 mt-4">
                  Forever yours, Shinan 💝
                </p>
              </div>
            </div>
          </div>

          {/* Celebration Icons */}
          <div className="flex justify-center gap-6 text-6xl animate-bounce-alt">
            <span className="animate-spin-slow">🎂</span>
            <span className="animate-bounce">🎉</span>
            <span className="animate-pulse">🎈</span>
            <span className="animate-bounce">🎊</span>
            <span className="animate-spin-slow">🎁</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes firework {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          50% {
            transform: scale(1.5);
            opacity: 0.8;
          }
          100% {
            transform: scale(0);
            opacity: 0;
          }
        }

        @keyframes bounce-in {
          0% {
            transform: scale(0.3);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes bounce-alt {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-float-up {
          animation: float-up 3s linear;
        }

        .animate-firework {
          animation: firework 1s ease-out;
        }

        .animate-bounce-in {
          animation: bounce-in 1s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.8s ease-out;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 4s linear infinite;
        }

        .animate-bounce-alt {
          animation: bounce-alt 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default Birthday;
