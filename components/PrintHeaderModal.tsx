import React, { useState, useEffect, useRef } from 'react';

// Define the type for a single header line
export interface HeaderLine {
  id: string;
  text: string;
  fontSize: string;
  fontWeight: 'normal' | 'bold';
  textAlign: 'left' | 'center' | 'right';
}

interface PrintHeaderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrintHeaderModal: React.FC<PrintHeaderModalProps> = ({ isOpen, onClose }) => {
  const [headerLines, setHeaderLines] = useState<HeaderLine[]>([]);
  const [activeLineId, setActiveLineId] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      try {
        const savedHeader = localStorage.getItem('printHeaderConfig');
        const initialLines = savedHeader ? JSON.parse(savedHeader) : [{ id: Date.now().toString(), text: 'Bake Love POS Report', fontSize: '16px', fontWeight: 'bold', textAlign: 'center' }];
        setHeaderLines(initialLines);
        if (initialLines.length > 0) {
            setActiveLineId(initialLines[0].id);
        }
      } catch (e) {
        console.error("Failed to load print header config", e);
        const firstLine = { id: Date.now().toString(), text: '', fontSize: '12px', fontWeight: 'normal', textAlign: 'left' };
        setHeaderLines([firstLine]);
        setActiveLineId(firstLine.id);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setActiveLineId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isOpen) return null;

  const handleUpdateLine = (id: string, field: keyof Omit<HeaderLine, 'id'>, value: string) => {
    setHeaderLines(prev => prev.map(line => line.id === id ? { ...line, [field]: value } : line));
  };

  const handleAddLine = () => {
    const newLine: HeaderLine = { id: Date.now().toString(), text: '', fontSize: '12px', fontWeight: 'normal', textAlign: 'left' };
    setHeaderLines(prev => [...prev, newLine]);
    setActiveLineId(newLine.id);
  };

  const handleRemoveLine = (id: string) => {
    setHeaderLines(prev => {
        const newLines = prev.filter(line => line.id !== id);
        if(activeLineId === id){
            setActiveLineId(newLines.length > 0 ? newLines[0].id : null);
        }
        return newLines;
    });
  };

  const handleSave = () => {
    localStorage.setItem('printHeaderConfig', JSON.stringify(headerLines));
    // Trigger storage event for other components to update
    window.dispatchEvent(new Event('storage'));
  };

  const handlePrint = () => {
    handleSave();
    onClose();
    setTimeout(() => window.print(), 100); // Small delay to allow modal to close
  };

  const getActiveLine = () => headerLines.find(line => line.id === activeLineId);
  const activeLine = getActiveLine();

  const AlignIcon: React.FC<{ type: 'left' | 'center' | 'right' }> = ({ type }) => {
      const paths = {
          left: "M3 4h14M3 8h14M3 12h8M3 16h8",
          center: "M3 4h14M3 8h14M6 12h8m-8 4h8",
          right: "M3 4h14M3 8h14M9 12h8m-8 4h8"
      };
      return <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[type]} /></svg>
  };

  return (
    <div className="no-print fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" aria-modal="true" role="dialog">
      <div ref={modalRef} className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] flex flex-col">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Customize Print Header</h2>
        
        <div className="flex-grow overflow-y-auto space-y-3 pr-2">
          {headerLines.map((line, index) => (
            <div key={line.id} className="flex items-center gap-2 group">
              <input
                type="text"
                value={line.text}
                onChange={(e) => handleUpdateLine(line.id, 'text', e.target.value)}
                onFocus={() => setActiveLineId(line.id)}
                placeholder={`Header line ${index + 1}`}
                className={`flex-grow border rounded-md shadow-sm py-2 px-3 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${activeLineId === line.id ? 'border-pink-500 ring-1 ring-pink-500' : 'border-gray-300'}`}
                style={{ fontSize: line.fontSize, fontWeight: line.fontWeight, textAlign: line.textAlign as any }}
              />
              <button onClick={() => handleRemoveLine(line.id)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
              </button>
            </div>
          ))}
          <button onClick={handleAddLine} className="w-full text-center py-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700">
            + Add Line
          </button>
        </div>

        {activeLine && (
          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-md border dark:border-gray-600">
            <h4 className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Formatting Tools for Active Line</h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col">
                <label className="text-xs text-gray-600 dark:text-gray-400 mb-1">Font Size</label>
                <select value={activeLine.fontSize} onChange={(e) => handleUpdateLine(activeLineId!, 'fontSize', e.target.value)} className="text-sm border-gray-300 rounded-md py-1 px-2 bg-white text-gray-900 dark:bg-gray-600 dark:border-gray-500 dark:text-white">
                  {['10px', '12px', '14px', '16px', '18px', '24px', '32px'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="flex flex-col">
                 <label className="text-xs text-gray-600 dark:text-gray-400 mb-1">Weight</label>
                <select value={activeLine.fontWeight} onChange={(e) => handleUpdateLine(activeLineId!, 'fontWeight', e.target.value)} className="text-sm border-gray-300 rounded-md py-1 px-2 bg-white text-gray-900 dark:bg-gray-600 dark:border-gray-500 dark:text-white">
                  <option value="normal">Regular</option>
                  <option value="bold">Bold</option>
                </select>
              </div>
              <div className="flex flex-col">
                <label className="text-xs text-gray-600 dark:text-gray-400 mb-1">Align</label>
                <div className="flex items-center border border-gray-300 dark:border-gray-500 rounded-md overflow-hidden">
                   {(['left', 'center', 'right'] as const).map(align => (
                       <button key={align} onClick={() => handleUpdateLine(activeLineId!, 'textAlign', align)} className={`flex-1 p-1 ${activeLine.textAlign === align ? 'bg-pink-500 text-white' : 'bg-white text-gray-600 dark:bg-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-500'}`}>
                           <AlignIcon type={align} />
                       </button>
                   ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div className="flex justify-end pt-6 mt-4 border-t dark:border-gray-600 space-x-2">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500">Cancel</button>
          <button type="button" onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow">Save Header</button>
          <button type="button" onClick={handlePrint} className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 shadow">Save & Print</button>
        </div>
      </div>
    </div>
  );
};

export default PrintHeaderModal;
