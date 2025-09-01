import { useState } from "react";
import educationData from "../data/education.json";

const Education = () => {
  const [activeTab, setActiveTab] = useState("education");

  return (
    <section className="py-20 bg-light-bg-secondary dark:bg-dark-bg-secondary transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
            Education & Certifications
          </h2>
          <p className="text-lg text-light-text-tertiary dark:text-dark-text-secondary max-w-3xl mx-auto">
            My educational background and professional certifications that have
            shaped my expertise.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-light-bg-tertiary dark:bg-dark-bg-tertiary rounded-lg p-1 flex">
            <button
              onClick={() => setActiveTab("education")}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === "education"
                  ? "bg-primary-600 text-white shadow-lg"
                  : "text-light-text-secondary dark:text-dark-text-secondary hover:text-primary-600 dark:hover:text-primary-400"
              }`}
            >
              Education
            </button>
            <button
              onClick={() => setActiveTab("certifications")}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === "certifications"
                  ? "bg-primary-600 text-white shadow-lg"
                  : "text-light-text-secondary dark:text-dark-text-secondary hover:text-primary-600 dark:hover:text-primary-400"
              }`}
            >
              Certifications
            </button>
          </div>
        </div>

        {/* Education Content */}
        {activeTab === "education" && (
          <div className="space-y-8">
            {educationData.education.map((edu, index) => (
              <div
                key={edu.id}
                className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-xl p-8 shadow-lg dark:shadow-dark transition-all duration-300 hover:shadow-xl dark:hover:shadow-dark-lg animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-xl text-primary-600 dark:text-primary-400 font-semibold mb-2">
                      {edu.institution}
                    </p>
                    <p className="text-light-text-tertiary dark:text-dark-text-tertiary mb-4">
                      {edu.location} • {edu.startDate} - {edu.endDate}
                    </p>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
                      Field of Study: {edu.field} • Grade: {edu.gpa}
                    </p>
                  </div>
                </div>

                {/* Achievements */}
                {edu.achievements && edu.achievements.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-light-text-primary dark:text-dark-text-primary mb-3">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-2">
                      {edu.achievements.map((achievement, idx) => (
                        <li
                          key={idx}
                          className="flex items-start text-light-text-secondary dark:text-dark-text-secondary"
                        >
                          <span className="text-primary-600 dark:text-primary-400 mr-2 text-xl">
                            •
                          </span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Coursework */}
                {edu.coursework && edu.coursework.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-light-text-primary dark:text-dark-text-primary mb-3">
                      Relevant Coursework:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Certifications Content */}
        {activeTab === "certifications" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {educationData.certifications.map((cert, index) => (
              <div
                key={cert.id}
                className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-xl p-6 shadow-lg dark:shadow-dark transition-all duration-300 hover:shadow-xl dark:hover:shadow-dark-lg hover:scale-105 transform animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center mr-4">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary">
                      {cert.name}
                    </h3>
                    <p className="text-primary-600 dark:text-primary-400 font-semibold">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-light-text-tertiary dark:text-dark-text-tertiary">
                  <p>
                    <span className="font-medium">Issued:</span> {cert.date}
                  </p>
                  <p>
                    <span className="font-medium">Valid Until:</span>{" "}
                    {cert.validUntil}
                  </p>
                  {cert.credentialId && (
                    <p>
                      <span className="font-medium">ID:</span>{" "}
                      {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Education;
