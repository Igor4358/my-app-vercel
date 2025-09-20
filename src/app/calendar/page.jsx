'use client';

import { useState } from 'react';
import MonthSelector from '../components/Calendar/MonthSelector';
import Calendar from '../components/Calendar/Calendar';

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <div className="section">
      <h1 className="page-title">Календарь</h1>
      <MonthSelector onDateChange={setSelectedDate} />
      <Calendar date={selectedDate} />
    </div>
  );
}