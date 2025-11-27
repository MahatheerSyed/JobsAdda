import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Privacy Policy</CardTitle>
          <CardDescription>Last updated: November 21, 2025</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 prose prose-sm max-w-none">
          <section>
            <h2 className="text-2xl font-semibold mb-3">1. Introduction</h2>
            <p>
              Welcome to Jobs Adda Freshers ("we," "our," or "us"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">2. Information We Collect</h2>
            <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
            
            <h3 className="text-xl font-semibold mt-4 mb-2">Personal Data</h3>
            <p>
              While using our website, we may collect personally identifiable information, such as your name and email address when you voluntarily provide it through our contact form or other interactions with our site.
            </p>

            <h3 className="text-xl font-semibold mt-4 mb-2">Usage Data</h3>
            <p>
              We automatically collect certain information when you visit, use, or navigate the website. This information may include your IP address, browser type, operating system, access times, and the pages you have viewed directly before and after accessing the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">3. Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our website and store certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier.
            </p>
            <p>
              You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website effectively.
            </p>
            
            <h3 className="text-xl font-semibold mt-4 mb-2">Session Cookies</h3>
            <p>We use session cookies to operate our website and maintain user sessions for administrative access.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">4. Google AdSense and Third-Party Advertising</h2>
            <p>
              We use Google AdSense to display advertisements on our website. Google AdSense uses cookies to serve ads based on your prior visits to our website or other websites on the Internet.
            </p>
            <p>
              Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to our site and/or other sites on the Internet. You may opt out of personalized advertising by visiting{" "}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                Google Ads Settings
              </a>
              .
            </p>
            <p>
              Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to our website. These third-party vendors may collect and use information about your visits to this and other websites to provide advertisements about goods and services of interest to you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">5. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites, including job application portals, company career pages, WhatsApp groups, YouTube channels, Telegram channels, and other external resources. We are not responsible for the privacy practices or content of these third-party sites.
            </p>
            <p>
              When you click on external links provided in job listings, you will be directed to third-party websites. We strongly advise you to review the Privacy Policy of every site you visit. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">6. How We Use Your Information</h2>
            <p>We use the information we collect in the following ways:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To operate and maintain our website</li>
              <li>To improve user experience and website functionality</li>
              <li>To respond to your inquiries and provide customer support</li>
              <li>To send you administrative information and updates</li>
              <li>To monitor and analyze usage and trends</li>
              <li>To detect, prevent, and address technical issues</li>
              <li>To display relevant advertisements through Google AdSense</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">7. Data Security</h2>
            <p>
              We use administrative, technical, and physical security measures to protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">8. Children's Privacy</h2>
            <p>
              Our website is not intended for children under the age of 13. We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us so we can delete such information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">9. Your Data Protection Rights</h2>
            <p>Depending on your location, you may have the following rights regarding your personal information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The right to access – You have the right to request copies of your personal data</li>
              <li>The right to rectification – You have the right to request correction of inaccurate information</li>
              <li>The right to erasure – You have the right to request deletion of your personal data</li>
              <li>The right to restrict processing – You have the right to request restriction of processing your personal data</li>
              <li>The right to data portability – You have the right to request transfer of your data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">10. Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this Privacy Policy.
            </p>
            <p>
              You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">11. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>By email: mahatheersyed786@gmail.com</li>
              <li>By visiting our Contact page</li>
            </ul>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
