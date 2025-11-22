
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Store } from './components/Store';
import { AIImageEditor } from './components/AIImageEditor';
import { AIVideoGenerator } from './components/AIVideoGenerator';
import { Landing } from './components/Landing';
import { ViewState, Product } from './types';
import { Facebook } from 'lucide-react';

// Custom TikTok Icon
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const App: React.FC = () => {
  // Initialize with Landing page
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LANDING);
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    // This function is kept for interface compatibility but functionality is moved to direct WhatsApp contact in Store component
    setCart([...cart, product]);
  };

  // Render the Landing page independently without Navbar/Footer
  if (currentView === ViewState.LANDING) {
    return <Landing onEnter={() => setCurrentView(ViewState.STORE)} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case ViewState.STORE:
        return <Store addToCart={addToCart} />;
      case ViewState.EDITOR:
        return <AIImageEditor />;
      case ViewState.VIDEO:
        return <AIVideoGenerator />;
      default:
        return <Store addToCart={addToCart} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-arabic">
      <Navbar 
        currentView={currentView} 
        setView={setCurrentView} 
        cartCount={cart.length} 
      />
      <main className="flex-grow">
        {renderContent()}
      </main>
      
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white text-lg font-bold mb-4">مطحن الياسمين</h3>
              <p className="text-sm leading-relaxed mb-4">
                مطحن الياسمين للبن والشوكولاته. نقدم لكم أجود أنواع البن المحمص والشكولاتة الفاخرة.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://www.facebook.com/share/1GH9BkGwbX/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-stone-400 hover:text-blue-500 transition-colors"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a 
                  href="https://www.tiktok.com/@user5441888033981?_r=1&_t=ZN-91c81oACGN4" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  <TikTokIcon className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-white text-lg font-bold mb-4">تواصل معنا</h3>
              <ul className="space-y-2 text-sm">
                <li>ليبيا/طرابلس- تاجوراء الطريق الجديدة بالقرب من مسجد الحومة</li>
                <li>kurancomertolan@gmail.com</li>
                <li dir="ltr" className="text-right">+218 91 813 2996</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white text-lg font-bold mb-4">روابط سريعة</h3>
              <ul className="space-y-2 text-sm">
                <li className="cursor-pointer hover:text-white">من نحن</li>
                <li className="cursor-pointer hover:text-white">موقعنا</li>
                <li className="cursor-pointer hover:text-white">سياسة الخصوصية</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-stone-800 text-center text-xs">
            &copy; {new Date().getFullYear()} مطحن الياسمين للبن والشوكولاته. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
