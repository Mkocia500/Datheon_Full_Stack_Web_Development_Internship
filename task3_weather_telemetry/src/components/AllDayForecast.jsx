import React from 'react';

export default function AllDayForecast({ id = 'detailed-forecast-panel', items = [] }) {
  if (!items.length) return null;

  return (
    <section id={id} className="forecast-section" aria-label="Detailed forecast">
      <div className="all-day-strip">
        {items.map((slot, index) => {
          const iconUrl = `https://openweathermap.org/img/wn/${slot.icon}@2x.png`;

          return (
            <div
              className="all-day-card"
              key={`${slot.date || 'slot'}-${slot.timeLabel}-${index}`}
            >
              <span className="all-day-time">{slot.timeLabel}</span>
              <img src={iconUrl} alt={slot.description} />
              <span className="all-day-temp">{slot.temp}&deg;C</span>
              <span className="all-day-condition">{slot.description}</span>
              <span className="all-day-pop">{slot.pop}% rain</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}