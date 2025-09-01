import profileData from "../data/profile.json";
import skillsData from "../data/skills.json";

const About = () => {
  return (
    <section className="py-16 lg:py-24 bg-light-bg-primary dark:bg-dark-bg-primary transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4 lg:mb-6">
            About Me
          </h2>
          <p className="text-lg lg:text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-3xl mx-auto leading-relaxed">
            Get to know me better - my journey, skills, and what drives me as a
            developer.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-16 lg:mb-20">
          {/* Personal Info */}
          <div className="space-y-6">
            <h3 className="text-2xl lg:text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
              Hello, I'm {profileData.name.split(" ")[0]}
            </h3>
            <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
              <p className="text-light-text-secondary dark:text-dark-text-secondary leading-relaxed text-base lg:text-lg">
                {profileData.bio}
              </p>
              <p className="text-light-text-secondary dark:text-dark-text-secondary leading-relaxed text-base lg:text-lg">
                Based in {profileData.location}, I'm passionate about creating
                digital experiences that not only look great but also solve
                real-world problems. I believe in clean code, intuitive design,
                and the power of collaboration.
              </p>
              <p className="text-light-text-secondary dark:text-dark-text-secondary leading-relaxed text-base lg:text-lg">
                When I'm not coding, you can find me exploring new technologies,
                contributing to open-source projects, or sharing my knowledge
                through blog posts and community involvement.
              </p>
            </div>

            {/* Contact Info */}
            <div className="mt-8 p-6 lg:p-8 bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl border border-light-border-primary dark:border-dark-border-primary transition-colors duration-300 shadow-sm hover:shadow-md">
              <h4 className="text-lg lg:text-xl font-semibold text-light-text-primary dark:text-dark-text-primary mb-4 lg:mb-6">
                Let's Connect
              </h4>
              <div className="space-y-4">
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3 flex-shrink-0"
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
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">
                    {profileData.location}
                  </span>
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-light-text-secondary dark:text-dark-text-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300"
                  >
                    {profileData.email}
                  </a>
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0 0V3"
                    />
                  </svg>
                  <a
                    href={`https://${profileData.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light-text-secondary dark:text-dark-text-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300"
                  >
                    {profileData.website}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Image Placeholder */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-72 h-72 lg:w-80 lg:h-80 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-center">
                <div className="w-24 h-24 lg:w-32 lg:h-32 mx-auto rounded-full bg-primary-600 dark:bg-primary-500 flex items-center justify-center mb-4 shadow-md">
                  <span className="text-2xl lg:text-4xl font-bold text-white">
                    {profileData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <p className="text-primary-700 dark:text-primary-300 font-medium text-sm lg:text-base">
                  Profile Image Placeholder
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-light-text-primary dark:text-dark-text-primary text-center mb-8 lg:mb-12">
            Skills & Technologies
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {Object.entries(skillsData.skills).map(([category, skills]) => (
              <SkillCategory key={category} title={category} skills={skills} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillCategory = ({ title, skills }) => {
  return (
    <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary border border-light-border-primary dark:border-dark-border-primary rounded-xl p-6 lg:p-8 transition-colors duration-300 shadow-sm hover:shadow-md">
      <h4 className="text-lg lg:text-xl font-semibold text-light-text-primary dark:text-dark-text-primary mb-4 lg:mb-6 capitalize">
        {title}
      </h4>
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm lg:text-base font-medium text-light-text-secondary dark:text-dark-text-secondary">
                {skill.name}
              </span>
              <span className="text-xs lg:text-sm text-light-text-tertiary dark:text-dark-text-tertiary font-medium">
                {skill.level}%
              </span>
            </div>
            <div className="w-full bg-light-bg-tertiary dark:bg-dark-bg-tertiary rounded-full h-2 lg:h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500 h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
