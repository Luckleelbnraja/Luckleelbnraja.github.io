import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ProjectDocPage from './pages/ProjectDocPage.jsx';
import ResumePage from './pages/ResumePage.jsx';
import CvPage from './pages/CvPage.jsx';
import { parseHashRoute } from './utils/hashRouter.js';

export default function App() {
  const [route, setRoute] = useState(() => parseHashRoute());

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseHashRoute();
      setRoute(nextRoute);

      if (nextRoute.name === 'home' && nextRoute.section) {
        window.setTimeout(() => {
          document.getElementById(nextRoute.section)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    switch (route.name) {
      case 'projects':
        return <ProjectsPage key="projects" />;
      case 'project-doc':
        return <ProjectDocPage key={`doc-${route.slug}`} slug={route.slug} />;
      case 'resume':
        return <ResumePage key="resume" />;
      case 'cv':
        return <CvPage key="cv" />;
      case 'home':
      default:
        return <HomePage key="home" />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg text-primary">
      <Navbar route={route} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}
