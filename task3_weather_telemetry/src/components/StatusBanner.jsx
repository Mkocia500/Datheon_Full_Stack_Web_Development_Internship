import React from 'react';
export default function StatusBanner({ isLoading, error }) {
  if (isLoading) {
    return (
      <div className="status-card loading-state" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Fetching live atmospheric telemetry...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-card error-state" role="alert">
        <strong>Telemetry Error:</strong> {error}
      </div>
    );
  }

  return null;
}
