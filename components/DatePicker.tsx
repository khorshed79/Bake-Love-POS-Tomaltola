import React, { useState, useEffect, useRef } from 'react';

interface DatePickerProps {
  selectedDate: string; // YYYY-MM-DD
  onDateChange: (date: string) => void;
}

const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, onDateChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  // Ensure we parse the date string in the local timezone by appending T00:00:00
  const initialDate = new Date(selectedDate + 'T00:00:00'); 
  const [displayDate, setDisplayDate] = useState(isNaN(initialDate.getTime()) ? new Date() : initialDate);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);
  
  // When selectedDate prop changes, update the calendar's display month/year
  useEffect(() => {
      const newSelectedDate = new Date(selectedDate + 'T00:00:00');
      if (!isNaN(newSelectedDate.getTime())) {
         setDisplayDate(newSelectedDate);
      }
  }, [selectedDate]);

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - 50 + i).reverse(); // 50 years past, 50 years future

  const getDaysInMonth = (year: number, month: number) => {
    const date = new Date(year, month, 1);
    const days = [];
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  };

  const getMonthGrid = () => {
    const year = displayDate.getFullYear();
    const month = displayDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = getDaysInMonth(year, month);

    const grid = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      grid.push(null);
    }
    daysInMonth.forEach(day => grid.push(day));
    
    return grid;
  };

  const handleDayClick = (day: Date) => {
    // Format date from local parts to avoid timezone shift
    const year = day.getFullYear();
    const month = (day.getMonth() + 1).toString().padStart(2, '0');
    const date = day.getDate().toString().padStart(2, '0');
    onDateChange(`${year}-${month}-${date}`);
    setIsOpen(false);
  };
  
  const changeMonth = (offset: number) => {
    setDisplayDate(prev => {
        const newDate = new Date(prev);
        newDate.setMonth(newDate.getMonth() + offset);
        return newDate;
    });
  };
  
  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newDate = new Date(displayDate);
      newDate.setMonth(parseInt(e.target.value, 10));
      setDisplayDate(newDate);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newDate = new Date(displayDate);
      newDate.setFullYear(parseInt(e.target.value, 10));
      setDisplayDate(newDate);
  };
  
  // Format the display in the button, correctly handling timezone
  const formattedDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  
  const today = new Date();

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className="w-auto text-sm p-2 font-semibold border border-pink-500 rounded-md shadow-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 flex items-center dark:bg-gray-700 dark:border-gray-600 dark:text-white"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-gray-500 dark:text-gray-400" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
        </svg>
        {formattedDate}
      </button>
      {isOpen && (
        <div className="absolute z-10 mt-2 w-72 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg shadow-lg p-2 right-0" role="dialog">
          <div className="flex justify-between items-center mb-2">
            <button onClick={() => changeMonth(-1)} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700" aria-label="Previous month">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
            </button>
            <div className="flex space-x-2">
                <select
                    value={displayDate.getMonth()}
                    onChange={handleMonthChange}
                    className="text-sm font-semibold border-gray-300 rounded-md shadow-sm py-1 pl-2 pr-7 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                    {monthNames.map((month, index) => (
                        <option key={month} value={index}>
                            {month}
                        </option>
                    ))}
                </select>
                <select
                    value={displayDate.getFullYear()}
                    onChange={handleYearChange}
                    className="text-sm font-semibold border-gray-300 rounded-md shadow-sm py-1 pl-2 pr-7 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                    {years.map(year => (
                        <option key={year} value={year}>
                            {year}
                        </option>
                    ))}
                </select>
            </div>
            <button onClick={() => changeMonth(1)} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700" aria-label="Next month">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
            </button>
          </div>
          <div className="grid grid-cols-7 text-center text-xs text-gray-500 dark:text-gray-400" aria-hidden="true">
            {daysOfWeek.map(day => <div key={day}>{day}</div>)}
          </div>
          <div className="grid grid-cols-7 mt-1">
            {getMonthGrid().map((day, index) => {
               if (!day) return <div key={index} />;

                const dayString = `${day.getFullYear()}-${(day.getMonth() + 1).toString().padStart(2, '0')}-${day.getDate().toString().padStart(2, '0')}`;
                const isSelected = dayString === selectedDate;
                
                const isToday = day.getFullYear() === today.getFullYear() &&
                                day.getMonth() === today.getMonth() &&
                                day.getDate() === today.getDate();

                let buttonClasses = 'w-8 h-8 rounded-full text-sm flex items-center justify-center transition-colors';
                if (isSelected) {
                    buttonClasses += ' bg-pink-600 text-white font-bold shadow-md';
                } else if (isToday) {
                    buttonClasses += ' ring-2 ring-red-500 text-red-600 dark:text-red-400 font-semibold';
                } else {
                    buttonClasses += ' text-gray-800 dark:text-gray-200 hover:bg-pink-100 dark:hover:bg-gray-700';
                }
              
              return (
                <div key={index} className="text-center py-1 flex justify-center items-center">
                  <button
                    onClick={() => handleDayClick(day)}
                    className={buttonClasses}
                  >
                    {day.getDate()}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePicker;
