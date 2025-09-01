import Hero from "../components/Hero";
import Projects from "../components/Projects";
import BlogPreview from "../components/BlogPreview";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Projects
        limit={3}
        showFilters={false}
        title="Latest Projects"
        description="A selection of my most recent work and achievements that showcase my latest skills and expertise."
      />
      <BlogPreview />
      <Contact />
    </div>
  );
};

export default Home;
