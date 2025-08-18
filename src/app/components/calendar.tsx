'use client'; // Required for client-side interactivity in Next.js 13+

import { X, Calendar } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type MiniCalendarProps = {
  selectedDate: Date | null;
  onDateChange: (date: Date | null) => void;
};


const MiniCalendar = ({ selectedDate, onDateChange }: MiniCalendarProps) => {

    const handleChange = (date: Date | null) => {
        if (date) {
            onDateChange(date);
        }
    };

    const handleClear = () => {
        onDateChange(null);
    };

  return (
    <div className="relative inline-block">
      {/* Clear button */}
      {selectedDate && (
        <button
          onClick={handleClear}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black z-10"
          aria-label="Clear date"
        >
            <X className="w-4 h-4" />
        </button>
      )}

      <div className='absolute left-2 top-1/2 -translate-y-1/2'>
        <Calendar className='w-4 h-4' />
      </div>


      <DatePicker
        selected={selectedDate}
        onChange={handleChange}
        dateFormat="yyyy-MM-dd"
        placeholderText="Selecione uma data"
        calendarStartDay={1} // Start on Monday
        className="border pl-7 pr-2 py-1 rounded"
      />
    </div>
  );
};

export default MiniCalendar;
