import React, { useState } from 'react';
import Header from './components/Header';
import VideoGenerator from './components/VideoGenerator';
import VideoLibrary from './components/VideoLibrary';
import { Toaster } from 'react-hot-toast';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigate={handleNavigate} />
      <Toaster position="top-right" />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentPage === 'home' && <VideoGenerator />}
        {currentPage === 'library' && <VideoLibrary />}
      </main>
    </div>
  );
}

export default App;
