
import React, { useState, useEffect } from 'react';

interface QuantityInputProps {
  value: number;
  onChange: (newValue: number) => void;
  className?: string;
  ariaLabel?: string;
}

const QuantityInput: React.FC<QuantityInputProps> = ({ value, onChange, className, ariaLabel }) => {
  const [displayValue, setDisplayValue] = useState<string>(String(value));

  useEffect(() => {
    // Update display value only if it drifts from the prop `value`,
    // and it's not an in-progress decimal input (like "5.").
    const numericDisplay = parseFloat(displayValue);
    if (numericDisplay !== value && displayValue !== `${value}.`) {
      setDisplayValue(String(value));
    }
  }, [value, displayValue]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    
    // Regex to prevent non-numeric characters, allowing one decimal point.
    if (val === '' || /^[0-9]*\.?[0-9]*$/.test(val)) {
      setDisplayValue(val);
      
      const num = parseFloat(val);
      if (val === '' || val.endsWith('.')) {
        onChange(isNaN(num) ? 0 : num); // Send integer part if it ends with dot
      } else if (!isNaN(num) && num >= 0) {
        onChange(num);
      }
    }
  };

  const handleBlur = () => {
    // Clean up on blur, e.g., "5." -> "5", or "" -> "0"
    setDisplayValue(String(value));
  };

  return (
    <input
      type="text"
      inputMode="decimal"
      value={displayValue}
      onChange={handleInputChange}
      onBlur={handleBlur}
      className={className}
      aria-label={ariaLabel}
    />
  );
};

export default QuantityInput;
