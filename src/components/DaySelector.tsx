
import { useState } from 'react';
import { format, addDays, startOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DaySelectorProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

const DaySelector = ({ selectedDate, onDateChange }: DaySelectorProps) => {
  // Calculate the current week's start date (Sunday)
  const [currentWeekStart, setCurrentWeekStart] = useState(() => startOfWeek(new Date()));
  
  // Generate an array of weekdays for the current week
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i));
  
  // Navigate to previous week
  const goToPrevWeek = () => {
    const prevWeek = addDays(currentWeekStart, -7);
    setCurrentWeekStart(prevWeek);
  };
  
  // Navigate to next week
  const goToNextWeek = () => {
    const nextWeek = addDays(currentWeekStart, 7);
    setCurrentWeekStart(nextWeek);
  };
  
  // Format the week range for display
  const weekRange = `${format(currentWeekStart, 'MMM d')} - ${format(
    addDays(currentWeekStart, 6),
    'MMM d, yyyy'
  )}`;
  
  // Check if the day is the selected day
  const isSelectedDay = (date: Date) => {
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  // Check if the day is today
  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };
  
  return (
    <div className="bg-white rounded-lg shadow p-4 animate-fade-in">
      {/* Week navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={goToPrevWeek}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Previous week"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h2 className="font-medium text-gray-700">{weekRange}</h2>
        <button
          onClick={goToNextWeek}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Next week"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      
      {/* Days of the week */}
      <div className="grid grid-cols-7 gap-1">
        {weekDays.map((day) => {
          // Apply classes conditionally
          const dayClasses = `
            flex flex-col items-center justify-center p-2 rounded-md cursor-pointer
            ${isSelectedDay(day) ? 'bg-primary text-white' : 'hover:bg-gray-100'}
            ${isToday(day) && !isSelectedDay(day) ? 'border border-primary text-primary' : ''}
            transition-colors
          `;
          
          return (
            <div
              key={day.toISOString()}
              className={dayClasses}
              onClick={() => onDateChange(day)}
            >
              <span className="text-xs font-medium">
                {format(day, 'EEE')}
              </span>
              <span className="text-sm mt-1">{format(day, 'd')}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DaySelector;
