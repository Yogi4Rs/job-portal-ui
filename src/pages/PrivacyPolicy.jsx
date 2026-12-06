import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const LAST_UPDATED = "December 6, 2026";

const SECTIONS = [
  {
    title: "1. Introduction",
    body: "JobPortal (\"we\", \"us\", \"our\") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services. By using JobPortal, you agree to the practices described in this policy.",
  },
  {
    title: "2. Information We Collect",
    list: [
      "Account information: your name, email address, password, and role (job seeker, employer, or administrator).",
      "Profile information: resume details, skills, work history, education, and job preferences.",
      "Employer information: company name, job postings, and applicant communications.",
      "Application data: jobs you have applied to or saved.",
      "Usage data: pages visited, device and browser type, and general interaction data collected via cookies and similar technologies.",
      "Communications: messages you send us through our contact form.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    list: [
      "To create and manage your account and provide our services.",
      "To match job seekers with employers and process job applications.",
      "To respond to your inquiries and provide customer support.",
      "To improve, personalize, and secure the platform.",
      "To send service-related notifications.",
      "To comply with legal obligations.",
    ],
  },
  {
    title: "4. Sharing of Information",
    body: "We do not sell your personal data. When you apply for a job, your application and profile information are shared with the relevant employer. We may also share information with trusted service providers who help us operate the platform, and when required by law or to protect the rights, safety, and property of JobPortal and its users.",
  },
  {
    title: "5. Cookies and Tracking Technologies",
    body: "We use cookies and similar technologies, such as browser local storage, to keep you signed in, remember your preferences, and analyze site usage. You can manage cookies through your browser settings. For details, see our Cookie Policy.",
    link: { to: "/cookie-policy", label: "Cookie Policy" },
  },
  {
    title: "6. Data Retention",
    body: "We retain your personal information only for as long as necessary to provide our services and fulfil the purposes described in this policy, unless a longer retention period is required by law. You may request deletion of your account at any time.",
  },
  {
    title: "7. Data Security",
    body: "We use reasonable administrative and technical safeguards to protect your information. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
  },
  {
    title: "8. Your Rights",
    list: [
      "Access the personal information we hold about you.",
      "Correct inaccurate or incomplete information.",
      "Request deletion of your personal information.",
      "Object to or restrict certain processing.",
      "Request a portable copy of your data.",
      "Withdraw consent at any time where processing is based on consent.",
    ],
  },
  {
    title: "9. Children's Privacy",
    body: "JobPortal is not intended for individuals under the age of 16. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us and we will delete it.",
  },
  {
    title: "10. Changes to This Policy",
    body: "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. Continued use of JobPortal after changes constitutes acceptance of the updated policy.",
  },
];

export const PrivacyPolicy = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const headingClass = isDark ? "text-white" : "text-gray-900";
  const bodyClass = isDark ? "text-gray-300" : "text-gray-600";
  const linkClass =
    "font-semibold text-primary-600 hover:text-primary-700 underline";

  return (
    <div
      className={`min-h-[calc(100vh-5rem)] py-12 transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
          : "bg-gradient-to-br from-gray-50 via-white to-primary-50"
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center px-4 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-700 hover:to-purple-700 transition-all duration-300"
          >
            <span aria-hidden="true" className="mr-2">
              &larr;
            </span>
            Home
          </Link>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-primary-600 via-purple-600 to-primary-800 bg-clip-text text-transparent mb-2">
            Privacy Policy
          </h1>
          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        <div
          className={`rounded-3xl shadow-2xl border p-6 sm:p-8 space-y-8 transition-colors duration-300 ${
            isDark
              ? "bg-gray-800/80 border-gray-700/20"
              : "bg-white/80 border-white/20"
          }`}
        >
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className={`text-xl font-bold mb-3 ${headingClass}`}>
                {section.title}
              </h2>
              {section.body && (
                <p className={`leading-relaxed ${bodyClass}`}>
                  {section.body}
                  {section.link && (
                    <>
                      {" "}
                      <Link to={section.link.to} className={linkClass}>
                        {section.link.label}
                      </Link>
                      .
                    </>
                  )}
                </p>
              )}
              {section.list && (
                <ul
                  className={`list-disc pl-6 space-y-2 leading-relaxed ${bodyClass}`}
                >
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section>
            <h2 className={`text-xl font-bold mb-3 ${headingClass}`}>
              11. Contact Us
            </h2>
            <p className={`leading-relaxed ${bodyClass}`}>
              If you have any questions about this Privacy Policy, please{" "}
              <Link to="/contact" className={linkClass}>
                contact us
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
