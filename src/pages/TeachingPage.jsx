import { useEffect } from "react";
import teachingData from "../data/teaching.json";

const TeachingPage = () => {
  useEffect(() => {
    document.title = "Teaching - Achchuthan Yogarajah";
  }, []);

  return (
    <div className="min-h-screen bg-light-bg-primary dark:bg-dark-bg-primary transition-colors duration-300">
      <div className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
              Teaching Experience
            </h1>
            <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-3xl mx-auto">
              Comprehensive overview of my academic teaching experience across
              undergraduate, diploma, and professional development programs.
            </p>
          </div>

          {/* Undergraduate Teaching */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
                {teachingData.undergraduate.title}
              </h2>
              <div className="mb-6">
                <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-2">
                  <span className="font-semibold">Institution:</span>{" "}
                  {teachingData.undergraduate.institution}
                </p>
                <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary">
                  <span className="font-semibold">Period:</span>{" "}
                  {teachingData.undergraduate.period}
                </p>
              </div>
              <div className="grid gap-4">
                {teachingData.undergraduate.courses.map((course, index) => (
                  <div
                    key={index}
                    className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary"
                  >
                    <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-2">
                      {course.code} - {course.title}
                    </h3>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary">
                      Academic Year: {course.year}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* National Diploma Teaching */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
                {teachingData.nationalDiploma.title}
              </h2>
              <div className="mb-6">
                <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-2">
                  <span className="font-semibold">Institution:</span>{" "}
                  {teachingData.nationalDiploma.institution}
                </p>
                <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary">
                  <span className="font-semibold">Period:</span>{" "}
                  {teachingData.nationalDiploma.period}
                </p>
              </div>
              <div className="grid gap-4">
                {teachingData.nationalDiploma.courses.map((course, index) => (
                  <div
                    key={index}
                    className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary"
                  >
                    <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-2">
                      {course.code} - {course.title}
                    </h3>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary">
                      Academic Years: {course.years.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Higher National Diploma Teaching */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
                {teachingData.higherNationalDiploma.title}
              </h2>
              <div className="mb-6">
                <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-2">
                  <span className="font-semibold">Institution:</span>{" "}
                  {teachingData.higherNationalDiploma.institution}
                </p>
                <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary">
                  <span className="font-semibold">Position:</span>{" "}
                  {teachingData.higherNationalDiploma.position}
                </p>
              </div>
              <div className="grid gap-4">
                {teachingData.higherNationalDiploma.courses.map(
                  (course, index) => (
                    <div
                      key={index}
                      className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary"
                    >
                      <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-2">
                        {course.code} - {course.title}
                      </h3>
                      <p className="text-light-text-secondary dark:text-dark-text-secondary">
                        Academic Year: {course.year}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </section>

          {/* Resource Person */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
                {teachingData.resourcePerson.title}
              </h2>
              <div className="grid gap-6">
                {teachingData.resourcePerson.workshops.map(
                  (workshop, index) => (
                    <div
                      key={index}
                      className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary"
                    >
                      <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-3">
                        {workshop.title}
                      </h3>
                      <p className="text-light-text-secondary dark:text-dark-text-secondary mb-2">
                        <span className="font-semibold">Audience:</span>{" "}
                        {workshop.audience}
                      </p>
                      <p className="text-light-text-secondary dark:text-dark-text-secondary">
                        <span className="font-semibold">Date:</span>{" "}
                        {workshop.date || workshop.year}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TeachingPage;
