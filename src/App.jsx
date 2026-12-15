import { HelmetProvider, Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import Research from './components/Research';
import Experience from './components/Experience';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { profile } from './data/content';

const title = `${profile.name} · PhD Researcher in AI for Medical Imaging`;
const description =
  'PhD researcher at UTRGV building agentic AI systems that detect and correct errors in 3D medical image segmentation. Open to ML research internships.';

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content="PhD, machine learning, computer vision, medical imaging, segmentation, agentic AI, LangGraph, research internship, UTRGV" />
        <meta name="author" content={profile.name} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="profile" />
        <meta name="twitter:card" content="summary" />
      </Helmet>
      <Header />
      <main>
        <Hero />
        <Research />
        <Experience />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </HelmetProvider>
  );
}

export default App;
