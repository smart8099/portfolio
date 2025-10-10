import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiBriefcase, FiTrendingUp } from 'react-icons/fi';
import { experience } from '../data/experience';

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { x: -30, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  const ExperienceCard = ({ exp, index, isLast }) => (
    <motion.div
      variants={itemVariants}
      className="relative"
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-6 top-16 w-0.5 h-full bg-gradient-to-b from-primary-400 to-primary-200"></div>
      )}

      {/* Timeline dot */}
      <div className="absolute left-4 top-8 w-4 h-4 bg-primary-500 rounded-full border-4 border-white shadow-lg z-10"></div>

      {/* Content */}
      <div className="ml-16 mb-12">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="card p-6 hover:shadow-xl transition-all duration-300"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-secondary-900 mb-1">
                {exp.position}
              </h3>
              <h4 className="text-lg font-semibold text-primary-600 mb-2">
                {exp.company}
              </h4>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-secondary-600">
              <div className="flex items-center gap-1">
                <FiCalendar size={16} />
                <span>{exp.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <FiMapPin size={16} />
                <span>{exp.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <FiBriefcase size={16} />
                <span>{exp.type}</span>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="mb-6">
            <h5 className="font-semibold text-secondary-800 mb-3 flex items-center gap-2">
              <FiTrendingUp size={16} />
              Key Achievements
            </h5>
            <ul className="space-y-2">
              {exp.achievements.map((achievement, achIndex) => (
                <motion.li
                  key={achIndex}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: achIndex * 0.1 }}
                  className="flex items-start gap-3 text-secondary-700"
                >
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm leading-relaxed">{achievement}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h5 className="font-semibold text-secondary-800 mb-3">Technologies Used</h5>
            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech, techIndex) => (
                <motion.span
                  key={techIndex}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full hover:bg-primary-200 transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <section id="experience" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-400 mx-auto mb-6"></div>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              A journey of continuous growth, delivering impactful solutions across diverse industries
            </p>
          </div>

          {/* Experience Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative max-w-4xl mx-auto"
          >
            {experience.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                exp={exp}
                index={index}
                isLast={index === experience.length - 1}
              />
            ))}
          </motion.div>

          {/* Summary Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-secondary-900 mb-2">
                Professional Impact
              </h3>
              <p className="text-secondary-600">
                Quantified results across all professional engagements
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">5+</div>
                <div className="text-secondary-600 text-sm">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">40%</div>
                <div className="text-secondary-600 text-sm">Avg Performance Boost</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">90%+</div>
                <div className="text-secondary-600 text-sm">Test Coverage</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">50%</div>
                <div className="text-secondary-600 text-sm">Bug Reduction</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;