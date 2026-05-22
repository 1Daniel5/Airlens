// ========================================
// main.jsx - The Starting Point of Our App
// ========================================
// This file is like the front door of our website.
// It's the FIRST file that runs when someone visits our site.
// Its only job is to:
// 1. Import React (the library that builds our UI)
// 2. Import our main App component
// 3. Tell React to render (show) our App inside the HTML div with id="root"

import React from 'react'
// ReactDOM is what actually puts our components on the screen
import ReactDOM from 'react-dom/client'
// App is our main component that contains ALL other components
import App from './App.jsx'
// Import our CSS file that styles everything
import './index.css'

// Find the HTML element with id="root" and create a React root there
// Think of this as React "taking over" that div
const root = ReactDOM.createRoot(document.getElementById('root'))

// Render means "draw on screen" - put our App component inside the root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
