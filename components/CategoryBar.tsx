
import React from 'react';
import { CATEGORIES_WITH_SUBS } from '../constants';
import { Category } from '../types';

interface CategoryBarProps {
  activeCategory: string;
  onSelect: (cat: Category | 'All') => void;
}

const CategoryBar: React.FC<CategoryBarProps> = ({ activeCategory, onSelect }) => {
  return (
    <div className="bg-white border-b border-gray-100 hidden sm:block">
      <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-8 py-3 whitespace-nowrap">
          <button 
            onClick={() => onSelect('All')}
            className={`text-sm font-semibold transition-colors ${activeCategory === 'All' ? 'text-[#ff6a00] border-b-2 border-[#ff6a00]' : 'text-gray-600 hover:text-gray-900'}`}
          >
            All Categories
          </button>
          {CATEGORIES_WITH_SUBS.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onSelect(cat.name)}
              className={`text-sm font-semibold transition-colors ${activeCategory === cat.name ? 'text-[#ff6a00] border-b-2 border-[#ff6a00]' : 'text-gray-600 hover:text-gray-900'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryBar;
