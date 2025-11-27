
import React, { useRef } from 'react';

interface DataManagementProps {
  onExport: () => void;
  onImport: (jsonString: string) => void;
  onReset: () => void;
}

const DataManagement: React.FC<DataManagementProps> = ({ onExport, onImport, onReset }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target?.result;
            if (typeof text === 'string') {
                onImport(text);
            }
        };
        reader.readAsText(file);

        // Reset the file input value to allow re-uploading the same file
        event.target.value = '';
    };

    const handleResetClick = () => {
        onReset(); // The confirmation logic is handled in App.tsx
    };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Data Management</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Manage your application data. You can export all data for backup, import a backup file, or reset the application to its initial state.
        </p>
      </header>

      {/* Export Card */}
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Export All Data</h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Download a single JSON file containing all your products, sales, returns, and settings. Keep this file as a backup.
          </p>
        </div>
        <button
          onClick={onExport}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-md shadow hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 9.293a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Export Data
        </button>
      </div>

      {/* Import Card */}
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Import Data</h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Upload a previously exported JSON backup file. <strong className="font-semibold">This will overwrite all existing data.</strong>
          </p>
        </div>
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".json"
            className="hidden"
        />
        <button
            onClick={handleImportClick}
            className="bg-green-600 text-white px-5 py-2.5 rounded-md shadow hover:bg-green-700 transition-colors flex items-center gap-2"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          Import & Replace Data
        </button>
      </div>

      {/* Reset Card */}
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 border-l-4 border-red-500">
        <div className="flex items-center justify-between">
            <div>
            <h3 className="text-xl font-semibold text-red-800 dark:text-red-300">Reset Application Data</h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                This will permanently delete all sales, returns, and custom products, restoring the application to its original state. <strong className="font-semibold text-red-700 dark:text-red-300">This action is irreversible.</strong>
            </p>
            </div>
            <button
            onClick={handleResetClick}
            className="bg-red-600 text-white px-5 py-2.5 rounded-md shadow hover:bg-red-700 transition-colors flex items-center gap-2"
            >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Reset Data
            </button>
        </div>
      </div>
    </div>
  );
};

export default DataManagement;
