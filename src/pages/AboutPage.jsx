import About from "../components/About";
import Experience from "../components/Experience";
import Education from "../components/Education";

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-16 bg-light-bg-primary dark:bg-dark-bg-primary transition-colors duration-300">
      <About />
      <Experience />
      <Education />
    </div>
  );
};

export default AboutPage;
