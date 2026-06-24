import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Docs from './pages/Docs';
import SettingsPage from './pages/Settings';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { toggleDarkMode } from './store/themeSlice';

function App() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector(state => state.theme);

  useEffect(() => {
    // Apply dark mode class to html element
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
