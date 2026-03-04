import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle, X } from 'lucide-react';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';

const timeSlots = [
  '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00',
  '17:00', '18:00', '19:00', '20:00'
];

export default function BookingCalendar({ vendorId, onBook }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([
    '10:00', '14:00', '16:00'
  ]);

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      return;
    }

    const booking = {
      vendorId,
      date: selectedDate,
      time: selectedTime,
      timestamp: new Date().toISOString()
    };

    if (onBook) {
      onBook(booking);
    }

    setBookedSlots([...bookedSlots, selectedTime]);
    setSelectedTime(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <CalendarIcon className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Book Appointment</h3>
          <p className="text-sm text-muted-foreground">Select date and time</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            Select Date
          </label>
          <div className="border border-gray-200 rounded-xl p-3">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={(date) => date < new Date()}
              className="rounded-lg"
            />
          </div>
        </div>

        {selectedDate && (
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Clock className="w-4 h-4 text-primary" />
              <label className="text-sm font-semibold text-gray-700">
                Available Time Slots
              </label>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => {
                const isBooked = bookedSlots.includes(time);
                const isSelected = selectedTime === time;

                return (
                  <button
                    key={time}
                    onClick={() => !isBooked && setSelectedTime(time)}
                    disabled={isBooked}
                    className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                      isBooked
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : isSelected
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-white border-2 border-gray-200 hover:border-primary text-gray-700'
                    }`}
                  >
                    {time}
                    {isBooked && <X className="w-3 h-3 inline ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {selectedDate && selectedTime && (
          <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-1">Selected Appointment</p>
                <p className="text-sm text-gray-600">
                  {selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                  {' at '}
                  {selectedTime}
                </p>
              </div>
            </div>
          </div>
        )}

        <Button
          onClick={handleBooking}
          disabled={!selectedDate || !selectedTime}
          className="w-full h-12 bg-success hover:bg-success/90 text-white rounded-xl font-semibold"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          Confirm Booking
        </Button>
      </div>
    </div>
  );
}
