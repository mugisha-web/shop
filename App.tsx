
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import Hero from './components/Hero';
import Footer from './components/Footer';
import { products } from './data/products';
import { Category, Product, FilterState } from './types';
import { TRUST_BADGES } from './constants';
// Added missing 'X' icon import
import { ChevronRight, Filter, SortAsc, LayoutGrid, List, X } from 'lucide-react';

const App: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    category: 'All',
    minPrice: 0,
    maxPrice: 200000
  });
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(filters.searchQuery.toLowerCase());
      const matchesCategory = filters.category === 'All' || p.category === filters.category;
      const matchesPrice = p.price >= filters.minPrice && p.price <= filters.maxPrice;
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [filters]);

  const featuredProducts = products.filter(p => p.isFeatured);
  const newArrivals = products.filter(p => p.isNewArrival);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#ff6a00] selection:text-white">
      <Header 
        onSearch={(q) => setFilters(prev => ({ ...prev, searchQuery: q }))}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />
      
      <CategoryBar 
        activeCategory={filters.category}
        onSelect={(cat) => setFilters(prev => ({ ...prev, category: cat }))}
      />

      <main className="flex-1">
        {/* Only show Hero if no active filtering */}
        {filters.category === 'All' && filters.searchQuery === '' && (
          <>
            <Hero />
            
            {/* Trust Badges */}
            <div className="bg-white border-b border-gray-100 py-10 shadow-sm relative z-20">
              <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {TRUST_BADGES.map((badge, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                      <span className="text-3xl">{badge.icon}</span>
                      <div>
                        <h4 className="font-black text-sm text-gray-900 uppercase tracking-tighter">{badge.title}</h4>
                        <p className="text-[11px] text-gray-500 font-medium">{badge.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Featured Section */}
            <section className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">FEATURED COLLECTIONS</h2>
                    <div className="h-1.5 w-24 bg-[#ff6a00] mt-2 rounded-full"></div>
                  </div>
                  <button className="text-[#ff6a00] font-bold text-sm flex items-center gap-1 hover:translate-x-1 transition-transform">
                    View All <ChevronRight size={18} />
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                  {featuredProducts.map(p => (
                    <ProductCard key={p.id} product={p} onClick={setSelectedProduct} />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Product Listing Area */}
        <section id="catalog" className={`py-12 ${filters.category !== 'All' || filters.searchQuery !== '' ? 'bg-gray-50' : 'bg-[#f4f7f6]'}`}>
          <div className="max-w-7xl mx-auto px-4">
            
            {/* Header Controls for Listing */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-200">
               <div className="flex items-center gap-3">
                 <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase">
                   {filters.category === 'All' ? 'Our Catalog' : filters.category}
                 </h2>
                 <span className="bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold">
                   {filteredProducts.length} PRODUCTS
                 </span>
               </div>
               
               <div className="flex items-center gap-2">
                 <button className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg text-xs font-bold text-gray-700 hover:border-[#ff6a00] transition-colors">
                    <Filter size={14} /> Filter
                 </button>
                 <button className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg text-xs font-bold text-gray-700 hover:border-[#ff6a00] transition-colors">
                    <SortAsc size={14} /> Sort By
                 </button>
                 <div className="h-8 w-px bg-gray-300 mx-2"></div>
                 <div className="flex bg-gray-200 rounded-lg p-1">
                    <button className="p-1.5 bg-white shadow rounded text-[#ff6a00]"><LayoutGrid size={16}/></button>
                    <button className="p-1.5 text-gray-500"><List size={16}/></button>
                 </div>
               </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredProducts.map(p => (
                  <ProductCard key={p.id} product={p} onClick={setSelectedProduct} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No matching products found</h3>
                <p className="text-gray-500 mb-8">Try adjusting your filters or search terms.</p>
                <button 
                  onClick={() => setFilters({ searchQuery: '', category: 'All', minPrice: 0, maxPrice: 200000 })}
                  className="bg-[#ff6a00] text-white px-8 py-3 rounded-lg font-bold"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </section>
        
        {/* Wholesale Promotion Section */}
        <section className="bg-white py-20 border-t border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff6a00]/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
             <span className="text-[#ff6a00] font-black text-xs uppercase tracking-widest mb-4 block">B2B Solutions</span>
             <h2 className="text-4xl font-black text-gray-900 mb-6">Bulk Orders & Custom Manufacturing</h2>
             <p className="text-gray-500 max-w-2xl mx-auto text-lg mb-10 leading-relaxed">
               Are you a business owner in Rwanda looking for high-quality stock? We offer competitive wholesale pricing for bulk purchases of clothing and footwear.
             </p>
             <button className="inline-flex items-center gap-3 px-10 py-4 bg-gray-900 text-white rounded-xl font-black hover:bg-black transition-all transform hover:scale-105 shadow-2xl">
               Contact Wholesale Dept.
               <ChevronRight size={20} />
             </button>
          </div>
        </section>
      </main>

      <Footer />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}

      {/* Mobile Search Overlay (Simplified) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col p-6 animate-in slide-in-from-right duration-300">
          <div className="flex items-center justify-between mb-8">
            <span className="text-xl font-black italic">IGIHOZO</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2"><X size={32} /></button>
          </div>
          <div className="space-y-6">
            <div className="font-black text-xs text-gray-400 uppercase tracking-widest">Navigation</div>
            <ul className="space-y-4 text-xl font-bold">
              {['Home', 'Men', 'Women', 'Kids', 'Shoes', 'About Us', 'Contact'].map(item => (
                <li key={item} className="hover:text-[#ff6a00] cursor-pointer" onClick={() => setIsMobileMenuOpen(false)}>
                  {item}
                </li>
              ))}
            </ul>
            <div className="pt-8 border-t border-gray-100">
              <button className="w-full py-4 bg-[#ff6a00] text-white rounded-xl font-black text-lg">
                View Trade Assurance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
