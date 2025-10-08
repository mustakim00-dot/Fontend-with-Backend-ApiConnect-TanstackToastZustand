import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from "react-router";
import App from './App.jsx';
import './index.css';
import { ToastContainer } from 'react-toastify';
export const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <QueryClientProvider client={queryClient}>
       <App />
       <ToastContainer />
    </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)


// App.js (main entry point)
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import TodoApp from './components/TodoApp';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(<TodoApp />);
