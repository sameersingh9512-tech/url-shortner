'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Home() {
  const [urlInput, setUrlInput] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState('');

  const handleShorten = () => {
    if (urlInput.trim()) {
      const shortened = 'bit.ly/' + Math.random().toString(36).substring(7);
      setShortenedUrl(shortened);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortenedUrl);
    alert('Copied to clipboard!');
  };

  return (
    <main>
      {/* Hero Section with URL Shortener */}
      <section className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 text-white py-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-40 -mt-40"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-40 -mb-40"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold mb-6">Shorten Your URLs</h1>
            <p className="text-xl opacity-90">
              Convert long URLs into short, shareable links instantly. Track clicks, monitor performance, and grow your reach.
            </p>
          </div>

          {/* URL Shortener Form */}
          <div className="bg-white rounded-lg shadow-2xl p-8 mb-8">
            <div className="flex flex-col md:flex-row gap-3">
              <input
                type="url"
                placeholder="Enter your long URL here... (e.g., https://www.example.com/very/long/url)"
                className="flex-1 px-6 py-4 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
              />
              <button
                onClick={handleShorten}
                className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold py-4 px-8 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                Shorten Now
              </button>
            </div>

            {/* Result */}
            {shortenedUrl && (
              <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-600 text-sm">Your shortened URL:</p>
                    <p className="text-2xl font-bold text-purple-600">{shortenedUrl}</p>
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold py-2 px-6 rounded transition duration-200 transform hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
              </div>
            )}
          </div>

          <p className="text-center opacity-75">
            ✓ Free • ✓ No Sign-up • ✓ Instant Results
          </p>
        </div>
      </section>

      {/* Features Section with Images */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Why BitLinks?</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Everything you need to shorten, share, and track your links with ease
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="w-full h-40 mb-4 bg-gray-200 rounded-lg overflow-hidden">
                <Image 
                  src="https://picsum.photos/300/200?random=1" 
                  alt="Instant Shortening" 
                  width={300} 
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Instant Shortening</h3>
              <p className="text-gray-600 text-sm">
                Get your shortened URL in milliseconds. No waiting, no hassle.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="w-full h-40 mb-4 bg-gray-200 rounded-lg overflow-hidden">
                <Image 
                  src="https://picsum.photos/300/200?random=2" 
                  alt="Advanced Analytics" 
                  width={300} 
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Advanced Analytics</h3>
              <p className="text-gray-600 text-sm">
                Track clicks, geographic data, and user behavior for every link.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="w-full h-40 mb-4 bg-gray-200 rounded-lg overflow-hidden">
                <Image 
                  src="https://picsum.photos/300/200?random=3" 
                  alt="Custom URLs" 
                  width={300} 
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Custom URLs</h3>
              <p className="text-gray-600 text-sm">
                Create branded, custom short links that match your brand identity.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="w-full h-40 mb-4 bg-gray-200 rounded-lg overflow-hidden">
                <Image 
                  src="https://picsum.photos/300/200?random=4" 
                  alt="Secure & Safe" 
                  width={300} 
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Secure & Safe</h3>
              <p className="text-gray-600 text-sm">
                Advanced security features to keep your links and data protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section with Images */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Perfect For</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Use Case 1 */}
            <div className="group">
              <div className="w-full h-64 mb-6 overflow-hidden rounded-lg shadow-lg bg-gray-200">
                <Image 
                  src="https://picsum.photos/500/300?random=5" 
                  alt="Social Media" 
                  width={500} 
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">📱 Social Media</h3>
              <p className="text-gray-600">
                Share links on Twitter, Instagram, and other social platforms with clean, professional URLs that save character space.
              </p>
            </div>

            {/* Use Case 2 */}
            <div className="group">
              <div className="w-full h-64 mb-6 overflow-hidden rounded-lg shadow-lg bg-gray-200">
                <Image 
                  src="https://picsum.photos/500/300?random=6" 
                  alt="Email Marketing" 
                  width={500} 
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">📧 Email Marketing</h3>
              <p className="text-gray-600">
                Track email campaign performance with trackable short links and detailed click analytics for each email.
              </p>
            </div>

            {/* Use Case 3 */}
            <div className="group">
              <div className="w-full h-64 mb-6 overflow-hidden rounded-lg shadow-lg bg-gray-200">
                <Image 
                  src="https://picsum.photos/500/300?random=7" 
                  alt="Advertising" 
                  width={500} 
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">🎯 Advertising</h3>
              <p className="text-gray-600">
                Monitor ad performance with unique shortened URLs. Track which campaigns drive the most traffic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Start Shortening URLs Today</h2>
          <p className="text-lg mb-8 opacity-90">
            Join millions of users who trust BitLinks to shorten and track their URLs
          </p>
          <Link href="/generate" className="inline-block">
            <button className="bg-white text-purple-700 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition duration-200 text-lg cursor-pointer transform hover:scale-105 active:scale-95">
              Get Started Free
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
