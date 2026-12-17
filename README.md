# Weather App (Week 02)

A simple weather app built to practice JavaScript fundamentals. This branch (`Week-02`) continues the project from `Week-01` and adds a city picker.

*Author:* Hadiseh Ghahremani

## What I Learned This Week
- Storing data for several cities in an array of objects (`cities`), where each city has its own `today` object and `forecast` array
- Looping over an array with `for...of` to build the forecast rows and the city list
- Creating elements with `document.createElement` and adding them to the page
- Handling user actions with `addEventListener("click", ...)`
- Clearing the previous rows before rendering new ones, so the card always shows exactly 6 rows after switching cities
- Reusing the same render functions for any city instead of writing new code per city
- Matching a Figma design: dropdown list, hover state and the exported pin icon (SVG)

## New JavaScript I Used This Week
- **Nested data:** an array of objects that contain another array, read with chains like `cities[0].forecast[1].day`
- **`for...of`:** `for (const day of forecast)` builds one row per day, and `for (const city of cities)` builds the city list
- **`document.createElement("li")` / `("span")` / `("img")`:** builds rows and list items from code instead of an HTML string
- **`append()` and `appendChild()`:** puts the created elements inside their parent
- **`textContent`:** sets text safely on an element
- **`list.innerHTML = ""`:** clears the old forecast rows before new ones are added
- **`addEventListener("click", function () { ... })`:** opens and closes the city list and selects a city
- **`hidden` property:** `cityList.hidden = true / false` shows and hides the list
- **`setAttribute("aria-expanded", ...)`:** keeps the button state in sync with the list
- **`classList.add()` and `classList.remove()`:** toggles the `weather--open` class to dim the page
- **`if / else`:** the city button opens the list when it is closed and closes it when it is open
- **Functions with parameters:** `showCity(city)`, `renderCurrent(city)`, `renderForecast(forecast)` and `createForecastRow(day)` receive the data they need, so the same code works for every city
- **Splitting work into small functions:** `createForecastRow`, `showCity`, `openList`, `closeList` and `buildCityList` each do one job

## Features
- City picker: clicking the city box opens a list of cities
- Selecting a city closes the list and updates the city name, today's card and the 6-day forecast
- Two cities with different sample data (Tehran and Shiraz)
- The number of forecast rows follows the length of the city's `forecast` array
- Hover state on list items and a dimmed page background while the list is open, as in the Figma frames
- Persian date and Vazirmatn font support

## Project Structure
- `index.html`: page structure, including the city picker
- `css/style.css`: styling (card, forecast rows, city list, hover and overlay)
- `js/app.js`: city data, rendering functions and click handlers
- `images/vector.svg`: pin icon exported from Figma
- `fonts/Vazirmatn-Regular.ttf`: custom font
- `LICENSE`: project license

## How to Run
Open `index.html` in your browser, click the city box and choose a city.

## How I Tested
- Switched between the two cities several times and checked that exactly 6 forecast rows are always shown
- Checked that choosing a city closes the list and removes the dimmed background
- Compared the closed state, the open list and the hover state with the Figma frames
- Checked the browser console for errors

## Branch
`Week-02`: second week of learning JavaScript through this project (arrays, loops, DOM creation and click events).

## Author
Hadiseh Ghahremani

## License
See the `LICENSE` file.