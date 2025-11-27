
import React from 'react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

interface PageLayoutProps {
  title: string;
  products: Product[];
  children?: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ title, products, children }) => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
      </header>
      
      {children}
      
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-lg shadow">
            <h3 className="text-xl font-medium text-gray-700">No products found</h3>
            <p className="mt-2 text-gray-500">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
};

export default PageLayout;
