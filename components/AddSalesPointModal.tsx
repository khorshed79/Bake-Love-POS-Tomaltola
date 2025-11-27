import React, { useState } from 'react';

interface AddSalesPointModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newPoint: string) => void;
}

const AddSalesPointModal: React.FC<AddSalesPointModalProps> = ({ isOpen, onClose, onSave }) => {
  const [newPoint, setNewPoint] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (newPoint.trim() !== '') {
      onSave(newPoint.trim());
      setNewPoint('');
      onClose();
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" aria-modal="true" role="dialog">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-sm">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Add New Sales Point</h2>
        <div>
          <label htmlFor="sales-point-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
          <input
            type="text"
            id="sales-point-name"
            value={newPoint}
            onChange={(e) => setNewPoint(e.target.value)}
            onKeyDown={handleKeyDown}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            autoFocus
          />
        </div>
        <div className="flex justify-end pt-6 space-x-2">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500">Cancel</button>
          <button type="button" onClick={handleSave} className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 shadow">Save</button>
        </div>
      </div>
    </div>
  );
};

export default AddSalesPointModal;