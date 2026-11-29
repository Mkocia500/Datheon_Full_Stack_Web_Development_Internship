import React from 'react';

export default function ForecastGrid({ forecast = [] }) {
  return (
    <section className="forecast-section">
      <div className="forecast-heading">
        <div>
          <h2>5-Day Forecast</h2>
          <p>Daily high and low telemetry</p>
        </div>
      </div>

      {!forecast.length ? (
        <div className="forecast-empty">No forecast data available.</div>
      ) : (
        <div className="forecast-flex">
          {forecast.map((day, index) => {
            const iconUrl = `https://openweathermap.org/img/wn/${day.icon}@2x.png`;

            return (
              <div className="forecast-card" key={day.date || index}>
                <span className="forecast-day">{day.dayLabel}</span>
                <div className="forecast-icon">
                  <img src={iconUrl} alt={day.description} />
                </div>
                <span className="forecast-condition">{day.description}</span>
                <div className="forecast-temps">
                  <span>{day.maxTemp}&deg;C</span>
                  <span className="temp-low">{day.minTemp}&deg;C</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </section>
  );
}