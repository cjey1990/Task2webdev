// Import React and ReactDOM libraries
import React from 'react';
import ReactDOM from 'react-dom/client';
// Import global base styles
import './index.css';
// Import the main App component
import App from './App';

// Get the root element from HTML and render the App inside it
ReactDOM.createRoot(document.getElementById('root')).render(<App />);