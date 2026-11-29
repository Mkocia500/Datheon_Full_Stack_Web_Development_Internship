import React from 'react';

export default function CurrentTelemetry({
  data,
  hasDetail = false,
  onViewDetails,
}) {
  const iconUrl = `https://openweathermap.org/img/wn/${data.icon}@4x.png`;
  const isRainy =
    data.theme === 'theme-rainy' || data.theme === 'theme-night-rainy';

  return (
    <section className="telemetry-card">
      <div className="telemetry-header">
        <div>
          <h2>
            {data.city}, <span>{data.country}</span>
          </h2>
          <p className="condition-text">
            {data.condition} &mdash; {data.description}
          </p>
          {isRainy && (
            <span className="rain-indicator" style={{ marginTop: '0.55rem' }}>
              Rain active
            </span>
          )}
        </div>

        <div className="telemetry-actions">
          <div className="temp-hero">
            <img src={iconUrl} alt={data.description} />
            <span className="temp-value">{data.temp}&deg;C</span>
          </div>
        </div>
      </div>

      <div className="metrics-flex">
        <div className="metric-box">
          <span className="metric-label">Feels Like</span>
          <span className="metric-value">{data.feelsLike}&deg;C</span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Humidity</span>
          <span className="metric-value">{data.humidity}%</span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Wind Speed</span>
          <span className="metric-value">{data.windSpeed} m/s</span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Pressure</span>
          <span className="metric-value">{data.pressure} hPa</span>
        </div>
      </div>

      {hasDetail && (
        <div className="telemetry-detail-action">
          <button
            type="button"
            className="detail-toggle-btn"
            onClick={onViewDetails}
          >
            View detailed forecast
          </button>
        </div>
      )}
    </section>
  );
}