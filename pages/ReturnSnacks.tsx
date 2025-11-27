
import React, { useState, useMemo } from 'react';
import { Product, CartItem, SavedReturn } from '../types';
import { SearchInput } from '../components/SearchInput';
import { ProductCard } from '../components/ProductCard';
import ReturnPanel from '../components/ReturnPanel';

interface Props {
  products: Product[];
  onSaveReturn: (returnData: Omit<SavedReturn, 'id' | 'returnNumber'>) => boolean;
  savedReturns: SavedReturn[];
  salesPoints: string[];
  onAddSalesPoint: (point: string) => void;
  snackCategories: string[];
}

const ReturnSnacks: React.FC<Props> = ({ products, onSaveReturn, savedReturns, salesPoints, onAddSalesPoint, snackCategories }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [returnItems, setReturnItems] = useState<CartItem[]>([]);
  const [returnDate, setReturnDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedSalesPoint, setSelectedSalesPoint] = useState<string>(salesPoints[0] || '');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const nameMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const categoryMatch = selectedCategory === 'All' || product.subCategory === selectedCategory;
      return nameMatch && categoryMatch;
    });
  }, [products, searchTerm, selectedCategory]);
  
  const allCategories = ['All', ...snackCategories].sort();

  const handleAddToReturn = (productToAdd: Product) => {
    setReturnItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === productToAdd.id);
      if (existingItem) {
        return prevItems.map(item => 
          item.product.id === productToAdd.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prevItems, { product: productToAdd, quantity: 1 }];
    });
  };
  
  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    setReturnItems(prevItems => {
        if (newQuantity < 0) {
            return prevItems;
        }
        return prevItems.map(item => 
            item.product.id === productId 
                ? { ...item, quantity: newQuantity } 
                : item
        );
    });
  };

  const handleRemoveFromReturn = (productId: number) => {
    setReturnItems(prevItems => prevItems.filter(item => item.product.id !== productId));
  };

  const handleClearReturn = () => {
    setReturnItems([]);
    setReturnDate(new Date().toISOString().split('T')[0]);
  };

  const handleSaveReturn = () => {
    const totalRefund = returnItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    
    const success = onSaveReturn({
      date: returnDate,
      items: returnItems,
      totalRefund,
      salesPoint: selectedSalesPoint
    });

    if (success) {
      handleClearReturn();
    }
  };

  const nextReturnId = (savedReturns.length > 0 ? Math.max(...savedReturns.map(r => r.returnNumber || 0)) : 0) + 1;

  return (
    <div className="flex flex-row h-full gap-6">
      {/* Left Column: Products */}
      <div className="w-3/5 space-y-4 flex flex-col">
        <header>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Returns: Snacks</h2>
        </header>
        <div className="flex items-center space-x-4">
          <div className="flex-grow max-w-lg">
            <SearchInput 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                placeholder="Search snack products to return..."
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 self-center mr-2">Categories:</span>
            {allCategories.map(category => (
                <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1 text-sm font-medium rounded-full transition-colors duration-200 ${
                        selectedCategory === category
                            ? 'bg-pink-600 text-white shadow'
                            : 'bg-white text-gray-600 border border-gray-300 hover:bg-pink-100 hover:text-pink-700 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700'
                    }`}
                >
                    {category}
                </button>
            ))}
        </div>
        <div className="flex-grow overflow-y-auto pr-2">
            {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToReturn} />
                ))}
            </div>
            ) : (
            <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-lg shadow h-full flex flex-col justify-center">
                <h3 className="text-xl font-medium text-gray-700 dark:text-gray-300">No products found</h3>
                <p className="mt-2 text-gray-500 dark:text-gray-400">Try adjusting your search or filter criteria.</p>
            </div>
            )}
        </div>
      </div>

      {/* Right Column: Returns Panel */}
      <div className="w-2/5">
        <ReturnPanel 
            returnItems={returnItems}
            date={returnDate}
            onDateChange={setReturnDate}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveFromReturn}
            onClearReturn={handleClearReturn}
            onSaveReturn={handleSaveReturn}
            nextReturnId={nextReturnId}
            salesPoints={salesPoints}
            selectedSalesPoint={selectedSalesPoint}
            onSalesPointChange={setSelectedSalesPoint}
            onAddSalesPoint={onAddSalesPoint}
        />
      </div>
    </div>
  );
};

export default ReturnSnacks;
