
import React, { useMemo, useState } from 'react';
import { Product, SavedSale, SavedReturn } from '../types';
import { SearchInput } from '../components/SearchInput';
import ProductFormModal from '../components/ProductFormModal';
import PrintHeaderModal from '../components/PrintHeaderModal';
import PrintHeader from '../components/PrintHeader';

interface Props {
  products: Product[];
  sales: SavedSale[];
  returns: SavedReturn[];
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: number) => void;
  sweetCategories: string[];
  onSaveToSheets: (data: any) => Promise<boolean>;
}

const InventorySweets: React.FC<Props> = ({ products, sales, returns, onUpdateProduct, onDeleteProduct, sweetCategories, onSaveToSheets }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [isSavingToSheets, setIsSavingToSheets] = useState(false);

  const monthNames = useMemo(() => [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ], []);
  
  const yearOptions = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const allTransactions = [...sales, ...returns];
    
    let earliestYear = currentYear;
    
    // Find the earliest year from transactions, but only if there are transactions
    if (allTransactions.length > 0) {
      earliestYear = allTransactions.reduce((minYear, t) => {
        const transactionYear = new Date(t.date).getFullYear();
        // Guard against invalid dates
        if (!isNaN(transactionYear) && transactionYear < minYear) {
          return transactionYear;
        }
        return minYear;
      }, currentYear);
    } else {
      // If no transactions, go back 5 years as a default
      earliestYear = currentYear - 5;
    }

    const years = [];
    for (let year = currentYear; year >= earliestYear; year--) {
      years.push(year.toString());
    }
    
    return ['All', ...years];
  }, [sales, returns]);

  const handleMonthYearChange = (month: string, year: string) => {
    setSelectedMonth(month);
    setSelectedYear(year);

    if (month !== 'All' && year !== 'All') {
        const monthIndex = monthNames.indexOf(month);
        const yearNum = parseInt(year, 10);
        if (monthIndex > -1 && !isNaN(yearNum)) {
            const firstDay = new Date(yearNum, monthIndex, 1).toISOString().split('T')[0];
            const lastDay = new Date(yearNum, monthIndex + 1, 0).toISOString().split('T')[0];
            setStartDate(firstDay);
            setEndDate(lastDay);
        }
    } else {
        setStartDate('');
        setEndDate('');
    }
  };

  const handleDateChange = (start: string, end: string) => {
      setStartDate(start);
      setEndDate(end);
      // Reset month/year when custom date is set
      setSelectedMonth('All');
      setSelectedYear('All');
  }

  const handleClearFilters = () => {
      setStartDate('');
      setEndDate('');
      setSelectedMonth('All');
      setSelectedYear('All');
      setSearchTerm('');
      setSelectedCategory('All');
  };

  const handleOpenModalForEdit = (product: Product) => {
    setProductToEdit(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setProductToEdit(null);
  };

  const handleSaveProduct = (productData: Product | Omit<Product, 'id'>) => {
    if ('id' in productData) {
      onUpdateProduct(productData);
    }
  };

  const handleDelete = (product: Product) => {
    if (window.confirm(`Are you sure you want to delete ${product.name}?`)) {
      onDeleteProduct(product.id);
    }
  };

  const inventoryData = useMemo(() => {
    const filteredSales = sales.filter(sale => {
        if (!startDate && !endDate) return true;
        const saleDate = sale.date.split('T')[0];
        const startMatch = !startDate || saleDate >= startDate;
        const endMatch = !endDate || saleDate <= endDate;
        return startMatch && endMatch;
    });

    const filteredReturns = returns.filter(ret => {
        if (!startDate && !endDate) return true;
        const returnDate = ret.date.split('T')[0];
        const startMatch = !startDate || returnDate >= startDate;
        const endMatch = !endDate || returnDate <= endDate;
        return startMatch && endMatch;
    });

    const categoryFilteredProducts = products.filter(p => selectedCategory === 'All' || p.subCategory === selectedCategory);

    const salesQtyMap = new Map<number, number>();
    filteredSales.forEach(sale => {
      sale.items.forEach(item => {
        salesQtyMap.set(item.product.id, (salesQtyMap.get(item.product.id) || 0) + item.quantity);
      });
    });

    const returnsQtyMap = new Map<number, number>();
    filteredReturns.forEach(ret => {
      ret.items.forEach(item => {
        returnsQtyMap.set(item.product.id, (returnsQtyMap.get(item.product.id) || 0) + item.quantity);
      });
    });

    let allProductData = categoryFilteredProducts.map(product => {
      const soldQty = salesQtyMap.get(product.id) || 0;
      const returnedQty = returnsQtyMap.get(product.id) || 0;
      const soldValue = soldQty * product.price;
      const returnedValue = returnedQty * product.price;
      const netQty = soldQty - returnedQty;
      const netValue = soldValue - returnedValue;
      const balanceQty = product.stock;
      const balanceValue = product.stock * product.price;

      return {
        product, soldQty, returnedQty, soldValue,
        returnedValue, netQty, netValue, balanceQty, balanceValue
      };
    });

    if (searchTerm) {
      allProductData = allProductData.filter(data =>
        data.product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    const totals = allProductData.reduce((acc, item) => {
      acc.soldQty += item.soldQty;
      acc.soldValue += item.soldValue;
      acc.returnedQty += item.returnedQty;
      acc.returnedValue += item.returnedValue;
      acc.netQty += item.netQty;
      acc.netValue += item.netValue;
      acc.totalBalanceQty += item.balanceQty;
      acc.totalBalanceValue += item.balanceValue;
      return acc;
    }, { soldQty: 0, soldValue: 0, returnedQty: 0, returnedValue: 0, netQty: 0, netValue: 0, totalBalanceQty: 0, totalBalanceValue: 0 });

    return { results: allProductData, totals };
  }, [products, sales, returns, searchTerm, selectedCategory, startDate, endDate]);

  const handleExportCSV = () => {
    const dataToExport = inventoryData.results;
    if (dataToExport.length === 0) {
      alert("No data to export for the current selection.");
      return;
    }

    const headers = [
      "Product ID", "Product Name", "Category", 
      "Sold (Qty)", "Sold (Tk.)", 
      "Returned (Qty)", "Returned (Tk.)", 
      "Net (Qty)", "Net (Tk.)", 
      "Balance (Qty)", "Balance Value (Tk.)"
    ];

    const csvRows = [
      headers.join(','),
      ...dataToExport.map(row => [
        row.product.id,
        `"${row.product.name.replace(/"/g, '""')}"`,
        row.product.subCategory,
        row.soldQty.toFixed(3),
        row.soldValue.toFixed(2),
        row.returnedQty.toFixed(3),
        row.returnedValue.toFixed(2),
        row.netQty.toFixed(3),
        row.netValue.toFixed(2),
        row.balanceQty.toFixed(3),
        row.balanceValue.toFixed(2)
      ].join(','))
    ];

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    const dateStr = new Date().toISOString().split('T')[0];
    const fileName = `inventory_sweets_${selectedCategory.toLowerCase().replace(/\s/g, '_')}_${startDate || 'start'}_to_${endDate || dateStr}.csv`;
    link.setAttribute("download", fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveToSheets = async () => {
    if (inventoryData.results.length === 0) {
      alert("No data to save for the current selection.");
      return;
    }
    setIsSavingToSheets(true);

    const payload = {
      type: 'inventory',
      category: 'Sweets',
      startDate: startDate || 'N/A',
      endDate: endDate || 'N/A',
      items: inventoryData.results.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        subCategory: item.product.subCategory,
        soldQty: item.soldQty,
        soldValue: item.soldValue,
        returnedQty: item.returnedQty,
        returnedValue: item.returnedValue,
        netQty: item.netQty,
        netValue: item.netValue,
        balanceQty: item.balanceQty,
        balanceValue: item.balanceValue,
      }))
    };

    await onSaveToSheets(payload);
    setIsSavingToSheets(false);
  };

  const allCategories = ['All', ...sweetCategories];

  let filterTitle = 'Overall Report';
  if (selectedMonth !== 'All' && selectedYear !== 'All') {
      filterTitle = `Report for ${selectedMonth} ${selectedYear}`;
  } else if (startDate && endDate) {
      const start = new Date(startDate+'T00:00:00').toLocaleDateString();
      const end = new Date(endDate+'T00:00:00').toLocaleDateString();
      filterTitle = `Report from ${start} to ${end}`;
  } else if (startDate) {
      const start = new Date(startDate+'T00:00:00').toLocaleDateString();
      filterTitle = `Report from ${start} onwards`;
  } else if (endDate) {
      const end = new Date(endDate+'T00:00:00').toLocaleDateString();
      filterTitle = `Report up to ${end}`;
  }

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="no-print flex-shrink-0">
        <header className="flex justify-between items-center flex-wrap gap-4">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Inventory Management: Sweets</h2>
            <div className="flex items-center gap-2 flex-wrap">
                <button onClick={handleExportCSV} className="bg-blue-600 text-white px-3 py-2 rounded-md shadow hover:bg-blue-700 transition-colors text-sm flex items-center gap-2">
                    Export CSV
                </button>
                <button
                    onClick={handleSaveToSheets}
                    disabled={isSavingToSheets}
                    className="bg-green-600 text-white px-3 py-2 rounded-md shadow hover:bg-green-700 transition-colors text-sm flex items-center gap-2 disabled:bg-green-300"
                >
                    {isSavingToSheets ? 'Saving...' : 'Save to Sheets'}
                </button>
                <button onClick={() => setIsPrintModalOpen(true)} className="bg-gray-600 text-white px-3 py-2 rounded-md shadow hover:bg-gray-700 transition-colors text-sm flex items-center gap-2">
                    Print
                </button>
            </div>
        </header>

        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="w-full">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Product</label>
                    <SearchInput
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by name..."
                    />
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label htmlFor="month-filter-sweets" className="text-sm font-medium text-gray-700 dark:text-gray-300">Month</label>
                        <select id="month-filter-sweets" value={selectedMonth} onChange={(e) => handleMonthYearChange(e.target.value, selectedYear)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                            <option value="All">All</option>
                            {monthNames.map(month => (
                                <option key={month} value={month}>{month}</option>
                            ))}
                        </select>
                    </div>
                     <div>
                        <label htmlFor="year-filter-sweets" className="text-sm font-medium text-gray-700 dark:text-gray-300">Year</label>
                        <select id="year-filter-sweets" value={selectedYear} onChange={(e) => handleMonthYearChange(selectedMonth, e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                            {yearOptions.map(year => (
                                <option key={year} value={year}>{year}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div>
                    <label htmlFor="startDateSweets" className="text-sm font-medium text-gray-700 dark:text-gray-300">From Date</label>
                    <input type="date" id="startDateSweets" value={startDate} onChange={e => handleDateChange(e.target.value, endDate)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div>
                    <label htmlFor="endDateSweets" className="text-sm font-medium text-gray-700 dark:text-gray-300">To Date</label>
                    <input type="date" id="endDateSweets" value={endDate} onChange={e => handleDateChange(startDate, e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 self-center mr-2">Category:</span>
                {allCategories.map(category => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1 text-sm font-medium rounded-full transition-colors duration-200 ${
                            selectedCategory === category
                                ? 'bg-pink-600 text-white shadow'
                                : 'bg-white text-gray-600 border border-gray-300 hover:bg-pink-100 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700'
                        }`}
                    >
                        {category}
                    </button>
                ))}
                <button onClick={handleClearFilters} className="text-sm text-blue-600 hover:underline ml-auto">Clear All Filters</button>
            </div>
        </div>
      </div>
      
      <div className="printable-area bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-y-auto overflow-x-auto flex-grow">
        <PrintHeader />
        <div className="p-4 hidden print:block">
            <h2 className="text-xl font-bold text-gray-900">Inventory Report: Sweets - {selectedCategory}</h2>
            <p className="text-sm text-gray-600">{filterTitle}</p>
        </div>
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Product</th>
              <th scope="col" className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Sold (kg)</th>
              <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Sold (Tk.)</th>
              <th scope="col" className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Returned (kg)</th>
              <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Returned (Tk.)</th>
              <th scope="col" className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Net (kg)</th>
              <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Net (Tk.)</th>
              <th scope="col" className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Balance (kg)</th>
              <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Balance Value (Tk.)</th>
              <th scope="col" className="relative px-6 py-3 no-print"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {inventoryData.results.length > 0 ? inventoryData.results.map(({ product, soldQty, soldValue, returnedQty, returnedValue, netQty, netValue, balanceQty, balanceValue }) => (
              <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <img className="h-10 w-10 rounded-full object-cover" src={product.imageUrl} alt={product.name} />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{product.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">ID: {product.id} | Stock: {product.stock.toFixed(3)}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 text-center">{soldQty.toFixed(3)}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 text-right">Tk. {soldValue.toFixed(2)}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-yellow-600 dark:text-yellow-400 text-center">{returnedQty.toFixed(3)}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-yellow-600 dark:text-yellow-400 text-right">Tk. {returnedValue.toFixed(2)}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-semibold text-green-600 dark:text-green-400 text-center">{netQty.toFixed(3)}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-semibold text-green-600 dark:text-green-400 text-right">Tk. {netValue.toFixed(2)}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-blue-600 dark:text-blue-400 text-center">{balanceQty.toFixed(3)}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-blue-600 dark:text-blue-400 text-right">Tk. {balanceValue.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2 no-print">
                  <button onClick={() => handleOpenModalForEdit(product)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">Edit</button>
                  <button onClick={() => handleDelete(product)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Delete</button>
                </td>
              </tr>
            )) : (
              <tr>
                 <td colSpan={10} className="text-center py-16 text-gray-500 dark:text-gray-400">
                    {searchTerm || selectedCategory !== 'All' ? 'No products match your filters.' : 'No sweet products available.'}
                 </td>
              </tr>
            )}
          </tbody>
          <tfoot className="bg-gray-100 dark:bg-gray-900 sticky bottom-0 z-10">
            <tr>
              <th scope="row" className="px-6 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-300 uppercase">Totals</th>
              <td className="px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 text-center">{inventoryData.totals.soldQty.toFixed(3)}</td>
              <td className="px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 text-right">Tk. {inventoryData.totals.soldValue.toFixed(2)}</td>
              <td className="px-4 py-3 text-sm font-bold text-yellow-700 dark:text-yellow-400 text-center">{inventoryData.totals.returnedQty.toFixed(3)}</td>
              <td className="px-4 py-3 text-sm font-bold text-yellow-700 dark:text-yellow-400 text-right">Tk. {inventoryData.totals.returnedValue.toFixed(2)}</td>
              <td className="px-4 py-3 text-sm font-bold text-green-700 dark:text-green-400 text-center">{inventoryData.totals.netQty.toFixed(3)}</td>
              <td className="px-4 py-3 text-sm font-bold text-green-700 dark:text-green-400 text-right">Tk. {inventoryData.totals.netValue.toFixed(2)}</td>
              <td className="px-4 py-3 text-sm font-bold text-blue-700 dark:text-blue-400 text-center">{inventoryData.totals.totalBalanceQty.toFixed(3)}</td>
              <td className="px-4 py-3 text-sm font-bold text-blue-700 dark:text-blue-400 text-right">Tk. {inventoryData.totals.totalBalanceValue.toFixed(2)}</td>
              <td className="px-6 py-3 no-print"></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {isModalOpen && (
        <ProductFormModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveProduct}
          productToEdit={productToEdit}
          categories={sweetCategories}
          productType="Sweets"
        />
      )}
      <PrintHeaderModal 
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
      />
    </div>
  );
};

export default InventorySweets;
