import { useEffect } from "react";
import workData from "../data/work.json";

const WorkPage = () => {
  useEffect(() => {
    document.title = "Work Experience - Achchuthan Yogarajah";
  }, []);

  return (
    <div className="min-h-screen bg-light-bg-primary dark:bg-dark-bg-primary transition-colors duration-300">
      <div className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
              Work Experience & Activities
            </h1>
            <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-3xl mx-auto">
              Professional journey, conference participation, creative
              contributions, and institutional development initiatives.
            </p>
          </div>

          {/* Work Experience */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-8">
                Professional Experience
              </h2>
              <div className="space-y-6">
                {workData.workExperience.map((job, index) => (
                  <div
                    key={index}
                    className={`bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border-l-4 ${
                      job.type === "current"
                        ? "border-primary-500"
                        : "border-light-border-primary dark:border-dark-border-primary"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400">
                        {job.title}
                      </h3>
                      {job.type === "current" && (
                        <span className="inline-block bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-3 py-1 rounded-full text-sm font-medium mt-2 sm:mt-0">
                          Current Position
                        </span>
                      )}
                    </div>
                    <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-2">
                      {job.organization}
                    </p>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary">
                      {job.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Conferences & Workshops */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-8">
                Conferences & Workshops Attended
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {workData.conferences.map((conference, index) => (
                  <div
                    key={index}
                    className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary hover:shadow-lg transition-shadow duration-300"
                  >
                    <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-3">
                      {conference.title}
                    </h3>
                    <div className="space-y-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      <p>
                        <span className="font-medium">Organizer:</span>{" "}
                        {conference.organizer}
                      </p>
                      <p>
                        <span className="font-medium">Date:</span>{" "}
                        {conference.date}
                      </p>
                      {conference.location && (
                        <p>
                          <span className="font-medium">Location:</span>{" "}
                          {conference.location}
                        </p>
                      )}
                      {conference.role && (
                        <p>
                          <span className="font-medium">Role:</span>{" "}
                          {conference.role}
                        </p>
                      )}
                      {conference.contribution && (
                        <p>
                          <span className="font-medium">Contribution:</span>{" "}
                          {conference.contribution}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Creative Work */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-8">
                Creative Work
              </h2>
              <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
                Websites, Book covers, Posters, Banners and other design work
              </p>
              <div className="grid gap-6 md:grid-cols-2">
                {workData.creativeWork.map((work, index) => (
                  <div
                    key={index}
                    className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary hover:shadow-lg transition-shadow duration-300"
                  >
                    <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-3">
                      {work.title}
                    </h3>
                    <div className="space-y-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      <p>
                        <span className="font-medium">Organization:</span>{" "}
                        {work.organization}
                      </p>
                      <p>
                        <span className="font-medium">Year:</span>{" "}
                        {work.year || work.period || work.years?.join(", ")}
                      </p>
                      <p>
                        <span className="font-medium">Type:</span> {work.type}
                      </p>
                      {work.deliverables && (
                        <div>
                          <p className="font-medium">Deliverables:</p>
                          <ul className="list-disc list-inside ml-4 mt-1">
                            {work.deliverables.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Institutional Development */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-8">
                Institutional Development
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {workData.institutionalDevelopment.map((project, index) => (
                  <div
                    key={index}
                    className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary hover:shadow-lg transition-shadow duration-300"
                  >
                    <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-3">
                      {project.title}
                    </h3>
                    <div className="space-y-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      <p>
                        <span className="font-medium">Organization:</span>{" "}
                        {project.organization}
                      </p>
                      <p>
                        <span className="font-medium">Period:</span>{" "}
                        {project.period}
                      </p>
                      <p>
                        <span className="font-medium">Role:</span>{" "}
                        {project.role}
                      </p>
                      {project.url && (
                        <p>
                          <span className="font-medium">URL:</span>{" "}
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 dark:text-primary-400 hover:underline"
                          >
                            {project.url}
                          </a>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default WorkPage;
