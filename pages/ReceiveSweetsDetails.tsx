import React, { useState, useMemo, useEffect } from 'react';
import { SavedReceive } from '../types';
import { SearchInput } from '../components/SearchInput';
import PrintHeaderModal from '../components/PrintHeaderModal';
import PrintHeader from '../components/PrintHeader';


interface Props {
  receives: SavedReceive[];
  onUpdateItem: (receiveId: string, productId: number, updates: { quantity?: number; date?: string; salesPoint?: string }) => void;
  onDeleteItem: (receiveId: string, productId: number) => void;
  salesPoints: string[];
}

interface EditingState {
  receiveId: string;
  productId: number;
  date: string;
  salesPoint: string;
  quantity: number | string;
}

const ReceiveSweetsDetails: React.FC<Props> = ({ receives, onUpdateItem, onDeleteItem, salesPoints }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [editingItem, setEditingItem] = useState<EditingState | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const ITEMS_PER_PAGE = 15;

  const flattenedReceives = useMemo(() => {
    return receives.flatMap(receive => 
      receive.items.map(item => ({
        receiveId: receive.id,
        date: receive.date,
        salesPoint: receive.salesPoint, // Using salesPoint as 'receivePoint' for consistency
        product: item.product,
        quantity: item.quantity,
        total: item.product.price * item.quantity
      }))
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [receives]);

  const filteredItems = useMemo(() => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();
    return flattenedReceives.filter(item => {
      // Filter by date range first
      const itemDateOnly = item.date.split('T')[0];
      if (startDate && itemDateOnly < startDate) return false;
      if (endDate && itemDateOnly > endDate) return false;

      // Then filter by search term on product name or receive point
      if (!lowercasedSearchTerm) return true;
      
      const nameMatch = item.product.name.toLowerCase().includes(lowercasedSearchTerm);
      const salesPointMatch = item.salesPoint.toLowerCase().includes(lowercasedSearchTerm);
      
      return nameMatch || salesPointMatch;
    });
  }, [flattenedReceives, searchTerm, startDate, endDate]);
  
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredItems]);

  const { paginatedItems, totalPages, totalQuantity, grandTotal } = useMemo(() => {
    const totalFilteredItems = filteredItems.length;
    const calculatedTotalPages = Math.ceil(totalFilteredItems / ITEMS_PER_PAGE) || 1;
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentPaginatedItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const calculatedTotalQuantity = filteredItems.reduce((sum, item) => sum + item.quantity, 0);
    const calculatedGrandTotal = filteredItems.reduce((sum, item) => sum + item.total, 0);

    return { 
      paginatedItems: currentPaginatedItems, 
      totalPages: calculatedTotalPages, 
      totalQuantity: calculatedTotalQuantity, 
      grandTotal: calculatedGrandTotal 
    };
  }, [filteredItems, currentPage]);

  const handleEditClick = (item: { receiveId: string; product: any; quantity: number; date: string; salesPoint: string }) => {
    setEditingItem({
      receiveId: item.receiveId,
      productId: item.product.id,
      date: item.date.split('T')[0],
      salesPoint: item.salesPoint,
      quantity: item.quantity,
    });
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
  };

  const handleEditorChange = (field: keyof EditingState, value: string | number) => {
    if (editingItem) {
        setEditingItem({ ...editingItem, [field]: value });
    }
  };

  const handleSaveEdit = () => {
    if (!editingItem) return;

    const originalItem = flattenedReceives.find(i => 
        i.receiveId === editingItem.receiveId && i.product.id === editingItem.productId
    );
    if (!originalItem) {
        handleCancelEdit();
        return;
    }
    
    const finalQuantity = Number(editingItem.quantity);
    if (finalQuantity <= 0) {
        onDeleteItem(editingItem.receiveId, editingItem.productId);
        handleCancelEdit();
        return;
    }

    const updates: { quantity?: number; date?: string; salesPoint?: string } = {};

    if (finalQuantity !== originalItem.quantity) {
        updates.quantity = finalQuantity;
    }
    if (editingItem.date !== originalItem.date.split('T')[0]) {
        updates.date = editingItem.date;
    }
    if (editingItem.salesPoint !== originalItem.salesPoint) { // Using salesPoint as 'receivePoint'
        updates.salesPoint = editingItem.salesPoint;
    }

    if (Object.keys(updates).length > 0) {
        onUpdateItem(editingItem.receiveId, editingItem.productId, updates);
    }
    
    handleCancelEdit();
  };
  
  const handleDeleteClick = (receiveId: string, productId: number) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
        onDeleteItem(receiveId, productId);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setStartDate('');
    setEndDate('');
  };

  const handleExportCSV = () => {
    const dataToExport = filteredItems;
    if (dataToExport.length === 0) {
      alert("No data to export for the current selection.");
      return;
    }

    const headers = ["Date", "Product Name", "Quantity (kg)", "Price per kg", "Total Received Value", "Receive Point"];
    const csvRows = [
      headers.join(','),
      ...dataToExport.map(item => [
        item.date,
        `"${item.product.name.replace(/"/g, '""')}"`,
        item.quantity.toFixed(3), // Sweets quantities are in KG, use 3 decimal places
        item.product.price.toFixed(2),
        item.total.toFixed(2),
        `"${item.salesPoint.replace(/"/g, '""')}"` // Using salesPoint as 'receivePoint'
      ].join(','))
    ];

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    const dateStr = new Date().toISOString().split('T')[0];
    const fileName = `receive_details_sweets_${startDate || 'start'}_to_${endDate || dateStr}.csv`;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="h-full flex flex-col">
      <header className="no-print flex-shrink-0 flex justify-between items-start flex-wrap gap-4 pb-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Receive Details: Sweets</h2>
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-end">
            <div className="flex items-center gap-2">
                <label htmlFor="receiveStartDateSweets" className="text-sm font-medium text-gray-700 dark:text-gray-300">From:</label>
                <input
                    type="date"
                    id="receiveStartDateSweets"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
            </div>
            <div className="flex items-center gap-2">
                <label htmlFor="receiveEndDateSweets" className="text-sm font-medium text-gray-700 dark:text-gray-300">To:</label>
                <input
                    type="date"
                    id="receiveEndDateSweets"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
            </div>
            <div className="w-full sm:w-auto max-w-xs">
                <SearchInput 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by product or receive point..."
                />
            </div>
             <button
                onClick={handleClearFilters}
                className="bg-gray-200 text-gray-700 px-3 py-2 rounded-md shadow-sm hover:bg-gray-300 transition-colors text-sm dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500"
            >
                Clear
            </button>
            <button onClick={handleExportCSV} className="bg-blue-600 text-white px-3 py-2 rounded-md shadow hover:bg-blue-700 transition-colors text-sm">
                Export CSV
            </button>
            <button onClick={() => setIsPrintModalOpen(true)} className="bg-gray-600 text-white px-3 py-2 rounded-md shadow hover:bg-gray-700 transition-colors text-sm">
                Print
            </button>
        </div>
      </header>

      <div className="printable-area flex-grow flex flex-col overflow-hidden">
        <PrintHeader />
        {filteredItems.length > 0 ? (
            <div className="flex-grow overflow-auto bg-white dark:bg-gray-800 shadow-md rounded-lg">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
                        <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Sl</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Prod. Image</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Product Name</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Qty (kg)</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Total Received Value</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Receive Point</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider no-print">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {paginatedItems.map((item, index) => {
                        const isEditing = editingItem?.receiveId === item.receiveId && editingItem?.productId === item.product.id;
                        return (
                            <tr key={`${item.receiveId}-${item.product.id}`} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                {isEditing ? (
                                    <input
                                        type="date"
                                        value={editingItem.date}
                                        onChange={(e) => handleEditorChange('date', e.target.value)}
                                        className="border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                                    />
                                    ) : (
                                    new Date(item.date).toLocaleDateString()
                                )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <img className="h-10 w-10 rounded-full object-cover" src={item.product.imageUrl} alt={item.product.name} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                {item.product.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                                {isEditing ? (
                                <input 
                                    type="number"
                                    step="0.001"
                                    value={editingItem.quantity}
                                    onChange={(e) => handleEditorChange('quantity', e.target.value === '' ? '' : Number(e.target.value))}
                                    className="w-20 text-center border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                                    autoFocus
                                />
                                ) : (
                                <span className="text-gray-800 dark:text-gray-300">{item.quantity.toFixed(3)}</span>
                                )}
                            </td>
                            {/* FIX: Replaced incorrect '$' currency symbol with 'Tk. '. */}
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-500 dark:text-gray-400">Tk. {item.total.toFixed(2)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                {isEditing ? (
                                    <select
                                        value={editingItem.salesPoint}
                                        onChange={(e) => handleEditorChange('salesPoint', e.target.value)}
                                        className="border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                                    >
                                        {salesPoints.map(point => <option key={point} value={point}>{point}</option>)}
                                    </select>
                                ) : (
                                    item.salesPoint
                                )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2 no-print">
                                {isEditing ? (
                                <>
                                    <button onClick={handleSaveEdit} className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">Save</button>
                                    <button onClick={handleCancelEdit} className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">Cancel</button>
                                </>
                                ) : (
                                <>
                                    <button onClick={() => handleEditClick(item)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">Edit</button>
                                    <button onClick={() => handleDeleteClick(item.receiveId, item.product.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Delete</button>
                                </>
                                )}
                            </td>
                            </tr>
                        )
                        })}
                    </tbody>
                    <tfoot className="bg-white dark:bg-gray-800 sticky bottom-0 z-10 border-t dark:border-gray-700">
                        <tr>
                            <td colSpan={4} className="px-6 py-4 text-right font-semibold text-gray-700 dark:text-gray-300">
                                Totals:
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-semibold text-pink-600">
                                {totalQuantity.toFixed(3)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold text-pink-600">
                                {/* FIX: Replaced incorrect '$' currency symbol with 'Tk. '. */}
                                Tk. {grandTotal.toFixed(2)}
                            </td>
                            <td colSpan={2} className="px-6 py-4 no-print">
                                <div className="flex items-center justify-end gap-2">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        Page {currentPage} of {totalPages}
                                    </span>
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                        disabled={currentPage === 1}
                                        className="px-3 py-1 text-sm bg-gray-200 text-gray-700 rounded-md shadow-sm hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500 dark:disabled:bg-gray-700"
                                    >
                                        Previous
                                    </button>
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                        disabled={currentPage === totalPages}
                                        className="px-3 py-1 text-sm bg-gray-200 text-gray-700 rounded-md shadow-sm hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500 dark:disabled:bg-gray-700"
                                    >
                                        Next
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        ) : (
            <div className="flex-grow flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg shadow-md">
                <p className="text-center text-gray-500 dark:text-gray-400">No receive records found for the selected criteria.</p>
            </div>
        )}
      </div>
      <PrintHeaderModal 
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
      />
    </div>
  );
};

export default ReceiveSweetsDetails;
