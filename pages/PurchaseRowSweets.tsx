
import React, { useState, useMemo } from 'react';
import { PurchaseItem, PurchaseItemHandlers, Product } from '../types';
import PurchaseItemFormModal from '../components/PurchaseItemFormModal';
import { SearchInput } from '../components/SearchInput';
import PurchaseHistoryModal from '../components/PurchaseHistoryModal';

interface Props extends PurchaseItemHandlers {
  purchaseItems: PurchaseItem[];
  products: Product[];
}

const PurchaseRowSweets: React.FC<Props> = ({ purchaseItems, products, onAddItem, onUpdateItem, onDeleteItem }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<PurchaseItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedItemDetails, setSelectedItemDetails] = useState<{ name: string; supplier: string; } | null>(null);

  const filteredItems = useMemo(() => {
    const lowercasedFilter = searchTerm.toLowerCase().trim();
    return purchaseItems.filter(item => {
        const searchMatch = lowercasedFilter === '' ||
            item.purchaseOrderNo.toLowerCase().includes(lowercasedFilter) ||
            item.name.toLowerCase().includes(lowercasedFilter) ||
            item.supplier.toLowerCase().includes(lowercasedFilter) ||
            item.quantity.toString().includes(lowercasedFilter) ||
            item.unit.toLowerCase().includes(lowercasedFilter) ||
            item.unitPrice.toFixed(2).includes(lowercasedFilter) ||
            (item.quantity * item.unitPrice).toFixed(2).includes(lowercasedFilter) ||
            item.purchaseDate.includes(lowercasedFilter);

        if (!searchMatch) {
            return false;
        }

        const itemDate = item.purchaseDate.split('T')[0];
        if (startDate && itemDate < startDate) {
            return false;
        }
        if (endDate && itemDate > endDate) {
            return false;
        }

        return true;
    });
  }, [purchaseItems, searchTerm, startDate, endDate]);
  
  const handleClearFilters = () => {
    setSearchTerm('');
    setStartDate('');
    setEndDate('');
  };

  const handleOpenModalForEdit = (item: PurchaseItem) => {
    setItemToEdit(item);
    setIsModalOpen(true);
  };

  const handleOpenModalForAdd = () => {
    setItemToEdit(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setItemToEdit(null);
  };

  const handleOpenDetailsModal = (item: PurchaseItem) => {
      setSelectedItemDetails({ name: item.name, supplier: item.supplier });
      setIsDetailsModalOpen(true);
  };

  const handleCloseDetailsModal = () => {
      setIsDetailsModalOpen(false);
      setSelectedItemDetails(null);
  };

  const handleSaveItem = (itemData: PurchaseItem | Omit<PurchaseItem, 'id'>) => {
    if ('id' in itemData) {
      onUpdateItem(itemData);
    } else {
      onAddItem(itemData);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Purchase Row: Sweets</h2>
      </header>
      
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="w-full sm:w-auto max-w-xs">
              <SearchInput
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search anything..."
              />
          </div>
          <div className="flex items-center gap-2">
              <label htmlFor="startDateSweets" className="text-sm font-medium text-gray-700 dark:text-gray-300">From:</label>
              <input
                  type="date"
                  id="startDateSweets"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
          </div>
          <div className="flex items-center gap-2">
              <label htmlFor="endDateSweets" className="text-sm font-medium text-gray-700 dark:text-gray-300">To:</label>
              <input
                  type="date"
                  id="endDateSweets"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
          </div>
          <button
              onClick={handleClearFilters}
              className="bg-gray-200 text-gray-700 px-3 py-2 rounded-md shadow-sm hover:bg-gray-300 transition-colors text-sm dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500"
          >
              Clear Filters
          </button>
        </div>
        <button 
          onClick={handleOpenModalForAdd}
          className="bg-pink-600 text-white px-4 py-2 rounded-md shadow hover:bg-pink-700 transition-colors flex items-center flex-shrink-0"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Purchase
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Purchase Order No</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Item Name</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Stock Quantity</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Supplier</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Quantity</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Unit Price</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Total Price</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {filteredItems.length > 0 ? filteredItems.map(item => {
              const product = products.find(p => p.name === item.name);
              return (
              <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-700 dark:text-gray-300">{item.purchaseOrderNo}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{item.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-pink-600 dark:text-pink-400">{product ? `${product.stock.toFixed(3)} kg` : 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.supplier}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.quantity} {item.unit}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">Tk. {item.unitPrice.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300 font-semibold">Tk. {(item.quantity * item.unitPrice).toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.purchaseDate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                  <button onClick={() => handleOpenDetailsModal(item)} className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">Details</button>
                  <button onClick={() => handleOpenModalForEdit(item)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">Edit</button>
                  <button onClick={() => onDeleteItem(item.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Delete</button>
                </td>
              </tr>
            )}) : (
              <tr>
                 <td colSpan={9} className="text-center py-16 text-gray-500 dark:text-gray-400">
                    {searchTerm || startDate || endDate ? 'No purchase records match your filters.' : 'No purchase records found.'}
                 </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <PurchaseItemFormModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveItem}
        itemToEdit={itemToEdit}
        itemType="Sweets"
      />

      {isDetailsModalOpen && selectedItemDetails && (
          <PurchaseHistoryModal
              isOpen={isDetailsModalOpen}
              onClose={handleCloseDetailsModal}
              itemName={selectedItemDetails.name}
              supplierName={selectedItemDetails.supplier}
              purchaseHistory={purchaseItems.filter(p => p.name === selectedItemDetails.name && p.supplier === selectedItemDetails.supplier)}
          />
      )}
    </div>
  );
};

export default PurchaseRowSweets;