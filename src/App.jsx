import { HelmetProvider, Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { personalInfo } from './data/personal';

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <Helmet>
          <title>{personalInfo.name} - Software Engineer Portfolio</title>
          <meta name="description" content={`${personalInfo.name} - ${personalInfo.subtitle}. ${personalInfo.summary}`} />
          <meta name="keywords" content="software engineer, backend developer, python, django, react, vue, portfolio" />
          <meta name="author" content={personalInfo.name} />

          {/* Open Graph */}
          <meta property="og:title" content={`${personalInfo.name} - Software Engineer Portfolio`} />
          <meta property="og:description" content={`${personalInfo.subtitle}. ${personalInfo.summary}`} />
          <meta property="og:type" content="website" />
          <meta property="og:image" content="/portfolio-preview.jpg" />

 

          {/* Additional SEO */}
          <link rel="canonical" href="/" />
          <meta name="robots" content="index, follow" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <meta name="theme-color" content="#0ea5e9" />
        </Helmet>

        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;