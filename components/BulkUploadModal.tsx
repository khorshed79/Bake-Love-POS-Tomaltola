import React, { useState, useCallback } from 'react';
import { Product } from '../types';

interface BulkUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (products: Omit<Product, 'id'>[]) => void;
  productType: 'Snacks' | 'Sweets';
  categories: string[];
}

const BulkUploadModal: React.FC<BulkUploadModalProps> = ({ 
  isOpen, 
  onClose, 
  onUpload, 
  productType, 
  categories 
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorDetails, setErrorDetails] = useState<string[]>([]);
  const [uploadSummary, setUploadSummary] = useState<{ successCount: number; errorCount: number; } | null>(null);

  const resetState = useCallback(() => {
    setFile(null);
    setIsLoading(false);
    setErrorDetails([]);
    setUploadSummary(null);
  }, []);

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    resetState();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!file) return;

    setIsLoading(true);
    setErrorDetails([]);
    setUploadSummary(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const lines = text.trim().split(/\r\n|\n/);
        
        if (lines.length < 2) {
          setErrorDetails(['CSV file is empty or only has a header.']);
          setIsLoading(false);
          return;
        }

        const header = lines[0].split(',').map(h => h.trim().toLowerCase());
        const requiredHeaders = ['name', 'price', 'stock', 'subcategory'];
        if (!requiredHeaders.every(h => header.includes(h))) {
            setErrorDetails([`CSV header must contain: ${requiredHeaders.join(', ')}`]);
            setIsLoading(false);
            return;
        }

        const validProducts: Omit<Product, 'id'>[] = [];
        const errors: string[] = [];

        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(',');
          const rowData: { [key: string]: string } = {};
          header.forEach((key, index) => {
              rowData[key] = values[index]?.trim();
          });
          
          const { name, price, stock, subcategory } = rowData;

          if (!name || !price || !stock || !subcategory) {
            errors.push(`Row ${i + 1}: Missing required fields.`);
            continue;
          }

          const priceNum = parseFloat(price);
          const stockNum = parseInt(stock, 10);

          if (isNaN(priceNum) || priceNum < 0) {
            errors.push(`Row ${i + 1}: Invalid price value "${price}".`);
            continue;
          }
          if (isNaN(stockNum) || stockNum < 0) {
            errors.push(`Row ${i + 1}: Invalid stock value "${stock}".`);
            continue;
          }
          if (!categories.includes(subcategory)) {
            errors.push(`Row ${i + 1}: Invalid subCategory "${subcategory}".`);
            continue;
          }

          validProducts.push({
            name,
            price: priceNum,
            stock: stockNum,
            subCategory: subcategory as Product['subCategory'],
            category: productType,
            imageUrl: `https://picsum.photos/seed/${name.trim().replace(/\s+/g, '-')}/400/300`,
          });
        }
        
        if(validProducts.length > 0) {
            onUpload(validProducts);
        }

        setUploadSummary({ successCount: validProducts.length, errorCount: errors.length });
        setErrorDetails(errors);

      } catch (e) {
        setErrorDetails(['Failed to process the file. Please check its format.']);
      } finally {
        setIsLoading(false);
      }
    };
    
    reader.onerror = () => {
        setErrorDetails(['Failed to read the file.']);
        setIsLoading(false);
    };

    reader.readAsText(file);
  };

  const handleDownloadTemplate = () => {
    const csvContent = `name,price,stock,subCategory\nExample Croissant,2.50,50,${categories[0] || 'Pastry'}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", "product_template.csv");
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Bulk Upload {productType}</h2>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4 text-sm text-blue-700">
          <p className="font-bold">Instructions</p>
          <ul className="list-disc list-inside mt-1">
            <li>Upload a CSV file with columns: <strong>name, price, stock, subCategory</strong>.</li>
            <li>The header row is mandatory and must match the names exactly.</li>
            <li>Subcategories must be one of: {categories.join(', ')}.</li>
            <li>
                <button onClick={handleDownloadTemplate} className="text-blue-600 hover:underline font-semibold">
                    Download Template
                </button>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <input 
            type="file" 
            accept=".csv"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100" 
          />
          <button 
            onClick={handleUpload} 
            disabled={!file || isLoading}
            className="w-full px-4 py-3 bg-pink-600 text-white rounded-md font-semibold hover:bg-pink-700 shadow disabled:bg-pink-300 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : 'Upload & Process File'}
          </button>
        </div>

        {(uploadSummary || errorDetails.length > 0) && (
            <div className="mt-4 p-3 border rounded-md">
                {uploadSummary && (
                    <div className={`text-sm ${uploadSummary.errorCount > 0 ? 'text-yellow-800' : 'text-green-800'}`}>
                        <p className="font-bold">Upload Complete!</p>
                        <p>{uploadSummary.successCount} products processed successfully.</p>
                        {uploadSummary.errorCount > 0 && <p>{uploadSummary.errorCount} rows had errors and were skipped.</p>}
                    </div>
                )}
                {errorDetails.length > 0 && (
                    <div className="mt-2 text-sm text-red-600 max-h-32 overflow-y-auto">
                        <p className="font-semibold">Error Details:</p>
                        <ul className="list-disc list-inside">
                            {errorDetails.map((err, i) => <li key={i}>{err}</li>)}
                        </ul>
                    </div>
                )}
            </div>
        )}
      </div>
    </div>
  );
};

export default BulkUploadModal;
