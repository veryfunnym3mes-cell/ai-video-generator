import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDarkMode } from '../store/themeSlice';
import { clearAllTasks, clearCompletedTasks, importTasks } from '../store/videoSlice';
import { storageService } from '../services/storageService';
import { FiMoon, FiSun, FiDownload, FiUpload, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Settings = () => {
  const dispatch = useDispatch();
  const { darkMode } = useSelector(state => state.theme);
  const { items: videos } = useSelector(state => state.videos);

  const handleExport = () => {
    storageService.exportTasks(videos);
    toast.success('Videos exported successfully!');
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    storageService.importTasks(file)
      .then(tasks => {
        dispatch(importTasks(tasks));
        toast.success('Videos imported successfully!');
      })
      .catch(error => {
        toast.error(`Error importing videos: ${error.message}`);
      });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Settings</h1>

        {/* Theme Settings */}
        <div className="mb-8 pb-8 border-b dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Appearance</h2>
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className="flex items-center gap-3 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          >
            {darkMode ? (
              <>
                <FiSun size={24} className="text-yellow-500" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Light Mode</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Switch to light theme</p>
                </div>
              </>
            ) : (
              <>
                <FiMoon size={24} className="text-blue-500" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Dark Mode</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Switch to dark theme</p>
                </div>
              </>
            )}
          </button>
        </div>

        {/* Data Management */}
        <div className="mb-8 pb-8 border-b dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Data Management</h2>
          <div className="space-y-3">
            {/* Export */}
            <button
              onClick={handleExport}
              className="w-full flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition"
            >
              <FiDownload size={24} className="text-blue-600 dark:text-blue-400" />
              <div className="text-left">
                <p className="font-semibold text-gray-900 dark:text-white">Export Videos</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Download your videos as JSON</p>
              </div>
            </button>

            {/* Import */}
            <label className="w-full flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition cursor-pointer">
              <FiUpload size={24} className="text-green-600 dark:text-green-400" />
              <div className="text-left">
                <p className="font-semibold text-gray-900 dark:text-white">Import Videos</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Upload a JSON file with videos</p>
              </div>
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Danger Zone */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-red-600">Danger Zone</h2>
          <div className="space-y-3">
            {/* Clear Completed */}
            <button
              onClick={() => {
                if (window.confirm('Clear all completed videos?')) {
                  dispatch(clearCompletedTasks());
                  toast.success('Completed videos cleared');
                }
              }}
              className="w-full flex items-center gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition"
            >
              <FiTrash2 size={24} className="text-yellow-600 dark:text-yellow-400" />
              <div className="text-left">
                <p className="font-semibold text-gray-900 dark:text-white">Clear Completed</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Delete all completed videos</p>
              </div>
            </button>

            {/* Clear All */}
            <button
              onClick={() => {
                if (window.confirm('This will delete ALL videos. This action cannot be undone!')) {
                  dispatch(clearAllTasks());
                  toast.success('All videos cleared');
                }
              }}
              className="w-full flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition"
            >
              <FiTrash2 size={24} className="text-red-600 dark:text-red-400" />
              <div className="text-left">
                <p className="font-semibold text-gray-900 dark:text-white">Delete All Videos</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Permanently delete all your videos</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
