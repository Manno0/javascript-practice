# Real-Time Character Counter

A lightweight web app that tracks user input in real time and enforces a 50-character limit.

## Features
- **Live Character Tracking:** Updates the character count (`Character Count: X/50`) on every keystroke or paste via the `input` event.
- **50-Character Cap:** Automatically trims input beyond 50 characters using `.slice(0, 50)` method.
- **Visual Limit Warning:** Turns the counter text red once the 50-character limit is reached.

## Project Structure
```text
├── index.html   # Markup for the textarea (#text-input) and counter (#char-count)
├── styles.css   # Layout and styling
└── script.js    # Input event listener, slicing logic, and counter updates
