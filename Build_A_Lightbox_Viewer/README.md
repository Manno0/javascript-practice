Lightbox Viewer

A lightweight, responsive image gallery with a full-screen lightbox modal built using HTML, CSS, and vanilla JavaScript.

Features



Project Structure

├── index.html   # Gallery markup and lightbox modal container
├── styles.css   # Grid layout, hover animations, and fixed overlay styling
└── script.js    # Event listeners for opening, swapping image sources, and closing


How It Works

Open & Load: Clicking a .gallery-item element strips -thumbnail from its src via .replace("-thumbnail", ""), assigns the full-size URL to #lightbox-image, and sets .lightbox to display: flex.

Close: Clicking #close-btn or .lightbox sets .lightbox back to display: none.
