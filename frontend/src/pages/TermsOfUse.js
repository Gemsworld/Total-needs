import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Terms of Use
          </h1>
          <p className="text-gray-500 mb-8">TotalNeeds Limited</p>
          <p className="text-sm text-gray-400 mb-8">Effective Date: 4th May, 2026</p>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              Welcome to TotalNeeds Limited ("we," "our," or "us"). These Terms of Use ("Terms") govern your access to and use of the TotalNeeds mobile application and services (the "App"). By accessing or using the App, you acknowledge that you have read, understood, and agree to be bound by these Terms, and if you do not agree, you must discontinue use immediately.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">About TotalNeeds</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              TotalNeeds Limited operates as a local services marketplace platform that connects users ("Customers") with independent service providers ("Service Providers"), including but not limited to plumbers, electricians, technicians, healthcare professionals, and other skilled workers, and does not directly provide such services but acts solely as an intermediary facilitating connections between parties.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Eligibility and Registration</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              To use the App, you must be at least 18 years old, provide accurate and complete registration information, and comply with all applicable laws and regulations. The App utilizes location-based technology to connect users with nearby Service Providers, who operate as independent contractors and not as employees, agents, or representatives of TotalNeeds, and as such, we do not guarantee the quality, safety, legality, or suitability of any services rendered.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">User Responsibilities</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              By using the App, you agree to provide accurate information, treat Service Providers respectfully, fulfill all agreed payment obligations, and refrain from misuse of the platform, while Service Providers are required to provide accurate information, perform services professionally, and maintain all necessary licenses and qualifications. Pricing for services is determined by Service Providers or mutually agreed upon, and while TotalNeeds may charge service fees, it bears no responsibility for pricing disputes between users and providers.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Location Data and Privacy</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              The App uses location data solely to display nearby Service Providers, without background tracking, and only with user consent while the App is in use, and such data is not unnecessarily stored or shared with third parties. Your use of the App is also subject to our <Link to="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</Link>, and users may submit ratings and reviews, which we reserve the right to moderate or remove if deemed inappropriate.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Disclaimer of Warranties</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              All services are provided on an "as is" basis without warranties of any kind, and to the fullest extent permitted by law, TotalNeeds shall not be liable for any damages arising from services provided by third parties. Any disputes between users and Service Providers should be resolved directly between the parties, although we reserve the right to suspend or terminate accounts that violate these Terms.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Intellectual Property</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              All intellectual property rights in the App and its content remain the exclusive property of TotalNeeds Limited. We reserve the right to modify or update these Terms at any time, and continued use of the App constitutes acceptance of such changes.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Governing Law</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              These Terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Contact Us</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              For any inquiries, you may contact us via:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Email: <a href="mailto:Info@totalneeds.app" className="text-blue-600 hover:underline">Info@totalneeds.app</a></li>
              <li>Phone: <a href="tel:+2348053016616" className="text-blue-600 hover:underline">+234 805 301 6616</a></li>
            </ul>

            <div className="mt-10 p-6 bg-gray-50 rounded-xl">
              <p className="text-gray-700 font-medium">
                By continuing to use the App, you expressly acknowledge and agree to these Terms in their entirety.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
