
import React from 'react';
import { ShoppingBag, Coffee, Wand2, Video, Menu } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, cartCount }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: ViewState.STORE, label: 'المتجر', icon: Coffee },
    { id: ViewState.EDITOR, label: 'محرر الصور الذكي', icon: Wand2 },
    { id: ViewState.VIDEO, label: 'فيديو (Veo)', icon: Video },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-stone-900 text-stone-100 shadow-xl border-b border-stone-800 font-arabic">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 space-x-reverse cursor-pointer group" onClick={() => setView(ViewState.STORE)}>
             {/* Small Logo Placeholder - Replace src with your actual logo */}
             <div className="relative">
                <div className="absolute inset-0 bg-amber-500 blur-md opacity-20 rounded-full group-hover:opacity-40 transition-opacity"></div>
                <img 
                    src="https://image.pollinations.ai/prompt/vector%20logo%20design%20beige%20square%20rounded%20corners%20brown%20circle%20coffee%20cup%20icon%20minimalist?width=100&height=100&nologo=true" 
                    alt="Logo" 
                    className="relative h-12 w-12 rounded-lg object-contain group-hover:scale-105 transition-transform"
                />
             </div>
            <div>
              <span className="text-2xl font-bold tracking-wide block leading-none text-amber-500 group-hover:text-amber-400 transition-colors">مطحن الياسمين</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-4 space-x-reverse">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  currentView === item.id
                    ? 'bg-stone-800 text-amber-500'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <item.icon className="h-4 w-4 ml-2" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Cart & Mobile Menu Button */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="relative p-2 text-stone-300 hover:text-white cursor-pointer">
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-stone-900 bg-amber-500 rounded-full transform translate-x-1/2 -translate-y-1/2">
                  {cartCount}
                </span>
              )}
            </div>
            <button
              className="md:hidden p-2 rounded-md text-stone-400 hover:text-white hover:bg-stone-800"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-900 border-t border-stone-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center px-3 py-2 rounded-md text-lg font-medium ${
                  currentView === item.id
                    ? 'bg-stone-800 text-amber-500'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <item.icon className="h-5 w-5 ml-2" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
