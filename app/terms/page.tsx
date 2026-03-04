'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function TermsPage() {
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
          <h1 className="text-4xl font-bold text-[#0f0f0f] mb-8">Terms of Service</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-8">
              Last updated: March 2, 2026
            </p>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">1. Agreement to Terms</h2>
              <p className="text-gray-600 mb-4">
                By accessing or using our Platform, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">2. Intellectual Property</h2>
              <p className="text-gray-600 mb-4">
                The Platform and its original content, features, and functionality are and will remain the exclusive property of Bright Flow and its licensors. The Platform is protected by copyright, trademark, and other laws of both the United States and foreign countries.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">3. User Accounts</h2>
              <p className="text-gray-600 mb-4">
                When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Platform.
              </p>
              <p className="text-gray-600">
                You are responsible for safeguarding the password that you use to access the Platform. You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">4. User Content</h2>
              <p className="text-gray-600 mb-4">
                Our Platform allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material. You are responsible for the content that you post to the Platform, including its legality, reliability, and appropriateness.
              </p>
              <p className="text-gray-600">
                By posting content on the Platform, you grant us the right and license to use, modify, publicly perform, publicly display, reproduce, and distribute such content on and through the Platform. You retain any and all of your rights to any content you submit, post or display on or through the Platform.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">5. Prohibited Uses</h2>
              <p className="text-gray-600 mb-4">
                You may not use the Platform:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>In any way that violates any applicable federal, state, local, or international law or regulation</li>
                <li>To engage in any data mining, data harvesting, data extracting or any other similar activity in relation to this Platform</li>
                <li>To transmit any advertising or promotional material, including any "junk mail," "chain letter," "spam," or any other similar solicitation</li>
                <li>To impersonate or attempt to impersonate the Company, a Company employee, another user, or any other person or entity</li>
                <li>To engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the Platform</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">6. Limitation of Liability</h2>
              <p className="text-gray-600 mb-4">
                In no event shall Bright Flow, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Your access to or use of or inability to access or use the Platform</li>
                <li>Any conduct or content of any third party on the Platform</li>
                <li>Any content obtained from the Platform</li>
                <li>Unauthorized access, use or alteration of your transmissions or content</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">7. Termination</h2>
              <p className="text-gray-600 mb-4">
                We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
              </p>
              <p className="text-gray-600">
                Upon termination, your right to use the Platform will immediately cease. If you wish to terminate your account, you may simply discontinue using the Platform.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">8. Governing Law</h2>
              <p className="text-gray-600">
                These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">9. Changes to Terms</h2>
              <p className="text-gray-600 mb-4">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect.
              </p>
              <p className="text-gray-600">
                What constitutes a material change will be determined at our sole discretion. By continuing to access or use our Platform after those revisions become effective, you agree to be bound by the revised terms.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[#0f0f0f] mb-4">10. Contact Us</h2>
              <p className="text-gray-600">
                If you have any questions about these Terms, please contact us at support@brightflow.io.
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
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-[#0f0f0f]">Kebijakan Privasi</Link>
            <Link href="/terms" className="text-sm text-[#0f0f0f] font-medium">Ketentuan Layanan</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
