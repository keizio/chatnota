'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#00E6B8] rounded-lg flex items-center justify-center">
                <span className="text-[#0f0f0f] font-bold text-lg">Φ</span>
              </div>
              <span className="text-xl font-bold text-[#0f0f0f]">Bright Flow</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" className="text-[#0f0f0f] hover:text-[#00E6B8]">
                  Masuk
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-[#00E6B8] text-[#0f0f0f] hover:bg-[#00e6b8] font-semibold">
                  Daftar Gratis
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-[#0f0f0f] mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-8">
              Last updated: March 2, 2026
            </p>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">1. Introduction</h2>
              <p className="text-gray-600 mb-4">
                At Bright Flow, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.
              </p>
              <p className="text-gray-600">
                Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the platform.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">2. Information We Collect</h2>
              <p className="text-gray-600 mb-4">We may collect personal information that you voluntarily provide to us when you:</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Register on the Platform</li>
                <li>Express an interest in obtaining information about us or our products and services</li>
                <li>Participate in activities on the Platform</li>
                <li>Contact us</li>
              </ul>
              <p className="text-gray-600 mt-4">
                The personal information that we collect depends on the context of your interactions with us and the Platform, the choices you make, and the products and features you use.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">3. How We Use Your Information</h2>
              <p className="text-gray-600 mb-4">
                We use personal information collected via our Platform for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>To facilitate account creation and logon process</li>
                <li>To send administrative information to you</li>
                <li>To fulfill and manage your orders</li>
                <li>To post testimonials</li>
                <li>To request feedback</li>
                <li>To protect our Services</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">4. Sharing Your Information</h2>
              <p className="text-gray-600 mb-4">
                We only share information with the following third parties:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Cloud Computing Services</li>
                <li>Data Visualization Services</li>
                <li>User Account Registration & Authentication Services</li>
                <li>Website Hosting</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">5. Cookies and Tracking Technologies</h2>
              <p className="text-gray-600">
                We may use cookies and similar tracking technologies (like web beacons and pixels) to access or store information. Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Policy.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">6. Data Security</h2>
              <p className="text-gray-600">
                We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third parties will not be able to defeat our security, and improperly collect, access, steal, or modify your information.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">7. Your Privacy Rights</h2>
              <p className="text-gray-600 mb-4">
                Depending on your location, you may have the following rights:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>The right to request access to your personal information</li>
                <li>The right to request correction or deletion of your personal information</li>
                <li>The right to object to processing of your personal information</li>
                <li>The right to request restriction of processing your personal information</li>
                <li>The right to request transfer of your personal information</li>
                <li>The right to withdraw your consent</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">8. Contact Us</h2>
              <p className="text-gray-600">
                If you have questions or comments about this policy, you may email us at support@brightflow.io.
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Bright Flow. Semua hak dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-sm text-[#0f0f0f] font-medium">Kebijakan Privasi</Link>
            <Link href="/terms" className="text-sm text-gray-500 hover:text-[#0f0f0f]">Ketentuan Layanan</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
