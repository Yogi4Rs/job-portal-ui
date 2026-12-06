import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const LAST_UPDATED = "December 6, 2026";

const COOKIE_TYPES = [
  {
    name: "Essential Cookies",
    description:
      "Required for the site to work. They keep you signed in, remember your session, and protect against fraudulent activity. These cannot be turned off.",
  },
  {
    name: "Preference Cookies",
    description:
      "Remember choices you make, such as your theme (light or dark mode) and saved job filters, so you don't have to set them again on every visit.",
  },
  {
    name: "Analytics Cookies",
    description:
      "Help us understand how visitors use JobPortal, such as which pages are visited most, so we can improve the experience. This data is aggregated and anonymous.",
  },
];

const SECTIONS = [
  {
    title: "What Are Cookies?",
    body: "Cookies are small text files stored on your device when you visit a website. They help the site remember information about your visit, making your next visit easier and the site more useful to you. JobPortal also uses similar technologies such as browser local storage.",
  },
  {
    title: "How We Use Cookies",
    body: "We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. By using JobPortal, you consent to our use of cookies in accordance with this policy.",
  },
  {
    title: "Managing Your Cookie Preferences",
    body: "You can manage or delete cookies through your browser settings at any time. Most browsers let you block or remove cookies, but please note that disabling essential cookies may prevent parts of JobPortal, such as signing in, from working correctly.",
  },
  {
    title: "Changes to This Policy",
    body: "We may update this Cookie Policy from time to time to reflect changes in our practices or for legal reasons. Any changes will be posted on this page with an updated revision date.",
  },
];

export const CookiePolicy = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const headingClass = isDark ? "text-white" : "text-gray-900";
  const bodyClass = isDark ? "text-gray-300" : "text-gray-600";

  return (
    <div
      className={`min-h-[calc(100vh-5rem)] py-12 transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
          : "bg-gradient-to-br from-gray-50 via-white to-primary-50"
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-primary-600 via-purple-600 to-primary-800 bg-clip-text text-transparent mb-2">
            Cookie Policy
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
          {SECTIONS.slice(0, 2).map((section) => (
            <section key={section.title}>
              <h2 className={`text-xl font-bold mb-3 ${headingClass}`}>
                {section.title}
              </h2>
              <p className={`leading-relaxed ${bodyClass}`}>{section.body}</p>
            </section>
          ))}

          <section>
            <h2 className={`text-xl font-bold mb-4 ${headingClass}`}>
              Types of Cookies We Use
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {COOKIE_TYPES.map((type) => (
                <div
                  key={type.name}
                  className={`rounded-xl border p-4 ${
                    isDark
                      ? "border-gray-700 bg-gray-900/40"
                      : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <h3 className={`font-semibold mb-2 ${headingClass}`}>
                    {type.name}
                  </h3>
                  <p className={`text-sm leading-relaxed ${bodyClass}`}>
                    {type.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {SECTIONS.slice(2).map((section) => (
            <section key={section.title}>
              <h2 className={`text-xl font-bold mb-3 ${headingClass}`}>
                {section.title}
              </h2>
              <p className={`leading-relaxed ${bodyClass}`}>{section.body}</p>
            </section>
          ))}

          <section>
            <h2 className={`text-xl font-bold mb-3 ${headingClass}`}>
              Contact Us
            </h2>
            <p className={`leading-relaxed ${bodyClass}`}>
              If you have any questions about this Cookie Policy, please{" "}
              <Link
                to="/contact"
                className="font-semibold text-primary-600 hover:text-primary-700 underline"
              >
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
