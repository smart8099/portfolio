import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiCloud, FiTrendingUp } from 'react-icons/fi';
import { personalInfo } from '../data/personal';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  const highlights = [
    {
      icon: FiCode,
      title: "Full-Stack Python Developer",
      description: "Expert in Python & Django with 5+ years of building scalable web applications, REST APIs, and ML solutions",
      stats: [
        "Python & Django Expert",
        "REST API Development",
        "Scikit-learn & PyTorch",
        "Machine Learning",
        "Microservices Architecture",
        "5+ Years Experience"
      ]
    },
    {
      icon: FiDatabase,
      title: "Database Optimization",
      description: "Proficient in PostgreSQL, MySQL, and MongoDB with proven database performance optimization",
      stats: [
        "PostgreSQL Expert",
        "Query Optimization",
        "Database Design",
        "Performance Tuning"
      ]
    },
    {
      icon: FiCloud,
      title: "Cloud & DevOps",
      description: "Experienced with AWS, GCP, Docker, and CI/CD pipelines for scalable deployment solutions",
      stats: [
        "AWS & GCP",
        "Docker Containerization",
        "CI/CD Pipelines",
        "Cloud Architecture"
      ]
    },
    {
      icon: FiTrendingUp,
      title: "Quality Assurance",
      description: "Comprehensive testing approach with Pytest achieving high coverage and reliability",
      stats: [
        "Test Automation",
        "Code Quality",
        "Performance Testing",
        "Security Testing"
      ]
    }
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-400 mx-auto mb-6"></div>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Passionate about creating efficient, scalable solutions that make a real impact
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Description */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold text-secondary-900 mb-6">
                Crafting Digital Solutions with Precision
              </h3>

              <div className="prose prose-lg text-secondary-700 mb-8">
                <p className="mb-4">
                  {personalInfo.summary}
                </p>
                <p className="mb-4">
                  My track record speaks volumes – consistently delivering bespoke, high-quality
                  solutions that not only meet but exceed client expectations. Fueled by a relentless
                  pursuit of excellence, I approach each project with unwavering diligence, ensuring
                  optimal outcomes every time.
                </p>
                <p>
                  With <span className="font-semibold text-primary-600">{personalInfo.yearsOfExperience} years</span> of
                  hands-on experience, I specialize in backend development while maintaining strong
                  full-stack capabilities, always focusing on performance, scalability, and maintainability.
                </p>
              </div>

              {/* Key Achievements */}
              <div className="grid grid-cols-2 gap-4">
                {personalInfo.keyStats.map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-primary-50 to-primary-100 p-4 rounded-lg text-center"
                  >
                    <div className="text-2xl font-bold text-primary-600 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-secondary-600">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Column - Highlights */}
            <motion.div variants={itemVariants} className="space-y-6">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="card p-6"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white">
                        <highlight.icon size={24} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-secondary-900 mb-2">
                        {highlight.title}
                      </h4>
                      <p className="text-secondary-600 mb-3">
                        {highlight.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {highlight.stats.map((stat, statIndex) => (
                          <div
                            key={statIndex}
                            className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full"
                          >
                            {stat}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-secondary-900 mb-4">
                Ready to Build Something Amazing?
              </h3>
              <p className="text-secondary-600 mb-6 max-w-2xl mx-auto">
                Let's collaborate on your next project. I bring technical expertise,
                creative problem-solving, and a commitment to delivering excellence.
              </p>
              <a
                href="#contact"
                className="btn-primary inline-flex items-center"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Let's Talk
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;