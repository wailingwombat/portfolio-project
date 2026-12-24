'use client'
import { createContext, useContext, useState, useEffect, useLayoutEffect } from 'react';

const ThemeContext = createContext();

// Runs before the browser paints, without a warning during server rendering
const useBeforePaint = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function ThemeProvider({ children }) {
  // Start in light mode so the server and the first browser render match and
  // the page text is in the HTML. The visitor's theme is applied before paint.
  const [darkMode, setDarkMode] = useState(false);
  const [ready, setReady] = useState(false);

  useBeforePaint(() => {
    const savedTheme = localStorage.getItem('theme');
    setDarkMode(
      savedTheme
        ? savedTheme === 'dark'
        : window.matchMedia('(prefers-color-scheme: dark)').matches
    );
    setReady(true);
  }, []);

  useBeforePaint(() => {
    if (!ready) return;

    // Update localStorage and document class
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');

    const root = document.documentElement;
    const background = darkMode ? '#202124' : '#F6F3EF';
    root.classList.toggle('dark', darkMode);
    root.style.backgroundColor = background;
    document.body.style.backgroundColor = background;

    // Reveal the page once the theme is in place (see the script in layout.jsx).
    // Reading offsetHeight applies the colors first so they don't fade in.
    if (root.classList.contains('theme-pending')) {
      void document.body.offsetHeight;
      root.classList.remove('theme-pending');
    }
  }, [darkMode, ready]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      // Only update if user hasn't set a preference
      if (!localStorage.getItem('theme')) {
        setDarkMode(e.matches);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}