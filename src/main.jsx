import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)


// App.js (main entry point)
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import TodoApp from './components/TodoApp';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(<TodoApp />);
