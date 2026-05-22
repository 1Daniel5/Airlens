// ============================================================
// INDEX.JS - THE FRONT DOOR OF OUR REACT APP
// ============================================================
// This is the very first file that runs when someone visits our website.
// Think of it like the front door - it opens the door and lets React inside.

// IMPORTS - Bringing in tools we need from other files
// -------------------------------------------------------

// React is the main library that lets us build websites with "components" (reusable building blocks)
import React from 'react';

// ReactDOM is React's helper that knows how to put things on the actual webpage
import ReactDOM from 'react-dom/client';

// Import our main App component - this is the big container that holds everything
import App from './App';

// Import our CSS styles so everything looks nice
import './index.css';

// ============================================================
// CREATING THE ROOT - Where React will live on the page
// ============================================================
// We tell React: "Find the HTML element with id='root' and render our app there"
// This connects our React code to the actual webpage

const root = ReactDOM.createRoot(document.getElementById('root'));

// Render means "show on screen" - we're telling React to show our App
root.render(
    // StrictMode is like a helpful teacher that warns us about potential mistakes
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
