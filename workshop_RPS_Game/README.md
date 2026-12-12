# Rock, Paper, Scissors Game

An interactive browser-based **Rock, Paper, Scissors** game built with vanilla JavaScript, HTML, and CSS as part of the freeCodeCamp JavaScript curriculum.

## Features

- **Randomized Computer Opponent:** Generates random choices (`Rock`, `Paper`, or `Scissors`) each round using `Math.random()` and `Math.floor()`.
- **First-to-3 Match Format:** Tracks player and computer scores across rounds until one reaches 3 points.
- **Dynamic DOM Updates:** Displays round-by-round outcomes, live scoreboards, final match winner announcements, and toggles visibility between option buttons and a **Play again?** reset state.

## Project Structure

```text
├── index.html   # Game layout, score spans, option buttons, and reset button
├── styles.css   # Styling and initial hidden state for the reset button
└── script.js    # Game logic, win evaluation, DOM updates, and event listeners
