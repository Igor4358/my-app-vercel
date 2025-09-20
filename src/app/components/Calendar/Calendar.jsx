const Calendar = ({ date }) => {
  if (!date) {
    return <div className="calendar-placeholder">Выберите месяц и год</div>;
  }

  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const daysInMonth = lastDay.getDate();
  const firstDayOfWeek = firstDay.getDay();
  
  const days = [];
  for (let i = 0; i < firstDayOfWeek; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб','Вс'];

  return (
    <div className="calendar-container">
      <h2 className="calendar-header">
        {date.toLocaleString('ru-RU', { month: 'long', year: 'numeric' })}
      </h2>
      
      <div className="calendar-grid">
        {weekDays.map(day => (
          <div key={day} className="week-day">
            {day}
          </div>
        ))}
        
        {days.map((day, index) => (
          <div
            key={index}
            className={`calendar-day ${!day ? 'calendar-day-empty' : ''}`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;