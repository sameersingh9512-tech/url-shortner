'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Generate() {
  const [urlInput, setUrlInput] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const [notification, setNotification] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleShorten = async () => {
    if (!urlInput.trim()) {
      showNotification('error', 'Please enter a valid URL');
      return;
    }

    setIsLoading(true);
    showNotification('loading', 'Generating your short URL...');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      let shortened;
      if (customAlias.trim()) {
        shortened = 'bit.ly/' + customAlias;
      } else {
        shortened = 'bit.ly/' + Math.random().toString(36).substring(7);
      }
      setShortenedUrl(shortened);
      setIsLoading(false);
      showNotification('success', '✅ URL shortened successfully!');
    } catch (error) {
      setIsLoading(false);
      showNotification('error', '❌ Failed to shorten URL. Try again!');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortenedUrl);
    showNotification('success', '📋 Copied to clipboard!');
  };

  const reset = () => {
    setUrlInput('');
    setShortenedUrl('');
    setCustomAlias('');
    setShowCustom(false);
    setNotification(null);
  };

  return (
    <main>
      {/* Notification Toast */}
      {notification && (
        <div className={`fixed top-6 right-6 p-4 rounded-lg shadow-lg text-white font-semibold z-50 max-w-sm animate-fade-in ${
          notification.type === 'success' ? 'bg-green-500' :
          notification.type === 'error' ? 'bg-red-500' :
          'bg-blue-500'
        }`}>
          <div className="flex items-center gap-3">
            {notification.type === 'loading' && (
              <div className="animate-spin">⏳</div>
            )}
            {notification.type === 'success' && (
              <div>✅</div>
            )}
            {notification.type === 'error' && (
              <div>❌</div>
            )}
            <span>{notification.message}</span>
          </div>
        </div>
      )}
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 text-white py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">URL Shortener Tool</h1>
          <p className="text-xl opacity-90">
            Create short, memorable links in seconds
          </p>
        </div>
      </section>

      {/* Main Tool Section */}
      <section className="py-20 px-6 bg-gray-50 min-h-screen">
        <div className="max-w-2xl mx-auto">
          {/* Input Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Shorten Your URL</h2>
            
            {/* URL Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Long URL
              </label>
              <input
                type="url"
                placeholder="https://example.com/very/long/url/here"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
              />
            </div>

            {/* Toggle Custom Alias */}
            <div className="mb-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCustom}
                  onChange={(e) => setShowCustom(e.target.checked)}
                  className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
                />
                <span className="ml-2 text-gray-700 font-medium">Create custom short link</span>
              </label>
            </div>

            {/* Custom Alias Input */}
            {showCustom && (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Custom Alias (Optional)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">bit.ly/</span>
                  <input
                    type="text"
                    placeholder="my-custom-link"
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition"
                    value={customAlias}
                    onChange={(e) => setCustomAlias(e.target.value.toLowerCase())}
                  />
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleShorten}
                disabled={isLoading}
                className={`flex-1 ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 active:bg-purple-800 cursor-pointer'} text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95`}
              >
                {isLoading ? '⏳ Generating...' : 'Shorten URL'}
              </button>
              <button
                onClick={reset}
                disabled={isLoading}
                className={`${isLoading ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-300 hover:bg-gray-400 active:bg-gray-500 cursor-pointer'} text-gray-800 font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95`}
              >
                Clear
              </button>
            </div>
          </div>

          {/* Result Card */}
          {shortenedUrl && (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">✅ Your Shortened URL</h3>
              
              <div className="bg-purple-50 rounded-lg p-6 mb-6">
                <p className="text-sm text-gray-600 mb-2">Shortened Link:</p>
                <p className="text-3xl font-bold text-purple-600 break-all">{shortenedUrl}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <p className="text-sm text-gray-600 mb-2">Original URL:</p>
                <p className="text-sm text-gray-800 break-all">{urlInput}</p>
              </div>

              {customAlias && (
                <div className="bg-green-50 rounded-lg p-4 mb-6">
                  <p className="text-sm text-green-700">
                    ✓ Custom alias created successfully!
                  </p>
                </div>
              )}

              {/* Copy Button */}
              <button
                onClick={copyToClipboard}
                className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-bold py-3 px-6 rounded-lg transition duration-200 cursor-pointer transform hover:scale-105 active:scale-95 mb-3"
              >
                📋 Copy to Clipboard
              </button>

              {/* Create Another Button */}
              <button
                onClick={reset}
                className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold py-3 px-6 rounded-lg transition duration-200 cursor-pointer transform hover:scale-105 active:scale-95"
              >
                Create Another Link
              </button>
            </div>
          )}

          {/* Features Info */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h4 className="font-bold text-gray-800 mb-2">Instant</h4>
              <p className="text-gray-600 text-sm">Create short links instantly</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">🔗</div>
              <h4 className="font-bold text-gray-800 mb-2">Custom</h4>
              <p className="text-gray-600 text-sm">Create custom short links</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">📊</div>
              <h4 className="font-bold text-gray-800 mb-2">Track</h4>
              <p className="text-gray-600 text-sm">Monitor your link performance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-purple-600 text-white py-12 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Share Smarter?</h2>
          <p className="text-lg opacity-90 mb-6">
            Start shortening your URLs now and track their performance
          </p>
          <Link href="/" className="inline-block">
            <button className="bg-white text-purple-700 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition duration-200 cursor-pointer transform hover:scale-105">
              ← Back to Home
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 BitLinks. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
