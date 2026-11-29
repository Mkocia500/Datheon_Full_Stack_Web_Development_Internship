import React, { useCallback, useEffect, useRef, useState } from 'react';

import { fetchCityTelemetry } from './services/weatherService';

import SearchBar from './components/SearchBar';
import StatusBanner from './components/StatusBanner';
import CurrentTelemetry from './components/CurrentTelemetry';
import AllDayForecast from './components/AllDayForecast';
import ForecastGrid from './components/ForecastGrid';

const DETAILS_PATH = '/forecast-details';

export default function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDetailsPage, setIsDetailsPage] = useState(
    window.location.pathname === DETAILS_PATH
  );

  const requestId = useRef(0);

  useEffect(() => {
    const handlePopState = () => {
      setIsDetailsPage(window.location.pathname === DETAILS_PATH);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openDetailsPage = () => {
    window.history.pushState({ page: 'forecast-details' }, '', DETAILS_PATH);
    setIsDetailsPage(true);
  };

  const returnToDashboard = () => {
    if (window.history.state?.page === 'forecast-details') {
      window.history.back();
      return;
    }

    window.history.replaceState({ page: 'dashboard' }, '', '/');
    setIsDetailsPage(false);
  };

  const handleSearch = useCallback(async (city) => {
    const currentRequest = ++requestId.current;

    setIsLoading(true);
    setError(null);

    try {
      const telemetry = await fetchCityTelemetry(city);

      if (currentRequest === requestId.current) {
        setWeatherData(telemetry);
      }
    } catch (err) {
      if (currentRequest === requestId.current) {
        setError(
          err.message || 'An unexpected network error occurred.'
        );
      }
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    handleSearch('London');

    return () => {
      requestId.current += 1;
    };
  }, [handleSearch]);

  const themeClass = weatherData?.theme || 'theme-overcast';
  const detailedItems = weatherData?.allDayForecast || [];

  return (
    <div className={`app-shell ${themeClass}`}>
      <main className="dashboard">
        <header className="top-bar">
          <div>
            <h1>Live Weather Telemetry</h1>
            <p className="subtitle">
              Global Atmospheric Monitoring Station
            </p>
          </div>

          <SearchBar
            onSearch={handleSearch}
            isLoading={isLoading}
          />
        </header>

        <StatusBanner
          isLoading={isLoading}
          error={error}
        />

        {isLoading && !weatherData && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Connecting to atmospheric data...</p>
          </div>
        )}

        {!isLoading && error && !weatherData && (
          <div className="error-state">
            <h2>Weather Data Unavailable</h2>
            <p>{error}</p>
          </div>
        )}

        {!isLoading && weatherData && !error && (
          isDetailsPage ? (
            <section className="detailed-forecast-page" aria-labelledby="detailed-forecast-title">
              <button
                type="button"
                className="detail-toggle-btn detail-back-btn"
                onClick={returnToDashboard}
              >
                Back to dashboard
              </button>
              <header className="detail-page-header">
                <p className="subtitle">{weatherData.city}, {weatherData.country}</p>
                <h2 id="detailed-forecast-title">Detailed Forecast</h2>
                <p className="subtitle">Three-hour weather outlook</p>
              </header>
              <AllDayForecast
                id="detailed-forecast-panel"
                items={detailedItems}
              />
            </section>
          ) : (
            <>
              <CurrentTelemetry
                data={weatherData}
                hasDetail={detailedItems.length > 0}
                onViewDetails={openDetailsPage}
              />
              <ForecastGrid forecast={weatherData.forecast} />
            </>
          )
        )}
      </main>
    </div>
  );
}