
import React, { useState } from 'react';
import { CartItem } from '../types';
import DatePicker from './DatePicker';
import AddSalesPointModal from './AddSalesPointModal';
import QuantityInput from './QuantityInput';

interface BillingPanelProps {
    cartItems: CartItem[];
    discount: number;
    date: string;
    onDateChange: (date: string) => void;
    onSetDiscount: (value: number) => void;
    onUpdateQuantity: (productId: number, newQuantity: number) => void;
    onRemoveItem: (productId: number) => void;
    onClearCart: () => void;
    onSaveSale: () => void;
    onOpenWeightModal?: (productId: number) => void;
    nextSaleId: number;
    salesPoints: string[];
    selectedSalesPoint: string;
    onSalesPointChange: (point: string) => void;
    onAddSalesPoint: (point: string) => void;
}

const BillingPanel: React.FC<BillingPanelProps> = ({
    cartItems,
    discount,
    date,
    onDateChange,
    onSetDiscount,
    onUpdateQuantity,
    onRemoveItem,
    onClearCart,
    onSaveSale,
    onOpenWeightModal,
    nextSaleId,
    salesPoints,
    selectedSalesPoint,
    onSalesPointChange,
    onAddSalesPoint
}) => {
    const [isAddPointModalOpen, setIsAddPointModalOpen] = useState(false);
    const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const grandTotal = subtotal - discount;
    const isSweets = cartItems.length > 0 && cartItems[0].product.category === 'Sweets';


    const handleDiscountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseFloat(e.target.value);
        onSetDiscount(isNaN(value) ? 0 : value);
    };

    const handleAddPoint = () => {
        setIsAddPointModalOpen(true);
    };

    return (
        <>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg h-full flex flex-col">
                <header className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Current Order</h3>
                        <DatePicker selectedDate={date} onDateChange={onDateChange} />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <label className="font-medium text-gray-500 dark:text-gray-400 block mb-1">Sale ID</label>
                            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-md text-gray-800 dark:text-gray-300 font-mono">
                                {nextSaleId}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="salesPoint" className="font-medium text-gray-500 dark:text-gray-400 block mb-1">Sales Point</label>
                            <div className="flex items-center">
                                <select
                                    id="salesPoint"
                                    value={selectedSalesPoint}
                                    onChange={(e) => onSalesPointChange(e.target.value)}
                                    className="flex-grow p-2 border border-gray-300 rounded-l-md shadow-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                >
                                    {salesPoints.map(point => <option key={point} value={point}>{point}</option>)}
                                </select>
                                <button onClick={handleAddPoint} className="p-2 border border-l-0 border-gray-300 rounded-r-md bg-gray-100 hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600" aria-label="Add new sales point">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Cart Items List */}
                <div className="flex-grow p-5 overflow-y-auto">
                    {cartItems.length === 0 ? (
                        <div className="text-center text-gray-500 dark:text-gray-400 pt-10">
                            <p>Click on a product to add it to the order.</p>
                        </div>
                    ) : (
                        <table className="min-w-full">
                            <thead>
                                <tr>
                                    <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Prod. Img</th>
                                    <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product Name</th>
                                    <th className="px-2 py-2 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{isSweets ? 'Weight' : 'Qty'}</th>
                                    <th className="px-2 py-2 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total</th>
                                    <th className="px-2 py-2 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {cartItems.map(item => (
                                    <tr key={item.product.id}>
                                        <td className="px-2 py-2">
                                            <img src={item.product.imageUrl} alt={item.product.name} className="w-10 h-10 rounded-md object-cover" />
                                        </td>
                                        <td className="px-2 py-2">
                                            <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate" style={{maxWidth: '120px'}}>{item.product.name}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Tk. {item.product.price.toFixed(2)} {isSweets ? '/ kg' : ''}</p>
                                        </td>
                                        <td className="px-2 py-2 align-middle">
                                            {isSweets && onOpenWeightModal ? (
                                                <div className="flex items-center justify-center space-x-1.5">
                                                    <button onClick={() => onOpenWeightModal(item.product.id)} className="text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400 p-1" aria-label="Set weight">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.096.418c-1.152 0-2.243-.433-3.08-1.197L12 14.25M3.75 4.97c-1.01.143-2.01.317-3 .52m3-.52L3.13 15.7c-.122.499.106 1.028.589 1.202a5.988 5.988 0 002.096.418c1.152 0 2.243-.433 3.08-1.197L12 14.25m-8.25 6l-2.62-10.726" />
                                                        </svg>
                                                    </button>
                                                    <button onClick={() => onUpdateQuantity(item.product.id, Math.max(0, item.quantity - 1))} className="w-5 h-5 text-lg rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500 flex items-center justify-center leading-none">-</button>
                                                    <QuantityInput
                                                        value={item.quantity}
                                                        onChange={(newVal) => onUpdateQuantity(item.product.id, newVal)}
                                                        className="w-16 text-center border border-gray-300 rounded-md shadow-sm py-1 px-1 text-sm focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                        ariaLabel="Weight in kg"
                                                    />
                                                    <button onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)} className="w-5 h-5 text-lg rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500 flex items-center justify-center leading-none">+</button>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-center space-x-1">
                                                    <button onClick={() => onUpdateQuantity(item.product.id, Math.max(0, item.quantity - 1))} className="w-5 h-5 text-xs rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500 flex items-center justify-center">-</button>
                                                    <QuantityInput
                                                        value={item.quantity}
                                                        onChange={(newVal) => onUpdateQuantity(item.product.id, newVal)}
                                                        className="w-20 text-center border border-gray-300 rounded-md shadow-sm py-1 px-1 text-sm focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                        ariaLabel="Quantity"
                                                    />
                                                    <button onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)} className="w-5 h-5 text-xs rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500 flex items-center justify-center">+</button>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-2 py-2 text-right text-sm font-semibold text-gray-700 dark:text-gray-300 align-middle">
                                            Tk. {(item.product.price * item.quantity).toFixed(2)}
                                        </td>
                                        <td className="px-2 py-2 text-center align-middle">
                                            <button onClick={() => onRemoveItem(item.product.id)} className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300" aria-label={`Remove ${item.product.name}`}>
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Summary & Actions */}
                <div className="px-5 py-4 border-t border-gray-200 dark:border-gray-700 space-y-4">
                    <div className="flex justify-between items-center text-gray-700 dark:text-gray-300">
                        <span className="font-medium">Subtotal</span>
                        <span className="font-semibold">Tk. {subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <label htmlFor="discount" className="font-medium text-gray-700 dark:text-gray-300">Discount (Tk.)</label>
                        <input 
                            type="number" 
                            id="discount" 
                            value={discount === 0 ? '' : discount}
                            onChange={handleDiscountChange}
                            placeholder="0.00"
                            className="w-24 text-right font-semibold border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold text-gray-900 dark:text-white">
                        <span>Grand Total</span>
                        <span>Tk. {grandTotal.toFixed(2)}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-2">
                        <button 
                            onClick={onSaveSale} 
                            disabled={cartItems.length === 0}
                            className="w-full px-4 py-3 bg-pink-600 text-white rounded-md font-semibold hover:bg-pink-700 shadow disabled:bg-pink-300 disabled:cursor-not-allowed"
                        >
                            Save Sale
                        </button>
                        <button 
                            onClick={onClearCart} 
                            disabled={cartItems.length === 0}
                            className="w-full px-4 py-3 bg-gray-200 text-gray-800 rounded-md font-semibold hover:bg-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 dark:disabled:bg-gray-800"
                        >
                            Clear All
                        </button>
                    </div>
                </div>
            </div>
            <AddSalesPointModal
                isOpen={isAddPointModalOpen}
                onClose={() => setIsAddPointModalOpen(false)}
                onSave={(newPoint) => {
                    onAddSalesPoint(newPoint);
                    onSalesPointChange(newPoint);
                }}
            />
        </>
    );
};

export default BillingPanel;