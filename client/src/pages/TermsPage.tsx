import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Terms & Conditions</CardTitle>
          <CardDescription>Last updated: November 21, 2025</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 prose prose-sm max-w-none">
          <section>
            <h2 className="text-2xl font-semibold mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing and using Jobs Adda Freshers ("the Website"), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you should not use our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">2. Use License</h2>
            <p>
              Permission is granted to temporarily access the materials on Jobs Adda Freshers for personal, non-commercial use only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Modify or copy the materials without proper attribution</li>
              <li>Use the materials for any commercial purpose without prior written consent</li>
              <li>Attempt to reverse engineer any software or systems on this website</li>
              <li>Remove any copyright, trademark, or other proprietary notations</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
            </ul>
            <p>
              This license shall automatically terminate if you violate any of these restrictions and may be terminated by Jobs Adda Freshers at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">3. Acceptable Use</h2>
            <p>You agree to use Jobs Adda Freshers only for lawful purposes and in a way that does not infringe upon the rights of others. You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Post or transmit any unlawful, threatening, abusive, defamatory, or obscene content</li>
              <li>Impersonate any person or entity or misrepresent your affiliation with any person or entity</li>
              <li>Use automated systems (bots, scrapers, etc.) to access the website without permission</li>
              <li>Attempt to gain unauthorized access to any portion of the website or related systems</li>
              <li>Interfere with or disrupt the website or servers connected to the website</li>
              <li>Use the website to distribute spam, malware, or other harmful content</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">4. User Accounts and Security</h2>
            <p>
              Certain features of the website may require you to create an account (such as administrative access). You are responsible for:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use of your account</li>
              <li>Ensuring your account information is accurate and up-to-date</li>
            </ul>
            <p>
              We reserve the right to terminate accounts, remove or edit content at our sole discretion, especially in cases of Terms violations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">5. Intellectual Property Rights</h2>
            <p>
              Unless otherwise stated, Jobs Adda Freshers and/or its licensors own the intellectual property rights for all material on the website, except for company logos and trademarks which belong to their respective owners.
            </p>
            
            <h3 className="text-xl font-semibold mt-4 mb-2">Our Content</h3>
            <p>
              Original content created by Jobs Adda Freshers, including articles, guides, and website design, is protected by copyright. You may view and print content for personal use but may not republish, sell, or redistribute our content without permission.
            </p>

            <h3 className="text-xl font-semibold mt-4 mb-2">Third-Party Content</h3>
            <p>
              Company logos, trademarks, and job information sourced from third parties remain the property of their respective owners. We use this content for informational purposes only and do not claim ownership.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">6. Job Information and Applications</h2>
            <p>
              Jobs Adda Freshers provides job information for educational and informational purposes. We do not guarantee:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The accuracy or currentness of job listings</li>
              <li>That jobs listed are still accepting applications</li>
              <li>Interview calls or job placements for any listing</li>
              <li>The legitimacy of all third-party job postings</li>
            </ul>
            <p>
              Users are responsible for verifying job details directly with companies before applying. We are not responsible for any outcomes from job applications made through information found on our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">7. Third-Party Links and Services</h2>
            <p>
              Our website contains links to external websites and resources (company career pages, WhatsApp groups, YouTube channels, Telegram channels, etc.). These links are provided for your convenience and do not signify our endorsement of the linked websites.
            </p>
            <p>
              We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party websites. You acknowledge and agree that Jobs Adda Freshers shall not be responsible for any damage or loss caused by your use of any third-party websites or resources.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">8. Disclaimer of Warranties</h2>
            <p>
              The materials on Jobs Adda Freshers are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Implied warranties of merchantability or fitness for any particular purpose</li>
              <li>That the website will be uninterrupted, timely, secure, or error-free</li>
              <li>That the results obtained from using the website will be accurate or reliable</li>
              <li>That the quality of any products, services, information obtained will meet your expectations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">9. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, Jobs Adda Freshers shall not be liable for any damages (including, without limitation, damages for loss of data, loss of employment opportunities, business interruption, or other pecuniary loss) arising out of the use or inability to use our website, even if we have been notified of the possibility of such damage.
            </p>
            <p>
              In jurisdictions that do not allow the exclusion or limitation of liability for consequential or incidental damages, our liability shall be limited to the maximum extent permitted by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">10. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless Jobs Adda Freshers, its owners, operators, employees, and agents from and against any and all claims, liabilities, damages, losses, or expenses arising out of or in any way connected with:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your access to or use of the website</li>
              <li>Your violation of these Terms and Conditions</li>
              <li>Your violation of any third-party rights, including intellectual property rights</li>
              <li>Any claim that your use of the website caused damage to a third party</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">11. Privacy and Data Protection</h2>
            <p>
              Your use of Jobs Adda Freshers is also governed by our Privacy Policy. Please review our Privacy Policy to understand our practices regarding collection and use of your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">12. Advertising and Monetization</h2>
            <p>
              Jobs Adda Freshers may display advertisements and affiliate links. We use Google AdSense to serve advertisements on our platform. Your interaction with advertisements is subject to the advertiser's terms and privacy policies.
            </p>
            <p>
              We reserve the right to modify our advertising policies and revenue models at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">13. Content Removal and Moderation</h2>
            <p>
              We reserve the right to remove, modify, or refuse any content on our website at our sole discretion, including but not limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Outdated or inaccurate job listings</li>
              <li>Content that violates intellectual property rights</li>
              <li>Fraudulent or scam job postings</li>
              <li>Content that violates our Terms and Conditions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">14. Termination</h2>
            <p>
              We may terminate or suspend access to our website immediately, without prior notice or liability, for any reason, including but not limited to breach of these Terms and Conditions.
            </p>
            <p>
              Upon termination, your right to use the website will immediately cease. All provisions of the Terms which by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">15. Modifications to Terms</h2>
            <p>
              Jobs Adda Freshers reserves the right to revise these Terms and Conditions at any time. By continuing to access or use our website after revisions become effective, you agree to be bound by the revised terms.
            </p>
            <p>
              We will update the "Last updated" date at the top of this page when changes are made. We encourage you to review these Terms periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">16. Governing Law</h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">17. Severability</h2>
            <p>
              If any provision of these Terms and Conditions is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that these Terms will otherwise remain in full force and effect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">18. Entire Agreement</h2>
            <p>
              These Terms and Conditions, together with our Privacy Policy and Disclaimer, constitute the entire agreement between you and Jobs Adda Freshers regarding the use of our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">19. Contact Information</h2>
            <p>If you have any questions about these Terms and Conditions, please contact us:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Email: mahatheersyed786@gmail.com</li>
              <li>Website: Jobs Adda Freshers Contact Page</li>
            </ul>
          </section>

          <section className="mt-8 p-4 bg-muted rounded-lg">
            <p className="text-sm font-semibold">
              By using Jobs Adda Freshers, you acknowledge that you have read and understood these Terms and Conditions and agree to be bound by them.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
