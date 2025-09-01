import experienceData from "../data/experience.json";

const Experience = () => {
  return (
    <section className="py-20 bg-light-bg-tertiary dark:bg-dark-bg-tertiary transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-light-text-tertiary dark:text-dark-text-secondary max-w-3xl mx-auto">
            My professional journey and the experiences that have shaped my
            career in education and software development.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-800" />

            {experienceData.experiences.map((experience, index) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                isLast={index === experienceData.experiences.length - 1}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ExperienceCard = ({ experience, isLast, index }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "Present";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    const diffInMonths =
      (end.getFullYear() - start.getFullYear()) * 12 +
      end.getMonth() -
      start.getMonth();

    const years = Math.floor(diffInMonths / 12);
    const months = diffInMonths % 12;

    let duration = "";
    if (years > 0) {
      duration += `${years} year${years > 1 ? "s" : ""}`;
    }
    if (months > 0) {
      if (duration) duration += " ";
      duration += `${months} month${months > 1 ? "s" : ""}`;
    }

    return duration || "1 month";
  };

  return (
    <div
      className={`relative ${!isLast ? "pb-12" : ""} animate-slide-up`}
      style={{ animationDelay: `${index * 200}ms` }}
    >
      {/* Timeline dot */}
      <div className="absolute left-6 w-4 h-4 bg-primary-600 dark:bg-primary-500 rounded-full border-4 border-light-bg-primary dark:border-dark-bg-primary z-10 shadow-lg" />

      {/* Content */}
      <div className="ml-20">
        <div className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-xl shadow-lg dark:shadow-dark p-6 hover:shadow-xl dark:hover:shadow-dark-lg transition-all duration-300 hover:scale-105 transform">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary mb-1">
                {experience.position}
              </h3>
              <div className="flex items-center text-primary-600 dark:text-primary-400 font-medium mb-2">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H7m2 0v-4a2 2 0 012-2h2a2 2 0 012 2v4"
                  />
                </svg>
                {experience.company}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-light-text-tertiary dark:text-dark-text-tertiary">
                <div className="flex items-center">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {experience.location}
                </div>
                <span className="hidden sm:inline">•</span>
                <div className="flex items-center">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6m-6 0l-.5 8a2 2 0 001.5 2h3a2 2 0 001.5-2L16 7"
                    />
                  </svg>
                  {calculateDuration(experience.startDate, experience.endDate)}
                </div>
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex items-center text-sm font-medium">
                {experience.current && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 mr-2">
                    Current
                  </span>
                )}
                <span className="text-light-text-secondary dark:text-dark-text-secondary">
                  {formatDate(experience.startDate)} -{" "}
                  {formatDate(experience.endDate)}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4 leading-relaxed">
            {experience.description}
          </p>

          {/* Technologies */}
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-light-text-primary dark:text-dark-text-primary mb-2">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 text-sm rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h4 className="text-sm font-semibold text-light-text-primary dark:text-dark-text-primary mb-2">
              Key Achievements
            </h4>
            <ul className="space-y-1">
              {experience.achievements.map((achievement, index) => (
                <li
                  key={index}
                  className="flex items-start text-sm text-light-text-secondary dark:text-dark-text-secondary"
                >
                  <svg
                    className="w-4 h-4 text-primary-600 dark:text-primary-400 mr-2 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
