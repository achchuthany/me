import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import ContactPage from "./pages/ContactPage";
import TeachingPage from "./pages/TeachingPage";
import WorkPage from "./pages/WorkPage";
import AdministrationPage from "./pages/AdministrationPage";

function App() {
  return (
    <Router>
      <div className="App min-h-screen bg-light-bg-primary dark:bg-dark-bg-primary transition-colors duration-300">
        <Navbar />
        <main className="transition-colors duration-300">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/teaching" element={<TeachingPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/administration" element={<AdministrationPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
