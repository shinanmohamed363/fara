import React from 'react';
import { useNavigate } from 'react-router-dom';

function LoveLetter() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 via-red-400 to-purple-600 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Romantic Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="text-6xl mb-4">💌</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            From My Heart to Yours
          </h1>
          <p className="text-xl text-pink-100">My deepest feelings for you, my love</p>
        </div>

        {/* Love Letter Content */}
        <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 md:p-16 shadow-2xl border border-white/30 animate-scale-in">
          <div className="space-y-8 text-white text-lg md:text-xl leading-relaxed">
            <p className="text-2xl font-semibold text-yellow-200">
              My Dearest Fara,
            </p>

            <p>
              Words cannot fully capture what you mean to me, but I will try with every fiber of my being
              to express the love that fills my heart when I think of you.
            </p>

            <p className="text-xl font-semibold text-pink-200 italic">
              "I need to see you, touch your hand, feel the warmth of your body..."
            </p>

            <p>
              Every day without you feels incomplete. I dream of the moment when I can finally
              hold your hand, look into your beautiful eyes, and tell you face to face how deeply I love you.
              I want to feel your warmth, your embrace, the beating of your heart close to mine.
            </p>

            <p className="text-xl font-semibold text-yellow-300">
              I want to sleep on your lap and see your face, my love 💕
            </p>

            <p>
              That image fills my dreams - resting peacefully in your presence,
              feeling your gentle touch, knowing I'm exactly where I belong.
              Your face is the most beautiful sight in this world to me.
              Your smile lights up my darkest days. Your voice is the sweetest melody I've ever heard.
            </p>

            <p className="text-2xl font-bold text-center text-white bg-gradient-to-r from-pink-500/30 to-purple-500/30 rounded-2xl py-4 px-6">
              You are my second mom - and you know what that means 🤱💖
            </p>

            <p>
              It means you are my protector, my guide, my comfort in times of need.
              You care for me with a love so pure and selfless that it brings tears to my eyes.
              You've nurtured my dreams, supported my journey, and loved me unconditionally.
            </p>

            <p>
              When I'm with you, even in our messages, I feel safe. I feel understood. I feel loved
              in a way that makes me whole. You've shown me what true love really is -
              patient, kind, supportive, and endless.
            </p>

            <div className="border-l-4 border-pink-300 pl-6 my-8">
              <p className="text-2xl font-bold text-yellow-200">
                I know how much you love me, my princess 👸
              </p>
              <p className="mt-4">
                And I want you to know that my love for you is infinite, eternal, and grows stronger with each passing day.
                You are not just my girlfriend - you are my best friend, my confidant, my soulmate,
                my everything. You complete me in ways I never knew possible.
              </p>
            </div>

            <p className="text-center text-2xl font-bold text-white">
              Every moment with you is a blessing 🙏✨
            </p>

            <p className="text-right mt-12">
              <span className="block text-2xl font-semibold text-yellow-200">Forever yours,</span>
              <span className="block text-3xl font-bold text-white mt-2">Shinan 💝</span>
            </p>
          </div>
        </div>

        {/* Navigation Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => navigate('/future')}
            className="px-10 py-4 bg-white text-pink-600 font-bold text-lg rounded-full
                     hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 hover:text-white
                     transition-all duration-300 shadow-2xl hover:shadow-yellow-500/50
                     hover:scale-105 transform"
          >
            Our Beautiful Future Together 💍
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

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}

export default LoveLetter;
