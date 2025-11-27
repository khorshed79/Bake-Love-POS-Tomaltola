
import React, { useState, useMemo } from 'react';
import { PurchaseItem } from '../types';

interface PurchaseHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  supplierName: string;
  purchaseHistory: PurchaseItem[];
}

const PurchaseHistoryModal: React.FC<PurchaseHistoryModalProps> = ({
  isOpen,
  onClose,
  itemName,
  supplierName,
  purchaseHistory,
}) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filteredHistory = useMemo(() => {
    return purchaseHistory.filter(item => {
      const itemDate = item.purchaseDate.split('T')[0];
      if (startDate && itemDate < startDate) {
        return false;
      }
      if (endDate && itemDate > endDate) {
        return false;
      }
      return true;
    }).sort((a, b) => new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime());
  }, [purchaseHistory, startDate, endDate]);

  const handleClearFilters = () => {
    setStartDate('');
    setEndDate('');
  };
  
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-3xl m-4 max-h-[90vh] flex flex-col">
        <header className="mb-4 pb-4 border-b">
          <h2 className="text-2xl font-bold text-gray-800">
            Purchase History for: <span className="text-pink-600">{itemName}</span>
          </h2>
          <p className="text-sm text-gray-500">Supplier: {supplierName}</p>
        </header>

        <div className="flex justify-between items-center flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                    <label htmlFor="historyStartDate" className="text-sm font-medium text-gray-700">From:</label>
                    <input
                        type="date"
                        id="historyStartDate"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <label htmlFor="historyEndDate" className="text-sm font-medium text-gray-700">To:</label>
                    <input
                        type="date"
                        id="historyEndDate"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900"
                    />
                </div>
                 <button
                    onClick={handleClearFilters}
                    className="bg-gray-200 text-gray-700 px-3 py-1.5 rounded-md shadow-sm hover:bg-gray-300 transition-colors text-sm"
                >
                    Clear Filters
                </button>
            </div>
        </div>

        <div className="flex-grow overflow-y-auto">
            <div className="border rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PO No</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Price (Tk.)</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total (Tk.)</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredHistory.length > 0 ? filteredHistory.map(item => (
                            <tr key={item.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(item.purchaseDate).toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.purchaseOrderNo}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-500">{item.quantity} {item.unit}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-500">Tk. {item.unitPrice.toFixed(2)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold text-gray-800">Tk. {(item.quantity * item.unitPrice).toFixed(2)}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={5} className="text-center py-10 text-gray-500">
                                    No purchase history found for the selected criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
        
        <div className="flex justify-end pt-6 mt-auto">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 shadow">Close</button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseHistoryModal;