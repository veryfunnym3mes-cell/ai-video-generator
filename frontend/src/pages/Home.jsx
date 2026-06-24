import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVideos } from '../store/videoSlice';
import { useEffect } from 'react';
import Header from '../components/Header';
import VideoGenerator from '../components/VideoGenerator';
import VideoLibrary from '../components/VideoLibrary';
import Footer from '../components/Footer';
import { Toaster } from 'react-hot-toast';

const Home = () => {
  const dispatch = useDispatch();
  const { videos } = useSelector(state => state.videos);

  useEffect(() => {
    dispatch(fetchVideos({ page: 1, perPage: 10 }));
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <Toaster position="top-right" />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <VideoGenerator />
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Recent Videos</h2>
          <VideoLibrary />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
