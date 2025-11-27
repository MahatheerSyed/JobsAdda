import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <AlertCircle className="h-8 w-8 text-amber-500" />
            <div>
              <CardTitle className="text-3xl font-bold">Disclaimer</CardTitle>
              <CardDescription>Important Information About Jobs Adda Freshers</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 prose prose-sm max-w-none">
          <section>
            <h2 className="text-2xl font-semibold mb-3">1. General Information</h2>
            <p>
              Jobs Adda Freshers is an educational and informational platform designed to help fresh graduates and job seekers discover off-campus hiring opportunities. The information provided on this website is for general informational and educational purposes only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">2. Not a Recruitment Agency</h2>
            <p className="font-semibold text-amber-700 bg-amber-50 p-4 rounded-lg border border-amber-200">
              IMPORTANT: Jobs Adda Freshers is NOT a recruitment agency, job placement service, or hiring organization. We do not recruit candidates, conduct interviews, or make hiring decisions on behalf of any company.
            </p>
            <p>
              We are an information aggregation and sharing platform that collects and presents job opportunities from various public sources to help job seekers in their career search.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">3. Job Information Accuracy</h2>
            <p>
              While we strive to provide accurate and up-to-date information about job opportunities, we do not guarantee the accuracy, completeness, or reliability of any job posting or related information displayed on our website.
            </p>
            <p>Job details including but not limited to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Company names and contact information</li>
              <li>Job titles, descriptions, and requirements</li>
              <li>Salary ranges and benefits</li>
              <li>Application deadlines and selection processes</li>
              <li>Eligibility criteria and educational requirements</li>
              <li>Work locations and job types</li>
            </ul>
            <p>
              These details are sourced from publicly available information and may change without notice. We strongly recommend verifying all job details directly with the respective companies before applying.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">4. Company Logos and Trademarks</h2>
            <p>
              All company names, logos, trademarks, and brand names displayed on Jobs Adda Freshers are the property of their respective owners. The use of these logos and trademarks is solely for identification purposes and does not imply any endorsement, sponsorship, or affiliation between Jobs Adda Freshers and these companies.
            </p>
            <p>
              We respect intellectual property rights. If you are a company representative and wish to have your logo or information removed, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">5. No Employment Guarantee</h2>
            <p>
              Jobs Adda Freshers does not guarantee job placement, interview calls, or employment with any company featured on our platform. Success in job applications depends on individual qualifications, company requirements, and selection processes beyond our control.
            </p>
            <p>
              We do not charge any fees for accessing job information on our platform. Be cautious of any person or organization claiming to represent Jobs Adda Freshers and requesting payment for job placement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">6. Third-Party Links and External Resources</h2>
            <p>
              Our website contains links to third-party websites and resources, including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Official company career portals and application pages</li>
              <li>WhatsApp groups for job updates</li>
              <li>YouTube channels with preparation content</li>
              <li>Telegram channels for notifications</li>
              <li>Other external educational resources</li>
            </ul>
            <p>
              Jobs Adda Freshers is not responsible for the content, accuracy, privacy practices, or availability of these external websites and resources. Users access third-party links at their own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">7. Content Responsibility</h2>
            <p>
              All content on Jobs Adda Freshers, including job listings, articles, guides, and resources, is created and curated for educational and informational purposes. We aggregate publicly available job information and present it in an accessible format to help job seekers.
            </p>
            <p>
              We make reasonable efforts to verify information before publishing, but we cannot guarantee 100% accuracy due to the dynamic nature of job markets and hiring processes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">8. User Responsibility</h2>
            <p>Users of Jobs Adda Freshers are responsible for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Verifying all job details with official company sources before applying</li>
              <li>Ensuring they meet eligibility criteria before submitting applications</li>
              <li>Protecting their personal information when applying for jobs</li>
              <li>Being aware of potential job scams and fraudulent postings</li>
              <li>Following company-specific application instructions and deadlines</li>
              <li>Maintaining professional conduct in all job-related interactions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">9. Limitation of Liability</h2>
            <p>
              Jobs Adda Freshers, its owners, operators, and contributors shall not be held liable for:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Any loss or damage resulting from use of information on this website</li>
              <li>Inaccurate or outdated job information</li>
              <li>Failed job applications or unsuccessful interview outcomes</li>
              <li>Actions or policies of companies featured on our platform</li>
              <li>Content or practices of third-party websites linked from our platform</li>
              <li>Technical issues, downtime, or unavailability of our website</li>
              <li>Any fraudulent job postings or scam activities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">10. Fraud Alert</h2>
            <p className="font-semibold text-red-700 bg-red-50 p-4 rounded-lg border border-red-200">
              BEWARE OF SCAMS: Never pay money to anyone claiming to provide jobs through Jobs Adda Freshers. Legitimate companies do not charge fees for job applications. Report suspicious activities immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">11. Content Updates</h2>
            <p>
              Job information on our platform is updated regularly, but some listings may become outdated due to companies closing applications early or changing requirements. We recommend checking official company websites for the most current information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">12. Educational Purpose</h2>
            <p>
              This website is operated to help and guide fresh graduates in their job search journey. All content, including articles, job listings, and resources, is shared with the intention of:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Providing awareness about off-campus hiring opportunities</li>
              <li>Educating job seekers about application processes and requirements</li>
              <li>Offering career guidance and preparation resources</li>
              <li>Creating a centralized platform for job information discovery</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">13. Contact for Concerns</h2>
            <p>
              If you have concerns about any job listing, notice inaccurate information, or wish to report fraudulent activity, please contact us immediately at:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Email: mahatheersyed786@gmail.com</li>
              <li>Contact Form: Available on our Contact page</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">14. Acceptance of Terms</h2>
            <p>
              By using Jobs Adda Freshers, you acknowledge that you have read, understood, and agreed to this disclaimer. If you do not agree with any part of this disclaimer, please do not use our website.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
