
import React, { useState, useEffect, useMemo } from 'react';
import { Product } from '../types';

interface SettingsProps {
    products: Product[];
    appLogo: string | null;
    snacksDiscountSettings: { discount: number; includedProductIds: number[] };
    sweetsDiscountSettings: { discount: number; includedProductIds: number[] };
    onUpdateLogo: (logo: string | null) => void;
    onUpdateDiscountSettings: (
        snacksSettings: { discount: number; includedProductIds: number[] },
        sweetsSettings: { discount: number; includedProductIds: number[] }
    ) => void;
    snackCategories: string[];
    sweetCategories: string[];
}

const Settings: React.FC<SettingsProps> = ({ 
    products, 
    appLogo, 
    snacksDiscountSettings, 
    sweetsDiscountSettings, 
    onUpdateLogo, 
    onUpdateDiscountSettings,
    snackCategories,
    sweetCategories,
}) => {
    const [logoPreview, setLogoPreview] = useState<string | null>(appLogo);
    const [activeTab, setActiveTab] = useState<'Sweets' | 'Snacks'>('Sweets');

    // Main state for discounts and included IDs
    const [snacksDiscount, setSnacksDiscount] = useState(snacksDiscountSettings.discount);
    const [snacksIncludedIds, setSnacksIncludedIds] = useState(new Set(snacksDiscountSettings.includedProductIds));
    const [sweetsDiscount, setSweetsDiscount] = useState(sweetsDiscountSettings.discount);
    const [sweetsIncludedIds, setSweetsIncludedIds] = useState(new Set(sweetsDiscountSettings.includedProductIds));

    // Local state for flexible text input
    const [localSnacksDiscount, setLocalSnacksDiscount] = useState(String(snacksDiscountSettings.discount));
    const [localSweetsDiscount, setLocalSweetsDiscount] = useState(String(sweetsDiscountSettings.discount));

    const [snacksSearchTerm, setSnacksSearchTerm] = useState('');
    const [sweetsSearchTerm, setSweetsSearchTerm] = useState('');
    
    // State for sub-category filters
    const [selectedSnacksSubCategory, setSelectedSnacksSubCategory] = useState('All');
    const [selectedSweetsSubCategory, setSelectedSweetsSubCategory] = useState('All');


    useEffect(() => {
        setLogoPreview(appLogo);
        setSnacksDiscount(snacksDiscountSettings.discount);
        setSnacksIncludedIds(new Set(snacksDiscountSettings.includedProductIds));
        setSweetsDiscount(sweetsDiscountSettings.discount);
        setSweetsIncludedIds(new Set(sweetsDiscountSettings.includedProductIds));
        setLocalSnacksDiscount(String(snacksDiscountSettings.discount));
        setLocalSweetsDiscount(String(sweetsDiscountSettings.discount));
    }, [appLogo, snacksDiscountSettings, sweetsDiscountSettings]);
    
    const filteredSnacks = useMemo(() => {
        return products
            .filter(p => 
                p.category === 'Snacks' && 
                p.name.toLowerCase().includes(snacksSearchTerm.toLowerCase()) &&
                (selectedSnacksSubCategory === 'All' || p.subCategory === selectedSnacksSubCategory)
            )
            .sort((a, b) => a.name.localeCompare(b.name));
    }, [products, snacksSearchTerm, selectedSnacksSubCategory]);

    const filteredSweets = useMemo(() => {
        return products
            .filter(p => 
                p.category === 'Sweets' && 
                p.name.toLowerCase().includes(sweetsSearchTerm.toLowerCase()) &&
                (selectedSweetsSubCategory === 'All' || p.subCategory === selectedSweetsSubCategory)
            )
            .sort((a, b) => a.name.localeCompare(b.name));
    }, [products, sweetsSearchTerm, selectedSweetsSubCategory]);

    const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveLogo = () => {
        onUpdateLogo(logoPreview);
        alert('Logo updated successfully!');
    };
    
    const handleRemoveLogo = () => {
        setLogoPreview(null);
        onUpdateLogo(null);
        alert('Logo removed successfully!');
    };

    const handleSaveDiscountSettings = () => {
        onUpdateDiscountSettings(
            { discount: snacksDiscount, includedProductIds: Array.from(snacksIncludedIds) },
            { discount: sweetsDiscount, includedProductIds: Array.from(sweetsIncludedIds) }
        );
        alert('Discount settings saved successfully!');
    };
    
    const handleIncludeChange = (productId: number, type: 'Snacks' | 'Sweets') => {
        const setter = type === 'Snacks' ? setSnacksIncludedIds : setSweetsIncludedIds;
        setter(prev => {
            const newSet = new Set(prev);
            if (newSet.has(productId)) {
                newSet.delete(productId);
            } else {
                newSet.add(productId);
            }
            return newSet;
        });
    };

    const handleDiscountInputChange = (
        value: string, 
        localSetter: React.Dispatch<React.SetStateAction<string>>,
        mainSetter: React.Dispatch<React.SetStateAction<number>>
    ) => {
        if (value === "" || /^[0-9]*\.?[0-9]*$/.test(value)) {
            localSetter(value);
            const numericValue = parseFloat(value);
            mainSetter(isNaN(numericValue) ? 0 : numericValue);
        }
    };

    const renderDiscountTable = (
        type: 'Sweets' | 'Snacks',
        filteredProducts: Product[],
        includedIds: Set<number>,
        searchTerm: string,
        setSearchTerm: (term: string) => void,
        categories: string[]
    ) => {
        const visibleProductIds = filteredProducts.map(p => p.id);
        const allVisibleChecked = visibleProductIds.length > 0 && visibleProductIds.every(id => includedIds.has(id));
        
        const handleToggleAll = () => {
            const setter = type === 'Snacks' ? setSnacksIncludedIds : setSweetsIncludedIds;
            setter(prev => {
                const newSet = new Set(prev);
                if (allVisibleChecked) {
                    visibleProductIds.forEach(id => newSet.delete(id));
                } else {
                    visibleProductIds.forEach(id => newSet.add(id));
                }
                return newSet;
            });
        };
        
        const groupedProducts = categories.reduce((acc, category) => {
            const productsInCategory = filteredProducts.filter(p => p.subCategory === category);
            if (productsInCategory.length > 0) {
                acc[category] = productsInCategory;
            }
            return acc;
        }, {} as Record<string, Product[]>);

        return (
            <div className="space-y-4">
                <div className="flex justify-between items-center flex-wrap gap-2">
                    <input
                        id={`include-products-search-${type}`}
                        type="text"
                        placeholder={`Search ${type.toLowerCase()} products...`}
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="block w-full max-w-xs border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                     <button
                        onClick={handleToggleAll}
                        disabled={visibleProductIds.length === 0}
                        className="px-4 py-2 text-sm font-medium rounded-md shadow-sm border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {allVisibleChecked ? 'Uncheck All' : 'Check All'}
                    </button>
                </div>
                <div className="block w-full max-h-64 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-md">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
                            <tr>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider w-1/12">Include</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Product Name</th>
                                <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Price</th>
                            </tr>
                        </thead>
                         {Object.keys(groupedProducts).length > 0 ? (
                            Object.entries(groupedProducts).map(([category, productsInCategory]) => (
                                <tbody key={category} className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                    <tr className="bg-gray-50 dark:bg-gray-700/50">
                                        <th colSpan={3} className="px-4 py-2 text-left text-sm font-semibold text-gray-800 dark:text-gray-200">
                                            {category}
                                        </th>
                                    </tr>
                                    {productsInCategory.map(p => (
                                        <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-900/50">
                                            <td className="px-4 py-2">
                                                <input
                                                    type="checkbox"
                                                    checked={includedIds.has(p.id)}
                                                    onChange={() => handleIncludeChange(p.id, type)}
                                                    className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500 dark:bg-gray-900 dark:border-gray-600 dark:checked:bg-pink-600 dark:checked:border-pink-600"
                                                />
                                            </td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{p.name}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 text-right">Tk. {p.price.toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            ))
                         ) : (
                            <tbody>
                                <tr>
                                    <td colSpan={3} className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
                                        No products found.
                                    </td>
                                </tr>
                            </tbody>
                         )}
                    </table>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <header>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">General Settings</h2>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                    Manage application-wide settings like branding and default discounts.
                </p>
            </header>

            {/* Branding Card */}
            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Branding</h3>
                <div className="flex items-center space-x-6">
                    <div className="flex-shrink-0">
                        <p className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Logo Preview</p>
                        <div className="h-24 w-48 rounded-md bg-gray-100 dark:bg-gray-700 flex items-center justify-center border dark:border-gray-600">
                             {logoPreview ? (
                                <img src={logoPreview} alt="Logo Preview" className="max-h-full max-w-full object-contain" />
                            ) : (
                                <span className="text-sm text-gray-500">No Logo</span>
                            )}
                        </div>
                    </div>
                    <div className="flex-grow space-y-3">
                        <div>
                            <label htmlFor="logo-upload" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Upload new logo</label>
                            <input
                                id="logo-upload"
                                type="file"
                                accept="image/png, image/jpeg, image/svg+xml, image/gif"
                                onChange={handleLogoFileChange}
                                className="mt-1 block w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100"
                            />
                        </div>
                        <div className="flex space-x-2 pt-2">
                             <button onClick={handleSaveLogo} className="bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700 transition-colors text-sm">
                                Save Logo
                            </button>
                             <button onClick={handleRemoveLogo} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500 text-sm">
                                Remove Logo
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Discount Card */}
            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-1">Default Product Discount</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Set a default discount percentage and select which products are eligible. This can be overridden manually during a sale.
                </p>

                <div className="border-b border-gray-200 dark:border-gray-700 mb-4">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('Sweets')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'Sweets' ? 'border-pink-500 text-pink-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-600'}`}
                        >
                            Sweets
                        </button>
                        <button
                            onClick={() => setActiveTab('Snacks')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'Snacks' ? 'border-pink-500 text-pink-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-600'}`}
                        >
                            Snacks
                        </button>
                    </nav>
                </div>
                
                {activeTab === 'Sweets' && (
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="sweets-discount" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Sweets Discount (%)</label>
                            <input
                                id="sweets-discount"
                                type="text"
                                inputMode="decimal"
                                value={localSweetsDiscount}
                                onChange={(e) => handleDiscountInputChange(e.target.value, setLocalSweetsDiscount, setSweetsDiscount)}
                                onBlur={() => setLocalSweetsDiscount(String(sweetsDiscount))}
                                placeholder="e.g., 10"
                                className="mt-1 block w-full max-w-xs border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Include Sweets in Discount</label>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Check the box for any product that should receive the default discount.</p>
                            
                            <div className="mb-4">
                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Filter by Category:</p>
                                <div className="flex flex-wrap gap-2">
                                    {['All', ...sweetCategories].map(category => (
                                        <button
                                            key={category}
                                            onClick={() => setSelectedSweetsSubCategory(category)}
                                            className={`px-3 py-1 text-sm font-medium rounded-full transition-colors duration-200 ${
                                                selectedSweetsSubCategory === category
                                                    ? 'bg-pink-600 text-white shadow'
                                                    : 'bg-gray-100 text-gray-600 border border-gray-300 hover:bg-pink-100 hover:text-pink-700 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-600 dark:hover:text-white'
                                            }`}
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            
                            {renderDiscountTable('Sweets', filteredSweets, sweetsIncludedIds, sweetsSearchTerm, setSweetsSearchTerm, sweetCategories)}
                        </div>
                    </div>
                )}

                {activeTab === 'Snacks' && (
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="snacks-discount" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Snacks Discount (%)</label>
                           <input
                                id="snacks-discount"
                                type="text"
                                inputMode="decimal"
                                value={localSnacksDiscount}
                                onChange={(e) => handleDiscountInputChange(e.target.value, setLocalSnacksDiscount, setSnacksDiscount)}
                                onBlur={() => setLocalSnacksDiscount(String(snacksDiscount))}
                                placeholder="e.g., 5"
                                className="mt-1 block w-full max-w-xs border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Include Snacks in Discount</label>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Check the box for any product that should receive the default discount.</p>

                            <div className="mb-4">
                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Filter by Category:</p>
                                <div className="flex flex-wrap gap-2">
                                    {['All', ...snackCategories].map(category => (
                                        <button
                                            key={category}
                                            onClick={() => setSelectedSnacksSubCategory(category)}
                                            className={`px-3 py-1 text-sm font-medium rounded-full transition-colors duration-200 ${
                                                selectedSnacksSubCategory === category
                                                    ? 'bg-pink-600 text-white shadow'
                                                    : 'bg-gray-100 text-gray-600 border border-gray-300 hover:bg-pink-100 hover:text-pink-700 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-600 dark:hover:text-white'
                                            }`}
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {renderDiscountTable('Snacks', filteredSnacks, snacksIncludedIds, snacksSearchTerm, setSnacksSearchTerm, snackCategories)}
                        </div>
                    </div>
                )}


                 <div className="flex justify-end pt-6 mt-4 border-t dark:border-gray-700">
                    <button onClick={handleSaveDiscountSettings} className="bg-green-600 text-white px-5 py-2.5 rounded-md shadow hover:bg-green-700 transition-colors">
                        Save Discount Settings
                    </button>
                 </div>
            </div>
        </div>
    );
};

export default Settings;