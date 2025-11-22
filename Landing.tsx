
import React from 'react';
import { ArrowLeft, Facebook } from 'lucide-react';

interface LandingProps {
  onEnter: () => void;
}

// Custom TikTok Icon Component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export const Landing: React.FC<LandingProps> = ({ onEnter }) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden font-arabic bg-stone-900 flex flex-col items-center justify-center text-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://image.pollinations.ai/prompt/luxury%20arabic%20coffee%20setup%20with%20golden%20dallah%20and%20dates%20cinematic%20lighting%20dark%20moody?width=1920&height=1080&nologo=true" 
          alt="Coffee Background" 
          className="w-full h-full object-cover opacity-50 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-stone-900/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Logo Section */}
        <div className="mb-8 relative group">
            <div className="absolute inset-0 bg-amber-500 blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 rounded-full"></div>
            <img 
                /* Replace this URL with your actual logo file path, e.g., "/logo.png" */
                src="https://image.pollinations.ai/prompt/vector%20logo%20design%20beige%20square%20rounded%20corners%20brown%20circle%20coffee%20cup%20icon%20minimalist?width=400&height=400&nologo=true"
                alt="شعار مطحن الياسمين"
                className="relative w-48 h-48 md:w-56 md:h-56 object-contain drop-shadow-2xl rounded-2xl transform hover:scale-105 transition-transform duration-500"
            />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-wide drop-shadow-lg">
          مطحن الياسمين
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-amber-400 font-medium mb-10 tracking-wider">
          للبن والشوكولاته
        </h2>

        <p className="text-stone-200 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8 opacity-90 font-light">
          نأخذكم في رحلة لعالم المذاق الأصيل. من أجود مزارع البن العالمية إلى فنجانكم مباشرة.
        </p>

        <div className="flex flex-col items-center gap-6 w-full">
            <button 
              onClick={onEnter}
              className="group relative inline-flex items-center px-12 py-4 text-lg font-bold text-stone-900 bg-amber-500 rounded-full overflow-hidden transition-all hover:bg-amber-400 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-500/30 shadow-[0_0_40px_-10px_rgba(245,158,11,0.6)]"
            >
              <span className="relative z-10 flex items-center gap-3">
                تفضل بالدخول
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
              </span>
            </button>
            
            {/* Social Media Links */}
            <div className="flex items-center justify-center gap-4 mt-4 animate-fade-in-up">
              <a 
                href="https://www.facebook.com/share/1GH9BkGwbX/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2 bg-[#1877F2] text-white rounded-full hover:bg-[#1865cc] transition-colors shadow-lg"
              >
                <Facebook className="w-5 h-5" />
                <span>تابعنا على فيسبوك</span>
              </a>
              <a 
                href="https://www.tiktok.com/@user5441888033981?_r=1&_t=ZN-91c81oACGN4" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded-full hover:bg-gray-900 transition-colors shadow-lg border border-stone-700"
              >
                <TikTokIcon className="w-5 h-5" />
                <span>تابعنا على تيك توك</span>
              </a>
            </div>

            <div className="flex flex-col items-center space-y-1 text-stone-400 text-sm pt-4">
              <p>ليبيا - طرابلس</p>
              <p>تاجوراء - الطريق الجديدة - بالقرب من مسجد الحومة</p>
            </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-stone-900 to-transparent pointer-events-none"></div>
    </div>
  );
};
