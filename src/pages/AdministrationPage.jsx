import { useEffect } from "react";
import administrationData from "../data/administration.json";

const AdministrationPage = () => {
  useEffect(() => {
    document.title = "Administration Roles - Achchuthan Yogarajah";
  }, []);

  return (
    <div className="min-h-screen bg-light-bg-primary dark:bg-dark-bg-primary transition-colors duration-300">
      <div className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
              Administrative Roles
            </h1>
            <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-3xl mx-auto">
              Leadership positions, committee memberships, and administrative
              responsibilities in academic and professional institutions.
            </p>
          </div>

          {/* Head Positions */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-8">
                Head Positions
              </h2>
              <div className="space-y-6">
                {administrationData.headPositions.map((position, index) => (
                  <div
                    key={index}
                    className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border-l-4 border-primary-500"
                  >
                    <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-3">
                      {position.title}
                    </h3>
                    <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-2">
                      {position.organization}
                    </p>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4">
                      {position.period}
                    </p>

                    {/* Key Responsibilities */}
                    <div className="mt-4">
                      <h4 className="font-semibold text-light-text-primary dark:text-dark-text-primary mb-3">
                        Key Responsibilities:
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-light-text-secondary dark:text-dark-text-secondary">
                        {administrationData.responsibilities.headDepartment.map(
                          (responsibility, idx) => (
                            <li key={idx}>{responsibility}</li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Member Positions */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-8">
                Member Positions
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {administrationData.memberPositions.map((position, index) => (
                  <div
                    key={index}
                    className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400 flex-1">
                        {position.title}
                      </h3>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ml-3 ${
                          position.type === "board"
                            ? "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
                            : position.type === "committee"
                            ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
                            : position.type === "society"
                            ? "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300"
                        }`}
                      >
                        {position.type}
                      </span>
                    </div>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary mb-2">
                      {position.organization}
                    </p>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      {position.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Detailed Responsibilities */}
          <section className="mb-16">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-8">
                Key Responsibilities by Role
              </h2>

              <div className="grid gap-8 lg:grid-cols-2">
                {/* Faculty Board Responsibilities */}
                <div className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary">
                  <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-4">
                    Faculty Board Member
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-light-text-secondary dark:text-dark-text-secondary">
                    {administrationData.responsibilities.facultyBoard.map(
                      (responsibility, idx) => (
                        <li key={idx}>{responsibility}</li>
                      )
                    )}
                  </ul>
                </div>

                {/* Digital Transformation Committee */}
                <div className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary">
                  <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-4">
                    Digital Transformation Committee
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-light-text-secondary dark:text-dark-text-secondary">
                    {administrationData.responsibilities.digitalTransformation.map(
                      (responsibility, idx) => (
                        <li key={idx}>{responsibility}</li>
                      )
                    )}
                  </ul>
                </div>

                {/* Technical Evaluation Committee */}
                <div className="bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg p-6 border border-light-border-primary dark:border-dark-border-primary lg:col-span-2">
                  <h3 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-4">
                    Technical Evaluation Committee
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-light-text-secondary dark:text-dark-text-secondary columns-1 lg:columns-2 gap-8">
                    {administrationData.responsibilities.technicalEvaluation.map(
                      (responsibility, idx) => (
                        <li key={idx} className="break-inside-avoid">
                          {responsibility}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Professional Impact */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-xl p-8">
              <h2 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
                Professional Impact
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {administrationData.headPositions.length}
                  </div>
                  <p className="text-light-text-secondary dark:text-dark-text-secondary">
                    Leadership Positions
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {administrationData.memberPositions.length}
                  </div>
                  <p className="text-light-text-secondary dark:text-dark-text-secondary">
                    Committee Memberships
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    6+
                  </div>
                  <p className="text-light-text-secondary dark:text-dark-text-secondary">
                    Years of Service
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AdministrationPage;
