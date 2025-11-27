
import React, { useState, useEffect } from 'react';
import { PurchaseItem } from '../types';

interface PurchaseItemFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: PurchaseItem | Omit<PurchaseItem, 'id'>) => void;
  itemToEdit?: PurchaseItem | null;
  itemType: 'Snacks' | 'Sweets';
}

const PurchaseItemFormModal: React.FC<PurchaseItemFormModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  itemToEdit,
  itemType
}) => {
  const getTodayString = () => new Date().toISOString().split('T')[0];

  const initialFormState = {
    purchaseOrderNo: '',
    name: '',
    supplier: '',
    quantity: 0,
    unit: 'kg',
    unitPrice: 0,
    purchaseDate: getTodayString(),
    category: itemType,
  };

  const [formData, setFormData] = useState<Omit<PurchaseItem, 'id'>>(initialFormState);

  useEffect(() => {
    if (itemToEdit) {
      setFormData({
        purchaseOrderNo: itemToEdit.purchaseOrderNo,
        name: itemToEdit.name,
        supplier: itemToEdit.supplier,
        quantity: itemToEdit.quantity,
        unit: itemToEdit.unit,
        unitPrice: itemToEdit.unitPrice,
        purchaseDate: itemToEdit.purchaseDate,
        category: itemToEdit.category,
      });
    } else {
      setFormData(initialFormState);
    }
  }, [itemToEdit, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
        ...prev, 
        [name]: name === 'quantity' || name === 'unitPrice' ? parseFloat(value) || 0 : value 
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemToEdit) {
      onSave({ ...itemToEdit, ...formData });
    } else {
      onSave(formData);
    }
    onClose();
  };

  const totalPrice = formData.quantity * formData.unitPrice;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg m-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {itemToEdit ? 'Edit Purchase Item' : 'Add New Purchase Item'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="purchaseOrderNo" className="block text-sm font-medium text-gray-700">Purchase Order No</label>
            <input type="text" name="purchaseOrderNo" id="purchaseOrderNo" value={formData.purchaseOrderNo} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900" />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Item Name</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900" />
            </div>
            <div>
                <label htmlFor="supplier" className="block text-sm font-medium text-gray-700">Supplier</label>
                <input type="text" name="supplier" id="supplier" value={formData.supplier} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity</label>
              <input type="number" name="quantity" id="quantity" value={formData.quantity} onChange={handleChange} required min="0" step="any" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900" />
            </div>
            <div>
              <label htmlFor="unit" className="block text-sm font-medium text-gray-700">Unit (e.g., kg, pcs)</label>
              <input type="text" name="unit" id="unit" value={formData.unit} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="unitPrice" className="block text-sm font-medium text-gray-700">Unit Price (Tk.)</label>
              <input type="number" name="unitPrice" id="unitPrice" value={formData.unitPrice} onChange={handleChange} required min="0" step="0.01" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900" />
            </div>
             <div>
              <label htmlFor="purchaseDate" className="block text-sm font-medium text-gray-700">Purchase Date</label>
              <input type="date" name="purchaseDate" id="purchaseDate" value={formData.purchaseDate} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900" />
            </div>
          </div>
           <div>
              <label className="block text-sm font-medium text-gray-700">Total Price</label>
              <p className="mt-1 text-lg font-semibold text-gray-900 bg-gray-100 rounded-md py-2 px-3">Tk. {totalPrice.toFixed(2)}</p>
            </div>
          <div className="flex justify-end pt-4 space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 shadow">Save Purchase</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PurchaseItemFormModal;