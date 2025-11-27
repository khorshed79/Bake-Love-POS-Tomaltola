
import React, { useState, useEffect, useMemo } from 'react';
import { SearchInput } from './SearchInput';
import PrintHeaderModal from './PrintHeaderModal';
import PrintHeader from './PrintHeader';

interface BackupDataPageProps {
  title: string;
  sheetType: 'sale' | 'return' | 'receive' | 'inventory';
  category: 'Snacks' | 'Sweets';
}

const BackupDataPage: React.FC<BackupDataPageProps> = ({ title, sheetType, category }) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Columns definition based on sheet type
  // Must match the order in Google Apps Script
  const getHeaders = () => {
    if (sheetType === 'sale') return ['Serial', 'Sale ID', 'Date', 'Sales Point', 'Product Name', 'Quantity', 'Unit Price', 'Item Total', 'Sale Subtotal', 'Sale Discount', 'Sale Grand Total'];
    if (sheetType === 'return') return ['Serial', 'Return ID', 'Date', 'Sales Point', 'Product Name', 'Quantity', 'Unit Price', 'Item Total', 'Total Refund'];
    if (sheetType === 'receive') return ['Serial', 'Receive ID', 'Date', 'Receive Point', 'Product Name', 'Quantity', 'Unit Price', 'Item Total', 'Total Received Value'];
    if (sheetType === 'inventory') return ['Serial', 'Export Date', 'Filter Start Date', 'Filter End Date', 'Product ID', 'Product Name', 'Category', 'Sold Qty', 'Sold Value', 'Returned Qty', 'Returned Value', 'Net Qty', 'Net Value', 'Balance Qty', 'Balance Value'];
    return [];
  };

  const headers = getHeaders();
  const sheetName = sheetType === 'inventory' ? `Inventories-${category}` : `${sheetType.charAt(0).toUpperCase() + sheetType.slice(1)}s-${category}`;

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    const url = localStorage.getItem('googleSheetsUrl');
    if (!url) {
      setError("Google Sheets Webhook URL not found in settings.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        body: JSON.stringify({ action: 'read', sheetName }),
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        mode: 'cors'
      });
      
      const result = await response.json();
      if (result.status === 'success') {
        // The first row is headers, so we slice it off if the script returns headers in data
        // My updated script returns an array of objects or array of arrays. 
        // Let's assume the script returns raw values (array of arrays) to be safe, 
        // but better yet, let's handle array of objects if the script is smart, 
        // OR handle raw values. 
        // The updated script in App.tsx returns: { status: 'success', data: [...] }
        // where data is array of objects with keys matching headers (if I update script to do so)
        // OR array of arrays.
        // Let's stick to the script returning raw rows for maximum compatibility with the logic below.
        setData(result.data); 
      } else {
        setError(result.message || "Failed to fetch data.");
      }
    } catch (err: any) {
      setError(err.message || "Network error.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [sheetType, category]);

  const handleMonthYearChange = (month: string, year: string) => {
    setSelectedMonth(month);
    setSelectedYear(year);
    if (month !== 'All' && year !== 'All') {
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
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

  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];
    return data.filter(row => {
      // Assuming row is an object with keys matching headers
      // We need to normalize keys or rely on index. 
      // The updated script returns objects with keys from the header row.
      const dateStr = row['Date'] || row['Export Date'] || '';
      const dateMatch = (!startDate || dateStr >= startDate) && (!endDate || dateStr <= endDate);
      
      if (!dateMatch) return false;

      if (!searchTerm) return true;
      const searchLower = searchTerm.toLowerCase();
      return Object.values(row).some(val => String(val).toLowerCase().includes(searchLower));
    });
  }, [data, startDate, endDate, searchTerm]);

  const handleDelete = async (row: any) => {
    // Identify unique ID. For inventory, it's generic. For others, Sales ID/Return ID + Product Name
    // Ideally, we pass the row index or unique composite key.
    // Since rows can shift, passing unique ID is safer. 
    // The script will handle deletion by Serial or Unique ID.
    // Let's use 'Serial' as the primary key for deletion as requested.
    
    if (!window.confirm("Are you sure you want to delete this record from Google Sheets?")) return;

    setLoading(true);
    const url = localStorage.getItem('googleSheetsUrl');
    try {
        const response = await fetch(url!, {
            method: 'POST',
            body: JSON.stringify({ 
                action: 'delete', 
                sheetName, 
                serial: row['Serial'] 
            }),
            mode: 'cors'
        });
        const result = await response.json();
        if (result.status === 'success') {
            fetchData(); // Reload
        } else {
            alert("Delete failed: " + result.message);
        }
    } catch (e) {
        alert("Delete failed.");
    } finally {
        setLoading(false);
    }
  };

  const handleEdit = (item: any) => {
      setEditingItem({ ...item });
      setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      const url = localStorage.getItem('googleSheetsUrl');
      try {
          const response = await fetch(url!, {
              method: 'POST',
              body: JSON.stringify({ 
                  action: 'update', 
                  sheetName, 
                  serial: editingItem['Serial'],
                  data: editingItem 
              }),
              mode: 'cors'
          });
          const result = await response.json();
          if (result.status === 'success') {
              setIsEditModalOpen(false);
              fetchData();
          } else {
              alert("Update failed: " + result.message);
          }
      } catch (e) {
          alert("Update failed.");
      } finally {
          setLoading(false);
      }
  };

  const handleExport = () => {
      if (filteredData.length === 0) return;
      const csvContent = [
          headers.join(','),
          ...filteredData.map(row => headers.map(h => `"${String(row[h] || '').replace(/"/g, '""')}"`).join(','))
      ].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${sheetName}_backup.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="no-print flex-shrink-0">
        <header className="flex justify-between items-center flex-wrap gap-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{title}</h2>
          <div className="flex items-center gap-2">
             <button onClick={handleExport} className="bg-blue-600 text-white px-3 py-2 rounded-md shadow text-sm">Export CSV</button>
             <button onClick={() => setIsPrintModalOpen(true)} className="bg-gray-600 text-white px-3 py-2 rounded-md shadow text-sm">Print</button>
             <button onClick={fetchData} className="bg-green-600 text-white px-3 py-2 rounded-md shadow text-sm">Refresh</button>
          </div>
        </header>

        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SearchInput value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search..." />
                <div className="flex gap-2">
                    <select className="border rounded p-2 text-sm w-1/2 dark:bg-gray-700 dark:text-white" value={selectedMonth} onChange={e => handleMonthYearChange(e.target.value, selectedYear)}>
                        <option value="All">All Months</option>
                        {["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                    <select className="border rounded p-2 text-sm w-1/2 dark:bg-gray-700 dark:text-white" value={selectedYear} onChange={e => handleMonthYearChange(selectedMonth, e.target.value)}>
                        <option value="All">All Years</option>
                        {Array.from({length: 10}, (_, i) => new Date().getFullYear() - i).map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                </div>
                <div className="flex gap-2">
                    <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="border rounded p-2 text-sm w-1/2 dark:bg-gray-700 dark:text-white" />
                    <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="border rounded p-2 text-sm w-1/2 dark:bg-gray-700 dark:text-white" />
                </div>
             </div>
        </div>
      </div>

      <div className="printable-area flex-grow bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-auto">
        <PrintHeader />
        {loading ? (
            <div className="p-10 text-center text-gray-500">Loading data from Google Sheets...</div>
        ) : error ? (
            <div className="p-10 text-center text-red-500">{error}</div>
        ) : (
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-xs">
                <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0">
                    <tr>
                        {headers.map(h => <th key={h} className="px-3 py-2 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">{h}</th>)}
                        <th className="px-3 py-2 no-print">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredData.map((row, i) => (
                        <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                            {headers.map(h => (
                                <td key={h} className="px-3 py-2 whitespace-nowrap text-gray-700 dark:text-gray-300">{row[h]}</td>
                            ))}
                            <td className="px-3 py-2 whitespace-nowrap text-right space-x-2 no-print">
                                <button onClick={() => handleEdit(row)} className="text-blue-600 hover:text-blue-900">Edit</button>
                                <button onClick={() => handleDelete(row)} className="text-red-600 hover:text-red-900">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
      </div>

      {isEditModalOpen && editingItem && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                  <h3 className="text-lg font-bold mb-4 dark:text-white">Edit Record</h3>
                  <form onSubmit={handleSaveEdit} className="space-y-3">
                      {headers.map(h => h !== 'Serial' && ( // Don't edit serial
                          <div key={h}>
                              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">{h}</label>
                              <input 
                                className="mt-1 block w-full border rounded-md p-2 text-sm dark:bg-gray-700 dark:text-white"
                                value={editingItem[h] || ''}
                                onChange={e => setEditingItem({...editingItem, [h]: e.target.value})}
                                disabled={h.includes('Total') || h.includes('Value')} // Disable calculated fields usually
                              />
                          </div>
                      ))}
                      <div className="flex justify-end gap-2 pt-4">
                          <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
                          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Update</button>
                      </div>
                  </form>
              </div>
          </div>
      )}

      <PrintHeaderModal isOpen={isPrintModalOpen} onClose={() => setIsPrintModalOpen(false)} />
    </div>
  );
};

export default BackupDataPage;
