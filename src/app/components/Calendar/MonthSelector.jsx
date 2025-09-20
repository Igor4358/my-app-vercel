'use client';

import { useState } from 'react';

const MonthSelector = ({ onDateChange }) => {
  const [selectedDate, setSelectedDate] = useState('');

  const handleDateChange = (e) => {
    const value = e.target.value;
    setSelectedDate(value);
    
    if (value) {
      const [year, month] = value.split('-');
      const date = new Date(year, month - 1, 1);
      onDateChange(date);
    }
  };

  return (
    <div className="month-selector">
      <label htmlFor="month-input" className="month-label">
        Выберите месяц и год:
      </label>
      <input
        id="month-input"
        type="month"
        value={selectedDate}
        onChange={handleDateChange}
        className="month-input"
      />
    </div>
  );
};

export default MonthSelector;