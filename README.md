# Weather App (Week 04)

A weather app that fetches real data from the Open-Meteo API. This branch (`week-04`) contains the fourth week of the project: finishing and publishing the app with a day/night theme, a Persian (Solar Hijri) date and a mobile version.

**Author:** Hadiseh Ghahremani

**Live link:** (add the GitHub Pages link here after publishing)

## What I Learned This Week
- Choosing the day/night theme from the hour with a `getTheme(hour)` function and `getHours()` (day is from 06:00 up to, but not including, 18:00)
- Building the Persian date with `Intl.DateTimeFormat` and the `persian` calendar
- Saving the selected city in `localStorage` and reading it safely with `try/catch`
- Responsive design with `media query` for 360px and 1440px widths
- Building the mobile layout to match the Figma design, including the full-screen city search page
- Publishing the project on GitHub Pages

## Features
- Choose a city and see the current weather plus the next six days
- Day/night theme based on the city's local time
- Persian date at the top of the page
- The last selected city is saved, so it stays after reloading the page
- City search powered by Open-Meteo
- Loading frame and an error message with a retry button
- Mobile (360px) and desktop (1440px) versions
- Persian font support using Vazirmatn

## Project Structure
- `index.html`: page structure
- `css/style.css`: styles and media queries
- `js/app.js`: theme, Persian date, saved city, data fetching and rendering
- `images/`: weather icons
- `fonts/Vazirmatn-Regular.ttf`: custom font
- `LICENSE`: project license

## How to Run
Open `index.html` in your browser (an internet connection is required). To test the theme, add `?hour=5` to the address, for example `index.html?hour=5` to see the night theme.

## Branch
`week-04`: day/night theme, Persian date, saved city and mobile version.

## License
See the `LICENSE` file.