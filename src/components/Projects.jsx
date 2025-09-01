import { useState } from "react";
import { Link } from "react-router-dom";
import projectsData from "../data/projects.json";

const Projects = ({
  limit,
  showFilters = true,
  title = "My Projects",
  description = "A showcase of my recent work and personal projects that demonstrate my skills and passion for development.",
}) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(projectsData.projects.map((project) => project.category)),
  ];

  let filteredProjects =
    selectedCategory === "All"
      ? projectsData.projects
      : projectsData.projects.filter(
          (project) => project.category === selectedCategory
        );

  // Apply limit if specified
  if (limit) {
    filteredProjects = filteredProjects.slice(0, limit);
  }

  return (
    <section className="py-16 lg:py-24 bg-light-bg-primary dark:bg-dark-bg-primary transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4 lg:mb-6">
            {title}
          </h2>
          <p className="text-lg lg:text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-3xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        {/* Category Filter */}
        {showFilters && (
          <div className="flex flex-wrap justify-center gap-3 lg:gap-4 mb-8 lg:mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 lg:px-6 py-2 lg:py-3 rounded-full font-medium transition-all duration-300 text-sm lg:text-base ${
                  selectedCategory === category
                    ? "bg-primary-600 text-white shadow-lg transform scale-105"
                    : "bg-light-bg-secondary dark:bg-dark-bg-secondary border border-light-border-primary dark:border-dark-border-primary text-light-text-secondary dark:text-dark-text-secondary hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:border-primary-200 dark:hover:border-primary-800 hover:scale-105"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* View All Projects Link - Only show when limiting projects */}
        {limit && (
          <div className="text-center mt-8 lg:mt-12">
            <Link
              to="/projects"
              className="inline-flex items-center px-6 lg:px-8 py-3 lg:py-4 border-2 border-primary-600 text-primary-600 dark:text-primary-400 dark:border-primary-400 font-medium rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300 hover:scale-105 text-sm lg:text-base"
            >
              View All Projects
              <svg
                className="ml-2 w-4 h-4 lg:w-5 lg:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary border border-light-border-primary dark:border-dark-border-primary rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group hover:scale-105">
      {/* Project Image */}
      <div className="relative h-44 lg:h-48 bg-light-bg-tertiary dark:bg-dark-bg-tertiary overflow-hidden">
        {!imageError ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800">
            <div className="text-center">
              <svg
                className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-primary-600 dark:text-primary-400 mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
              <p className="text-primary-700 dark:text-primary-300 text-xs lg:text-sm font-medium">
                Project Image
              </p>
            </div>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-3 lg:top-4 left-3 lg:left-4">
          <span
            className={`px-2 lg:px-3 py-1 text-xs font-medium rounded-full shadow-sm ${
              project.status === "Completed"
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-3 lg:top-4 right-3 lg:right-4">
            <span className="px-2 lg:px-3 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 shadow-sm">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="p-4 lg:p-6 space-y-4">
        {/* Header */}
        <div>
          <h3 className="text-lg lg:text-xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2 line-clamp-2">
            {project.title}
          </h3>
          <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm lg:text-base leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Technologies */}
        <div>
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech, index) => (
              <span
                key={index}
                className="px-2 lg:px-3 py-1 bg-light-bg-tertiary dark:bg-dark-bg-tertiary border border-light-border-secondary dark:border-dark-border-secondary text-light-text-tertiary dark:text-dark-text-tertiary text-xs lg:text-sm rounded-md font-medium"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 lg:px-3 py-1 bg-light-bg-tertiary dark:bg-dark-bg-tertiary border border-light-border-secondary dark:border-dark-border-secondary text-light-text-tertiary dark:text-dark-text-tertiary text-xs lg:text-sm rounded-md font-medium">
                +{project.technologies.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Links */}
        <div className="flex gap-2 lg:gap-3 pt-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary hover:text-primary-600 dark:hover:text-primary-400 border border-light-border-primary dark:border-dark-border-primary rounded-lg hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300 hover:scale-105"
            >
              <svg
                className="w-3 h-3 lg:w-4 lg:h-4 mr-1 lg:mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-3 lg:px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs lg:text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg"
            >
              <svg
                className="w-3 h-3 lg:w-4 lg:h-4 mr-1 lg:mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;
