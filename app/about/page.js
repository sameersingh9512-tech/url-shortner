'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function About() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-purple-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">About BitLinks</h1>
          <p className="text-xl opacity-90">
            Empowering businesses and individuals to share their content smarter, faster, and more efficiently
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-800">Our Story</h2>
              <p className="text-gray-600 mb-4 text-lg">
                BitLinks was founded in 2024 with a simple mission: to make URL shortening fast, reliable, and accessible to everyone. We recognized that long, complex URLs were creating friction in digital communication across social media, email campaigns, and advertisements.
              </p>
              <p className="text-gray-600 mb-4 text-lg">
                What started as a passion project quickly evolved into a powerful platform trusted by millions of users worldwide. We built BitLinks to be intuitive, secure, and feature-rich, removing barriers to effective link sharing.
              </p>
              <p className="text-gray-600 text-lg">
                Today, BitLinks serves as the backbone for countless marketing campaigns, social media strategies, and digital initiatives across the globe.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg p-8 h-96 flex items-center justify-center">
              <span className="text-8xl">🔗</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">Our Mission</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Innovation</h3>
              <p className="text-gray-600">
                We continuously innovate to provide cutting-edge URL shortening solutions that meet evolving market demands and user expectations.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Security</h3>
              <p className="text-gray-600">
                Your data and links are protected by enterprise-grade security measures and advanced encryption technology.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in every aspect of our service, from user experience to customer support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">Why Choose BitLinks?</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="text-3xl">✅</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Instant Shortening</h3>
                <p className="text-gray-600">Create shortened URLs in milliseconds with our ultra-fast platform.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">✅</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Comprehensive Analytics</h3>
                <p className="text-gray-600">Track every click, geographic location, and user behavior with detailed insights.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">✅</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Custom Branding</h3>
                <p className="text-gray-600">Create branded short links that reflect your business identity and professionalism.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">✅</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">99.9% Uptime SLA</h3>
                <p className="text-gray-600">Enterprise-grade reliability ensures your links are always accessible.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">✅</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Advanced Security</h3>
                <p className="text-gray-600">Malware detection, phishing protection, and secure encryption for peace of mind.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">✅</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Free to Start</h3>
                <p className="text-gray-600">No credit card required. Start shortening URLs for free and upgrade anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-20 px-6 bg-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Our Team</h2>
          <p className="text-gray-600 text-lg mb-12">
            BitLinks is built by a passionate team of developers, designers, and marketing experts dedicated to delivering the best URL shortening experience.
          </p>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <p className="text-gray-600 text-lg">
              With combined experience in web development, cybersecurity, and digital marketing, our team brings world-class expertise to every aspect of BitLinks. We're committed to continuous improvement and staying ahead of industry trends.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Have Questions?</h2>
          <p className="text-lg mb-8 opacity-90">
            Get in touch with our team. We're here to help!
          </p>
          <Link href="/contact" className="inline-block">
            <button className="bg-white text-purple-700 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition duration-200 text-lg cursor-pointer transform hover:scale-105 active:scale-95">
              Contact Us
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 BitLinks. All rights reserved. | Built with ❤️ for smarter sharing</p>
        </div>
      </footer>
    </main>
  );
}
