import React, { useState, useEffect, useMemo, useRef } from 'react';

// Persist custom inputs in localStorage
const useCustomInputs = () => {
  const [customInputs, setCustomInputs] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('sweetWeightCustomInputs');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load custom inputs from localStorage", e);
      return [];
    }
  });

  const addCustomInput = (value: number) => {
    // Only add if it's not a preset and not already saved
    const presets = [0.25, 0.5, 1.0, 1.5, 2.0];
    if (value > 0 && !presets.includes(value) && !customInputs.includes(value)) {
      const newInputs = [value, ...customInputs].slice(0, 5); // Keep last 5
      setCustomInputs(newInputs);
      localStorage.setItem('sweetWeightCustomInputs', JSON.stringify(newInputs));
    }
  };

  return { customInputs, addCustomInput };
};


interface WeightInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (quantity: number) => void;
  initialQuantity: number;
  productName: string;
}

const WeightInputModal: React.FC<WeightInputModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialQuantity,
  productName,
}) => {
  const [kg, setKg] = useState(() => Math.floor(initialQuantity) || 1);
  const [g, setG] = useState(() => Math.round((initialQuantity % 1) * 1000) || 0);
  const { customInputs, addCustomInput } = useCustomInputs();

  const [isKgListVisible, setIsKgListVisible] = useState(false);
  const [isGramListVisible, setIsGramListVisible] = useState(false);
  
  const kgWrapperRef = useRef<HTMLDivElement>(null);
  const gramWrapperRef = useRef<HTMLDivElement>(null);

  // Reset state when modal opens with new initial quantity
  useEffect(() => {
    if (isOpen) {
        const initialKg = Math.floor(initialQuantity);
        const initialG = Math.round((initialQuantity % 1) * 1000);
        
        // Default to 1kg if initial quantity is 0
        setKg(initialQuantity > 0 ? initialKg : 1);
        setG(initialQuantity > 0 ? initialG : 0);
    }
  }, [isOpen, initialQuantity]);
  
  // Close suggestion lists on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (kgWrapperRef.current && !kgWrapperRef.current.contains(event.target as Node)) {
        setIsKgListVisible(false);
      }
      if (gramWrapperRef.current && !gramWrapperRef.current.contains(event.target as Node)) {
        setIsGramListVisible(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  const totalQuantity = useMemo(() => {
    return (kg || 0) + ((g || 0) / 1000);
  }, [kg, g]);

  if (!isOpen) return null;

  const handleKgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKg(parseInt(e.target.value, 10) || 0);
  };
  
  const handleGChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let gramValue = parseInt(e.target.value, 10) || 0;
    // Auto-carry to kg
    const additionalKg = Math.floor(gramValue / 1000);
    if (additionalKg > 0) {
        setKg(prevKg => (prevKg || 0) + additionalKg);
        gramValue = gramValue % 1000;
    }
    setG(gramValue);
  };

  const handlePresetClick = (value: number) => {
    setKg(Math.floor(value));
    setG(Math.round((value % 1) * 1000));
  };
  
  const handleIncrementKg = () => setKg(prev => (prev || 0) + 1);
  const handleDecrementKg = () => setKg(prev => Math.max(0, (prev || 0) - 1));

  const handleKgSelect = (val: number) => {
    setKg(val);
    setIsKgListVisible(false);
  };

  const handleGramSelect = (val: number) => {
    const additionalKg = Math.floor(val / 1000);
    if (additionalKg > 0) {
      setKg(prevKg => (prevKg || 0) + additionalKg);
    }
    setG(val % 1000);
    setIsGramListVisible(false);
  };

  const handleSave = () => {
    addCustomInput(totalQuantity);
    onSave(totalQuantity);
    onClose();
  };

  const presets = [0.250, 0.500, 1.0, 1.5, 2.0]; // in kg
  const gramPresets = Array.from({ length: 19 }, (_, i) => (i + 1) * 50); // 50g to 950g

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" aria-modal="true" role="dialog">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Set Weight</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">For product: <span className="font-semibold">{productName}</span></p>

        <div className="grid grid-cols-2 gap-4 items-start mb-4">
          {/* Gram Input */}
          <div className="relative" ref={gramWrapperRef}>
            <label htmlFor="g" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Grams (g)</label>
            <input 
                type="number" 
                id="g" 
                value={g} 
                onChange={handleGChange} 
                onClick={() => { setIsGramListVisible(true); setIsKgListVisible(false); }}
                step="50" 
                min="0" 
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            {isGramListVisible && (
                <div className="absolute z-20 mt-1 w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg max-h-48 overflow-y-auto">
                    {gramPresets.map(val => (
                        <div key={val} onClick={() => handleGramSelect(val)} className="px-3 py-2 text-sm text-center cursor-pointer hover:bg-pink-100 dark:hover:bg-pink-900/50 dark:text-gray-300">
                           {val} g
                        </div>
                    ))}
                </div>
            )}
          </div>

          {/* KG Input */}
          <div className="relative" ref={kgWrapperRef}>
            <label htmlFor="kg" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Kilograms (kg)</label>
            <div className="flex items-center mt-1">
                <button type="button" onClick={handleDecrementKg} className="px-2 py-2 border border-r-0 border-gray-300 dark:border-gray-600 rounded-l-md bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-pink-500 z-10">-</button>
                <input 
                    type="number" 
                    id="kg" 
                    value={kg} 
                    onChange={handleKgChange} 
                    onClick={() => { setIsKgListVisible(true); setIsGramListVisible(false); }}
                    min="0" 
                    className="block w-full text-center border-t border-b border-gray-300 dark:border-gray-600 py-2 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:text-white relative z-0"
                />
                <button type="button" onClick={handleIncrementKg} className="px-2 py-2 border border-l-0 border-gray-300 dark:border-gray-600 rounded-r-md bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-pink-500 z-10">+</button>
            </div>
            {isKgListVisible && (
                <div className="absolute z-20 mt-1 w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg max-h-48 overflow-y-auto">
                    {Array.from({length: 1000}, (_, i) => i + 1).map(val => (
                        <div key={val} onClick={() => handleKgSelect(val)} className="px-3 py-2 text-sm text-center cursor-pointer hover:bg-pink-100 dark:hover:bg-pink-900/50 dark:text-gray-300">
                           {val} kg
                        </div>
                    ))}
                </div>
            )}
          </div>
        </div>
        
        <div className="mb-4">
            <p className="block text-sm font-medium text-gray-700 dark:text-gray-300">Suggestions</p>
            <div className="flex flex-wrap gap-2 mt-2">
                {presets.map(p => (
                    <button key={p} onClick={() => handlePresetClick(p)} className="px-3 py-1 text-sm bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">
                        {p.toFixed(3).replace(/\.?0+$/, '')} kg
                    </button>
                ))}
            </div>
        </div>

        {customInputs.length > 0 && (
            <div className="mb-4">
                <p className="block text-sm font-medium text-gray-700 dark:text-gray-300">Recent</p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {customInputs.map(p => (
                        <button key={p} onClick={() => handlePresetClick(p)} className="px-3 py-1 text-sm bg-pink-100 text-pink-800 rounded-full hover:bg-pink-200 dark:bg-pink-900/50 dark:text-pink-300 dark:hover:bg-pink-900">
                            {p.toFixed(3).replace(/\.?0+$/, '')} kg
                        </button>
                    ))}
                </div>
            </div>
        )}

        <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-md text-center mb-6">
            <span className="text-gray-600 dark:text-gray-400">Total Quantity: </span>
            <span className="font-bold text-xl text-pink-600">{totalQuantity.toFixed(3)} kg</span>
        </div>

        <div className="flex justify-end pt-4 space-x-2 border-t dark:border-gray-600">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500">Cancel</button>
          <button type="button" onClick={handleSave} className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 shadow">Apply Weight</button>
        </div>
      </div>
    </div>
  );
};

export default WeightInputModal;