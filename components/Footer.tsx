
import React from 'react';
import { CATEGORIES_WITH_SUBS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#232f3e] text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-[#ff6a00] p-1.5 rounded-lg">
                <span className="text-white font-black text-xl tracking-tighter">I</span>
              </div>
              <span className="text-2xl font-black text-white tracking-tight">IGIHOZO</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              IGIHOZO is a leading international e-commerce platform specializing in high-quality apparel and footwear. We connect Rwandan style with global manufacturing standards.
            </p>
            <div className="flex gap-4">
              {['FB', 'IG', 'TW', 'LI'].map(s => (
                <div key={s} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#ff6a00] transition-colors cursor-pointer">
                  <span className="text-xs font-bold">{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Categories</h4>
            <ul className="space-y-3 text-gray-400">
              {CATEGORIES_WITH_SUBS.slice(0, 5).map(c => (
                <li key={c.name} className="hover:text-[#ff6a00] cursor-pointer transition-colors text-sm">{c.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Help Center</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-[#ff6a00] cursor-pointer text-sm">Delivery Rates</li>
              <li className="hover:text-[#ff6a00] cursor-pointer text-sm">Returns & Refunds</li>
              <li className="hover:text-[#ff6a00] cursor-pointer text-sm">Trade Assurance</li>
              <li className="hover:text-[#ff6a00] cursor-pointer text-sm">Size Guides</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="text-sm">Nyamirambo, Kigali, Rwanda</li>
              <li className="text-sm">josineigihozo14@gmail.com</li>
              <li className="text-sm font-bold text-white">+250 783 103 275</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium">
          <p>© 2024 IGIHOZO INTERNATIONAL TRADE CO. LTD. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
