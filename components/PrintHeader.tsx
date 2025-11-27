import React, { useState, useEffect } from 'react';

// Define the type for a single header line
export interface HeaderLine {
  id: string;
  text: string;
  fontSize: string;
  fontWeight: 'normal' | 'bold';
  textAlign: 'left' | 'center' | 'right';
}

const PrintHeader: React.FC = () => {
  const [headerLines, setHeaderLines] = useState<HeaderLine[]>([]);

  useEffect(() => {
    const loadHeader = () => {
      try {
        const savedHeader = localStorage.getItem('printHeaderConfig');
        if (savedHeader) {
          setHeaderLines(JSON.parse(savedHeader));
        }
      } catch (e) {
        console.error("Failed to load print header configuration", e);
        setHeaderLines([]);
      }
    };

    loadHeader();
    
    // Listen for changes from the modal in other tabs/windows
    window.addEventListener('storage', loadHeader);

    return () => {
      window.removeEventListener('storage', loadHeader);
    };

  }, []);

  if (headerLines.length === 0) {
    return null;
  }

  return (
    <div className="hidden print:block mb-4">
      {headerLines.map(line => (
        <div 
          key={line.id}
          style={{
            fontSize: line.fontSize,
            fontWeight: line.fontWeight,
            textAlign: line.textAlign as 'left' | 'center' | 'right',
            lineHeight: 1.2,
          }}
        >
          {/* Use non-breaking space for empty lines to maintain height */}
          {line.text || '\u00A0'}
        </div>
      ))}
    </div>
  );
};

export default PrintHeader;
