import React from 'react';
import { useNavigate } from 'react-router-dom';

function FutureDreams() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-400 via-orange-400 to-rose-500 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="text-7xl mb-6">💍</div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Our Beautiful Future
          </h1>
          <p className="text-2xl text-yellow-100">Together Forever, Insha Allah</p>
        </div>

        {/* Dreams Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Marriage Dream */}
          <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 md:p-10 transform hover:scale-105 transition-all duration-300 border border-white/30 animate-slide-up">
            <div className="text-5xl mb-6 text-center">👰🤵</div>
            <h2 className="text-3xl font-bold text-white mb-4 text-center">Our Wedding Day</h2>
            <p className="text-lg text-white/95 leading-relaxed">
              I dream of the day when I will marry you, my princess.
              The day when we will stand together, hand in hand, and promise to love each other
              for the rest of our lives.
              <span className="block mt-4 text-xl font-semibold text-yellow-200">
                I will be marrying you soon, Insha Allah 🤲
              </span>
              <span className="block mt-2 text-white/90">
                That day will be the happiest day of my life - the day I make you mine forever.
              </span>
            </p>
          </div>

          {/* Life Together */}
          <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 md:p-10 transform hover:scale-105 transition-all duration-300 border border-white/30 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="text-5xl mb-6 text-center">🏡</div>
            <h2 className="text-3xl font-bold text-white mb-4 text-center">Our Home Together</h2>
            <p className="text-lg text-white/95 leading-relaxed">
              I imagine us building a beautiful home filled with love, laughter, and endless happiness.
              Waking up next to you every morning, seeing your beautiful face as the first thing I see.
              Creating memories together, supporting each other's dreams, and growing old hand in hand.
            </p>
          </div>

          {/* Physical Closeness Dreams */}
          <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 md:p-10 transform hover:scale-105 transition-all duration-300 border border-white/30 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-5xl mb-6 text-center">🤗</div>
            <h2 className="text-3xl font-bold text-white mb-4 text-center">Finally Together</h2>
            <p className="text-lg text-white/95 leading-relaxed">
              I cannot wait for the day when distance no longer separates us.
              When I can finally hold you in my arms, feel your warmth against me,
              and never have to say goodbye again.
              <span className="block mt-4 text-xl font-semibold text-pink-200">
                To sleep beside you, to wake up next to you, to spend every precious moment together 💑
              </span>
            </p>
          </div>

          {/* Eternal Love */}
          <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 md:p-10 transform hover:scale-105 transition-all duration-300 border border-white/30 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <div className="text-5xl mb-6 text-center">♾️</div>
            <h2 className="text-3xl font-bold text-white mb-4 text-center">Forever & Always</h2>
            <p className="text-lg text-white/95 leading-relaxed">
              My love for you is eternal. Through every challenge, every joy, every season of life,
              I will be by your side. I promise to cherish you, protect you, and love you
              with every beat of my heart until my last breath and beyond.
              <span className="block mt-4 text-xl font-bold text-yellow-300">
                You are my forever, my always, my everything 💖
              </span>
            </p>
          </div>
        </div>

        {/* Special Promise Section */}
        <div className="bg-gradient-to-r from-pink-500/30 to-purple-600/30 backdrop-blur-xl rounded-3xl p-12 mb-12 border border-white/40 animate-glow">
          <h2 className="text-4xl font-bold text-white text-center mb-6">My Promise to You</h2>
          <div className="space-y-4 text-xl text-white/95 leading-relaxed max-w-3xl mx-auto">
            <p className="text-center">
              I promise to be your strength when you are weak, your joy when you are sad,
              your partner in all things. I will respect you, honor you, and treasure every
              moment we share together.
            </p>
            <p className="text-center text-2xl font-bold text-yellow-200 mt-6">
              You are my princess, my queen, my life 👸✨
            </p>
            <p className="text-center mt-4">
              And soon, Insha Allah, you will be my wife, and I will spend every day
              proving to you that you made the right choice in choosing me.
            </p>
          </div>
        </div>

        {/* Navigation Button */}
        <div className="text-center">
          <button
            onClick={() => navigate('/birthday')}
            className="px-12 py-5 bg-white text-orange-600 font-bold text-xl rounded-full
                     hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-500 hover:text-white
                     transition-all duration-300 shadow-2xl hover:shadow-orange-500/50
                     hover:scale-110 transform"
          >
            Happy Birthday, My Love! 🎂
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

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 30px rgba(236, 72, 153, 0.5);
          }
          50% {
            box-shadow: 0 0 60px rgba(236, 72, 153, 0.8);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }

        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default FutureDreams;
