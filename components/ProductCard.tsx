
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const stockColor = product.stock > 20 ? 'text-green-600 dark:text-green-300' : 'text-yellow-600 dark:text-yellow-300';
  const stockBgColor = product.stock > 20 ? 'bg-green-100 dark:bg-green-900/50' : 'bg-yellow-100 dark:bg-yellow-900/50';

  const cardClasses = onAddToCart 
    ? "cursor-pointer transform hover:-translate-y-1 hover:shadow-xl" 
    : "";

  return (
    <div 
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-all duration-300 ${cardClasses}`}
      onClick={onAddToCart ? () => onAddToCart(product) : undefined}
      role={onAddToCart ? "button" : undefined}
      tabIndex={onAddToCart ? 0 : -1}
      onKeyDown={onAddToCart ? (e) => (e.key === 'Enter' || e.key === ' ') && onAddToCart(product) : undefined}
    >
      <div className="relative">
        <img className="h-20 w-full object-cover" src={product.imageUrl} alt={product.name} />
         <span className="absolute top-1 right-1 bg-black bg-opacity-50 text-white text-[10px] px-1.5 py-0.5 rounded-full font-mono">
            ID: {product.id}
        </span>
      </div>
      <div className="p-1.5">
        <h3 className="text-xs font-semibold text-gray-800 dark:text-gray-100 truncate">{product.name}</h3>
        <p className="text-gray-500 dark:text-gray-400 text-[11px] mt-1">{product.subCategory}</p>
        <div className="mt-2 flex justify-between items-center">
          <p className="text-sm font-bold text-pink-600">Tk. {product.price.toFixed(2)}</p>
          <span className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${stockBgColor} ${stockColor}`}>
            {product.stock}
          </span>
        </div>
      </div>
    </div>
  );
};