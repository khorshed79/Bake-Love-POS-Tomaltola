import React, { useState, useMemo } from 'react';
import { Product, CartItem, SavedReceive } from '../types';
import { SearchInput } from '../components/SearchInput';
import { ProductCard } from '../components/ProductCard';
import ReceivePanel from '../components/ReceivePanel'; // New Import
import WeightInputModal from '../components/WeightInputModal';

interface Props {
  products: Product[];
  onSaveReceive: (receiveData: Omit<SavedReceive, 'id' | 'receiveNumber'>) => boolean;
  savedReceives: SavedReceive[];
  salesPoints: string[];
  onAddSalesPoint: (point: string) => void;
  sweetCategories: string[];
}

const ReceiveSweets: React.FC<Props> = ({ products, onSaveReceive, savedReceives, salesPoints, onAddSalesPoint, sweetCategories }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [receiveItems, setReceiveItems] = useState<CartItem[]>([]);
  const [receiveDate, setReceiveDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedReceivePoint, setSelectedReceivePoint] = useState<string>(salesPoints[0] || ''); // Using salesPoints for consistency

  const [isWeightModalOpen, setIsWeightModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const nameMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const categoryMatch = selectedCategory === 'All' || product.subCategory === selectedCategory;
      return nameMatch && categoryMatch;
    });
  }, [products, searchTerm, selectedCategory]);

  const allCategories = ['All', ...sweetCategories];

  const handleAddToReceive = (productToAdd: Product) => {
    setReceiveItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === productToAdd.id);
      if (existingItem) {
        // Increment by 1kg if already in receive list
        return prevItems.map(item => 
          item.product.id === productToAdd.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      // Add with a default quantity of 1kg
      return [...prevItems, { product: productToAdd, quantity: 1 }];
    });
  };
  
  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    setReceiveItems(prevItems => {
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

  const handleRemoveFromReceive = (productId: number) => {
    setReceiveItems(prevItems => prevItems.filter(item => item.product.id !== productId));
  };

  const handleClearReceive = () => {
    setReceiveItems([]);
    setReceiveDate(new Date().toISOString().split('T')[0]);
  };

  const handleSaveReceiveClick = () => {
    const totalReceivedValue = receiveItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

    const success = onSaveReceive({
      date: receiveDate,
      items: receiveItems,
      totalReceivedValue,
      salesPoint: selectedReceivePoint
    });
    
    if (success) {
      handleClearReceive();
    }
  };

  const nextReceiveId = (savedReceives.length > 0 ? Math.max(...savedReceives.map(r => r.receiveNumber || 0)) : 0) + 1;
  
  // Weight Modal Handlers
  const handleOpenWeightModal = (productId: number) => {
    const receiveItem = receiveItems.find(item => item.product.id === productId);
    if (receiveItem) {
        setEditingProduct(receiveItem.product);
        setIsWeightModalOpen(true);
    }
  };

  const handleCloseWeightModal = () => {
      setIsWeightModalOpen(false);
      setEditingProduct(null);
  };

  const handleSaveWeight = (newQuantity: number) => {
      if (editingProduct) {
          handleUpdateQuantity(editingProduct.id, newQuantity);
      }
  };


  return (
    <div className="flex flex-row h-full gap-6">
      {/* Left Column: Products */}
      <div className="w-7/12 flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <div className="p-5 border-b border-gray-200 dark:border-gray-700 space-y-4">
            <header>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Receive: Sweets</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Note: Quantities for sweets are in kilograms.</p>
            </header>
             <div className="flex items-center space-x-4">
                <div className="flex-grow max-w-lg">
                    <SearchInput 
                        value={searchTerm} 
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search sweet products..."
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
                                : 'bg-gray-100 text-gray-600 border border-gray-300 hover:bg-pink-100 hover:text-pink-700 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-600 dark:hover:text-white'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
        <div className="flex-grow overflow-y-auto p-5">
            {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToReceive} />
                ))}
            </div>
            ) : (
            <div className="text-center py-16 h-full flex flex-col justify-center">
                <h3 className="text-xl font-medium text-gray-700 dark:text-gray-300">No products found</h3>
                <p className="mt-2 text-gray-500 dark:text-gray-400">Try adjusting your search criteria.</p>
            </div>
            )}
        </div>
      </div>

      {/* Right Column: Receive Panel */}
      <div className="w-5/12">
        <ReceivePanel 
            receiveItems={receiveItems}
            date={receiveDate}
            onDateChange={setReceiveDate}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveFromReceive}
            onClearReceive={handleClearReceive}
            onSaveReceive={handleSaveReceiveClick}
            onOpenWeightModal={handleOpenWeightModal}
            nextReceiveId={nextReceiveId}
            salesPoints={salesPoints}
            selectedSalesPoint={selectedReceivePoint}
            onSalesPointChange={setSelectedReceivePoint}
            onAddSalesPoint={onAddSalesPoint}
        />
      </div>
      {isWeightModalOpen && editingProduct && (
        <WeightInputModal
            isOpen={isWeightModalOpen}
            onClose={handleCloseWeightModal}
            onSave={handleSaveWeight}
            initialQuantity={receiveItems.find(i => i.product.id === editingProduct.id)?.quantity || 0}
            productName={editingProduct.name}
        />
      )}
    </div>
  );
};

export default ReceiveSweets;