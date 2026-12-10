Music Instrument Filter

A lightweight, interactive web application that dynamically filters and displays a catalog of musical instruments by category using vanilla JavaScript and DOM manipulation.

Features

Category Filtering: Filter instruments across All, Woodwinds, Brass, and Percussion categories via a dropdown menu.

Dynamic DOM Rendering: Automatically generates and updates instrument cards displaying each instrument's name and price without page reloads.

Clean Functional Pipeline: Uses JavaScript array methods (.filter(), .map(), and .join()) to transform structured data into clean HTML markup.

Project Structure

music-instrument-filter/
├── index.html      # Page structure, category <select> dropdown, and .products-container
├── styles.css      # Styling for the layout, dropdown, and .card elements
├── script.js       # Instrument data, filtering logic, and change event listener
└── README.md       # Project documentation


How It Works

Data Source (instrumentsArr): An array of objects where each object represents an instrument with category, instrument, and price properties.

Event Listening: A change event listener on the <select> element detects whenever the user picks a new category and passes selectContainer.value to instrumentCards().

Filtering & Mapping (instrumentCards):

Returns the full array when "all" is selected, or uses .filter() to match the chosen category.

Uses .map() with template literals to convert each object into a <div class="card">...</div> HTML string.

Rendering: Calls .join("") on the returned array of HTML strings to remove default array commas and injects the markup into .products-container via .innerHTML.

Getting Started

Clone or download the project files to your local machine.

Ensure index.html, styles.css, and script.js are in the same directory.

Open index.html in any modern web browser.

Use the dropdown menu to filter instruments by category.

Technologies Used

HTML5

CSS3

JavaScript (ES6+) — Arrow functions, destructuring, template literals, and array methods (.filter(), .map(), .join()).
