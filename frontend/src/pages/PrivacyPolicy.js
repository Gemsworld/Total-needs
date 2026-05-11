import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-gray-500 mb-8">TotalNeeds Limited</p>
          <p className="text-sm text-gray-400 mb-8">Effective Date: 4th May, 2026</p>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              TotalNeeds Limited ("we," "our," or "us") is committed to protecting and respecting your privacy. This Privacy Policy describes how we collect, use, disclose, store, and safeguard your personal information when you access or use the TotalNeeds mobile application and related services (the "App"). By accessing or using the App, you acknowledge that you have read, understood, and agree to the practices described in this Privacy Policy, and if you do not agree, you should discontinue use of the App immediately.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">About Our Services</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              TotalNeeds Limited operates a location-based services marketplace that connects users with nearby independent service providers, including but not limited to plumbers, electricians, technicians, healthcare professionals, and other skilled workers, and in doing so, we collect certain information necessary to facilitate these connections and improve our services.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Information We Collect</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We may collect personal information that you voluntarily provide to us when registering or using the App, including your full name, phone number, email address, and profile details, as well as information relating to your interactions within the App, such as service requests and communications with service providers.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Location Data</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We collect location data strictly when the App is actively in use, for the sole purpose of identifying and displaying nearby service providers and improving service matching; we do not engage in background tracking, and such collection is subject to your consent, which may be withdrawn at any time through your device settings.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Usage and Technical Information</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We may also automatically collect certain usage and technical information, including app usage data, device information, and log data, to help us understand how the App is used, enhance functionality, and maintain system security.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We use the information we collect to facilitate connections between users and service providers, operate and improve our services, maintain safety and security within the platform, provide customer support, and comply with applicable legal and regulatory obligations.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Information Sharing</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We do not sell your personal data to third parties and do not share your information for advertising purposes; however, we may share limited and necessary information with service providers to enable them to deliver requested services, with trusted third-party service providers who support our operations (such as hosting and infrastructure services) under appropriate confidentiality obligations, and where required by law, regulation, or legal process.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Data Retention</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We retain personal information only for as long as necessary to fulfill the purposes for which it was collected, including for legal, accounting, or reporting requirements, after which such data will be securely deleted or anonymized.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Data Security</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We implement reasonable administrative, technical, and organizational safeguards designed to protect your information against unauthorized access, loss, misuse, or alteration; however, no electronic system or method of transmission over the internet can be guaranteed to be completely secure, and therefore we cannot ensure absolute security.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Your Rights</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Subject to applicable laws, you have the right to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate or incomplete data</li>
              <li>Request deletion of your data</li>
              <li>Withdraw your consent to certain processing activities, including location data usage, at any time</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Children's Privacy</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              The App is not intended for use by individuals under the age of 18, and we do not knowingly collect personal information from children.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Third-Party Links</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Our services may contain links to or integrations with third-party platforms, and we are not responsible for the privacy practices or content of such third parties.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Policy Updates</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We reserve the right to update or modify this Privacy Policy at any time to reflect changes in our practices, legal requirements, or service offerings, and your continued use of the App following any such updates constitutes your acceptance of the revised Privacy Policy.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Contact Us</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, you may contact us via:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Email: <a href="mailto:Info@totalneeds.app" className="text-blue-600 hover:underline">Info@totalneeds.app</a></li>
              <li>Phone: <a href="tel:+2348053016616" className="text-blue-600 hover:underline">+234 805 301 6616</a></li>
            </ul>

            <div className="mt-10 p-6 bg-gray-50 rounded-xl">
              <p className="text-gray-700 font-medium">
                By using the App, you expressly consent to the collection, use, and disclosure of your information as described in this Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
