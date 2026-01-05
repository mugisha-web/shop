
import React, { useState } from 'react';
import { X, MessageCircle, ShieldCheck, Truck, RefreshCcw, Info } from 'lucide-react';
import { Category, Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const handleWhatsApp = () => {
    if (!selectedSize) {
      alert("Please select a size first!");
      return;
    }
    const message = encodeURIComponent(`Hello, I would like to buy ${product.name} (Size: ${selectedSize}) from Igihozo.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const isShoe = product.category === Category.SHOES;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-5xl rounded-2xl overflow-hidden relative shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-gray-900 hover:bg-[#ff6a00] hover:text-white transition-all shadow-md"
        >
          <X size={24} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Section */}
          <div className="bg-gray-50 flex items-center justify-center">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-[400px] md:h-full object-cover"
            />
          </div>

          {/* Details Section */}
          <div className="p-8 md:p-12 overflow-y-auto max-h-[90vh] md:max-h-[80vh]">
            <nav className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 flex gap-2">
              <span>{product.category}</span>
              <span>/</span>
              <span>{product.subCategory}</span>
            </nav>
            
            <h2 className="text-3xl font-black text-gray-900 mb-4 leading-tight">
              {product.name}
            </h2>
            
            <div className="flex items-center gap-3 mb-6">
               <div className="flex items-baseline gap-1">
                 <span className="text-4xl font-black text-[#ff6a00]">
                   {product.price.toLocaleString()}
                 </span>
                 <span className="text-xs font-black text-[#ff6a00] uppercase">RWF</span>
               </div>
               <div className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase">
                 In Stock
               </div>
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed text-base">
              {product.description}
            </p>

            {/* Size Selection Section */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-black text-gray-900 uppercase tracking-tight">Select Size</span>
                <button className="text-[10px] font-bold text-[#ff6a00] flex items-center gap-1 hover:underline">
                  <Info size={12} /> Size Guide
                </button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 flex items-center justify-center border-2 rounded-lg text-sm font-bold transition-all ${
                      selectedSize === size
                        ? 'border-[#ff6a00] bg-[#ff6a00] text-white'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {isShoe && (
                <p className="mt-3 text-[10px] font-bold text-gray-400 uppercase">
                  Standard EU {product.subCategory}
                </p>
              )}
            </div>

            <div className="space-y-4 mb-10">
              <button 
                onClick={handleWhatsApp}
                disabled={!selectedSize}
                className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 font-black text-lg transition-all transform shadow-xl ${
                  selectedSize 
                    ? 'bg-[#25D366] text-white hover:bg-[#128C7E] hover:scale-[1.02]' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <MessageCircle size={24} />
                Buy via WhatsApp
              </button>
              {!selectedSize && (
                <p className="text-center text-[10px] text-red-500 font-bold uppercase animate-pulse">
                  Please select a size to proceed
                </p>
              )}
            </div>

            {/* Trust Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
               <div className="flex flex-col items-center text-center">
                  <ShieldCheck size={28} className="text-[#ff6a00] mb-2" />
                  <span className="text-[10px] font-black uppercase text-gray-900">Trade Assurance</span>
                  <p className="text-[9px] text-gray-500">Protection for your orders</p>
               </div>
               <div className="flex flex-col items-center text-center">
                  <Truck size={28} className="text-[#ff6a00] mb-2" />
                  <span className="text-[10px] font-black uppercase text-gray-900">Fast Shipping</span>
                  <p className="text-[9px] text-gray-500">2-3 Business Days</p>
               </div>
               <div className="flex flex-col items-center text-center">
                  <RefreshCcw size={28} className="text-[#ff6a00] mb-2" />
                  <span className="text-[10px] font-black uppercase text-gray-900">Easy Returns</span>
                  <p className="text-[9px] text-gray-500">7-day satisfaction guarantee</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
