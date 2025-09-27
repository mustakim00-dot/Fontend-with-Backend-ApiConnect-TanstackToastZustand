
import React from 'react';
import ThemeToggle from './ThemeToggle';

const Header = ({ darkMode, toggleDarkMode }) => {
  return (
    <header className="flex justify-between items-center mb-8">
      <div className="relative">
        <h1 className={`text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 animate-pulse`}>
          ✨ Todo Magic
        </h1>
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-lg blur opacity-25 animate-pulse" />
      </div>
      <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    </header>
  );
};

export default Header;