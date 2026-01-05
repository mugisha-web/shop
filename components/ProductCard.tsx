
import React from 'react';
import { MessageCircle, ExternalLink } from 'lucide-react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductCardProps {
  product: Product;
  onClick: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = encodeURIComponent(`Hello, I would like to buy ${product.name} from Igihozo.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div 
      onClick={() => onClick(product)}
      className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-2xl hover:border-[#ff6a00]/30 transition-all duration-300 cursor-pointer flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.isNewArrival && (
          <span className="absolute top-3 left-3 bg-[#ff6a00] text-white text-[10px] font-black uppercase px-2 py-1 rounded shadow-lg">
            New Arrival
          </span>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
          {product.category}
        </span>
        <h3 className="font-bold text-gray-900 text-sm line-clamp-2 mb-2 group-hover:text-[#ff6a00] transition-colors">
          {product.name}
        </h3>
        
        <div className="mt-auto flex flex-col gap-3">
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-black text-[#ff6a00]">
              {product.price.toLocaleString()}
            </span>
            <span className="text-[10px] font-bold text-[#ff6a00]">RWF</span>
          </div>
          
          <button 
            onClick={handleWhatsApp}
            className="w-full py-2.5 bg-[#25D366] text-white rounded-lg flex items-center justify-center gap-2 font-bold text-xs hover:bg-[#128C7E] transition-colors shadow-sm"
          >
            <MessageCircle size={16} />
            Buy via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
