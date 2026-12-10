Favorite Icon Toggler

An interactive web application that lets users mark and unmark items as favorites with a dynamic heart icon button. Built as part of the freeCodeCamp JavaScript Certification curriculum to practice DOM manipulation and event handling.

Features

Interactive Heart Toggle: Clicking any item's heart button switches between an empty heart (♡) and a filled heart (❤).

Dynamic State Styling: Uses JavaScript's classList.toggle() to apply and remove the .filled CSS class on click.

Accessible Controls: Uses semantic <button> elements paired with aria-label attributes.

Technologies Used

HTML5: Semantic structure with an unordered list (.item-list) and HTML character entities (&#9825; and &#10084;).

CSS3: Flexbox alignment, hover transitions, and state-based color styling (.filled).

JavaScript (ES6+): DOM selection (querySelectorAll), event listeners (addEventListener), and dynamic class/content updates.

Project Structure

Favorite-Icon-Toggler/
├── index.html      # Page structure and item list
├── styles.css      # Layout, button styling, and active state colors
├── script.js       # Click event listeners and heart toggle logic
└── README.md       # Project documentation


How It Works

script.js selects all buttons with the .favorite-icon class and attaches a click event listener to each one.

When a button is clicked, button.classList.toggle("filled") adds or removes the .filled class and returns a boolean (true if added, false if removed).

Depending on that boolean state, button.innerHTML updates the icon between the filled heart (&#10084;) and the empty heart (&#9825;).

How to Run Locally

Clone or download this folder to your computer.

Open index.html directly in any modern web browser.
