
import React, { useState } from 'react';
import { Search, ShoppingCart, Menu, X, Phone } from 'lucide-react';

interface HeaderProps {
  onSearch: (query: string) => void;
  onOpenMobileMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onOpenMobileMenu }) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="bg-[#ff6a00] text-white text-xs py-1.5 px-4 text-center font-medium">
        FREE SHIPPING ON ORDERS OVER 150,000 RWF! WORLDWIDE EXPORT READY.
      </div>
      <div className="max-w-7xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.hash = '#'}>
          <div className="bg-[#ff6a00] p-1.5 rounded-lg">
             <span className="text-white font-black text-xl tracking-tighter">I</span>
          </div>
          <span className="text-2xl font-black text-gray-900 tracking-tight">IGIHOZO</span>
        </div>

        {/* Search Bar - Hidden on Mobile */}
        <form onSubmit={handleSubmit} className="hidden md:flex flex-1 max-w-2xl relative">
          <input
            type="text"
            placeholder="What are you looking for..."
            className="w-full pl-4 pr-12 py-2.5 border-2 border-[#ff6a00] rounded-l-full focus:outline-none focus:ring-0"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button type="submit" className="bg-[#ff6a00] text-white px-8 py-2.5 rounded-r-full hover:bg-[#e65f00] transition-colors font-semibold">
            Search
          </button>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden lg:flex flex-col items-end">
             <span className="text-[10px] text-gray-500 uppercase font-bold">Inquiries</span>
             <a href="tel:+250783103275" className="text-sm font-bold text-gray-900 hover:text-[#ff6a00] flex items-center gap-1">
               <Phone size={14} /> +250 783 103 275
             </a>
          </div>
          
          <div className="md:hidden">
            <button onClick={onOpenMobileMenu} className="p-2 text-gray-700">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
