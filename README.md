# Datheon Full Stack Web Development Internship

A collection of full-stack and frontend web engineering deliverables completed during the **1-Month Industrial Full Stack Web Development Internship** at **Datheon**.

---

## Repository Structure

```text
Datheon_Full_Stack_Web_Development_Internship/
├── task-1-portfolio/              # Responsive Personal Developer Portfolio
├── task3_weather_telemetry/       # Live Weather Telemetry & 5-Day Forecast App
└── task-4-ecommerce/              # E-Commerce Storefront (FakeStoreAPI)
```

---

## Projects Overview

### 1. Personal Developer Portfolio (`task-1-portfolio`)
A responsive portfolio website showcasing technical skills, academic background, and software engineering projects.
- **Tech Stack:** HTML5, CSS3, JavaScript / React
- **Key Features:**
  - Clean, modular section layout for bio, skills, projects, and contact links
  - Responsive navigation bar and mobile-first layout

---

### 2. Live Weather Telemetry Application (`task3_weather_telemetry`)
An interactive atmospheric monitoring dashboard powered by the **OpenWeatherMap API**, featuring dynamic weather-reactive themes, current telemetry metrics, an expandable 3-hour intraday forecast, and a 5-day daily summary.
- **Tech Stack:** React, Vite, CSS3 (Glassmorphism & CSS Variables), OpenWeatherMap REST API (`/weather` & `/forecast`)
- **Key Features:**
  - **Dynamic Atmospheric Themes:** Automatically transitions background gradients and ambient lighting based on live weather conditions and day/night cycles (`theme-sunny`, `theme-overcast`, `theme-night-clear`, `theme-night-rainy`, `theme-storm`, `theme-snow`).
  - **Live Telemetry Card:** Displays city/country metadata, localized active rain badge indicators, current temperature, weather icon, and a 4-column metric grid (Feels Like, Humidity, Wind Speed, Pressure).
  - **Expandable Detailed Forecast:** Toggleable 3-hour intraday forecast strip showing time slots, conditions, temperatures, and precipitation probability (`pop`).
  - **5-Day Daily Forecast Grid:** Summarizes daily high/low temperatures and dominant weather conditions across the next five days.
  - **Race-Condition Safe Search:** Uses request ID tracking to prevent stale responses when rapidly searching multiple cities.

---

### 3. E-Commerce Storefront (`task-4-ecommerce`)
A modern retail storefront integrated with **FakeStoreAPI** for browsing products, inspecting details, and managing shopping cart state.
- **Tech Stack:** React, Vite, CSS3, FakeStoreAPI
- **Key Features:**
  - Modular UI architecture (`Navbar.jsx`, product grids, category filtering, and detail views)
  - Live product catalog fetching with loading and error handling states
  - Responsive product cards optimized for desktop and mobile screens

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm** (v9+)
- An **OpenWeatherMap API Key** (for `task3_weather_telemetry`)

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Mkocia500/Datheon_Full_Stack_Web_Development_Internship.git](https://github.com/Mkocia500/Datheon_Full_Stack_Web_Development_Internship.git)
   cd Datheon_Full_Stack_Web_Development_Internship
   ```

2. **Run the Live Weather Telemetry App (`task3_weather_telemetry`):**
   ```bash
   cd task3_weather_telemetry
   npm install
   ```
   Create a `.env` file in `task3_weather_telemetry/` based on `.env.example`:
   ```env
   VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key_here
   ```
   Start the development server:
   ```bash
   npm run dev
   ```

3. **Run the E-Commerce Storefront (`task-4-ecommerce`):**
   ```bash
   cd ../task-4-ecommerce
   npm install
   npm run dev
   ```

---

## Security & Best Practices
- API keys are loaded via Vite environment variables (`import.meta.env.VITE_*`) and excluded from version control via `.gitignore`.
- `.env.example` provides safe placeholder keys for local setup without exposing credentials.

---

## Author
**Mkocia500** — Full Stack Web Development Intern @ Datheon
