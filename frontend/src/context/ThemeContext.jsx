import React, { createContext, useState, useEffect } from 'react';

// create context data store to share (data)theme globally
export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false); // state to store theme (light/dark)

  useEffect(() => {
    // get saved theme from localStorage (persists after refresh) ⭐ viva point
    const isDark = localStorage.getItem('darkMode') === 'true';


    setDarkMode(isDark); // update state

    // add/remove 'dark' class on root HTML element ⭐ important (used by Tailwind)
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }


  }, []); // runs only once when app loads ⭐ useEffect with empty dependency

  const toggleDarkMode = () => {
    const newMode = !darkMode; // toggle value


    setDarkMode(newMode); // update state
    localStorage.setItem('darkMode', newMode); // save in localStorage ⭐ persistence

    // update class on HTML tag to apply theme globally ⭐ DOM manipulation
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    // provide theme data to entire app ⭐ global state using Context API
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children} {/* render child components */}
    </ThemeContext.Provider>
  );
};
