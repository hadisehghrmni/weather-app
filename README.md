# Weather App (Week 03)

A weather app that fetches real data from the Open-Meteo API. This branch (`week-03`) contains the third week of the project.

*Author:* Hadiseh Ghahremani

## What I Learned This Week
- Fetching data from a real API with `fetch`, `Promise` and `async/await`
- Checking `response.ok`, because `fetch` does not reject on HTTP errors like 404 or 500
- Handling failures with `try/catch`, including network loss (offline)
- Showing three frames: Loading, Result and Error (with a retry button)
- Converting the API response into the same `today` / `forecast` data shape used in Week 01, so the old render functions still work
- Mapping weather codes to icons and descriptions

## Features
- Choose a city and see the current weather plus the next six days
- Loading frame is shown before the request finishes
- Friendly error message with a retry button when the network or the API fails
- Day / night theme based on the city's local time
- Persian font support using Vazirmatn

## Project Structure
- `index.html`: page structure
- `css/style.css`: styling
- `js/app.js`: API request, data conversion and rendering logic
- `fonts/Vazirmatn-Regular.ttf`: custom font
- `LICENSE`: project license

## How to Run
Open `index.html` in your browser (an internet connection is required).

## Branch
`week-03`: connecting the app to Open-Meteo and showing real weather.

## Author
Hadiseh Ghahremani

## License
See the `LICENSE` file.