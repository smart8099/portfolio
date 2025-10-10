import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  SiPython,
  SiDjango,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiRabbitmq,
  SiNodedotjs,
  SiAmazon,
  SiGooglecloud,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiGithub,
  SiGithubactions,
  SiJenkins,
  SiDigitalocean,
  SiCelery,
  SiPostman,
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNextdotjs,
  SiVuedotjs,
  SiPytorch,
  SiScikitlearn,
  SiVagrant
} from 'react-icons/si';
import { skills } from '../data/skills';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('backend');

  const iconMap = {
    SiPython,
    SiDjango,
    SiPostgresql,
    SiMysql,
    SiMongodb,
    SiRedis,
    SiRabbitmq,
    SiNodedotjs,
    SiAmazon,
    SiGooglecloud,
    SiDocker,
    SiKubernetes,
    SiTerraform,
    SiGithub,
    SiGithubactions,
    SiJenkins,
    SiDigitalocean,
    SiCelery,
    SiPostman,
    SiReact,
    SiJavascript,
    SiTypescript,
    SiHtml5,
    SiCss3,
    SiTailwindcss,
    SiNextdotjs,
    SiVuedotjs,
    SiPytorch,
    SiScikitlearn,
    SiVagrant
  };

  const categories = [
    { key: 'backend', label: 'Backend Development', color: 'from-blue-500 to-blue-600' },
    { key: 'frontend', label: 'Frontend Development', color: 'from-cyan-500 to-cyan-600' },
    { key: 'database', label: 'Database Optimization', color: 'from-green-500 to-green-600' },
    { key: 'cloud', label: 'Cloud & DevOps', color: 'from-purple-500 to-purple-600' },
    { key: 'quality', label: 'Quality Assurance', color: 'from-orange-500 to-orange-600' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const SkillCard = ({ skill, index }) => {
    const IconComponent = iconMap[skill.icon];

    return (
      <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.05, y: -5 }}
        className="card p-6 group cursor-pointer"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-200">
            {IconComponent && <IconComponent size={24} />}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-secondary-900 group-hover:text-primary-600 transition-colors">
              {skill.name}
            </h3>
          </div>
        </div>

      </motion.div>
    );
  };

  return (
    <section id="skills" className="section-padding bg-secondary-50">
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
              Technical Skills
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-400 mx-auto mb-6"></div>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              A comprehensive toolkit built through years of hands-on experience and continuous learning
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category.key}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category.key)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeCategory === category.key
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                    : 'bg-white text-secondary-700 hover:bg-secondary-100 border border-secondary-200'
                }`}
              >
                {category.label}
              </motion.button>
            ))}
          </div>

          {/* Top Skills Pills */}
          <motion.div
            key={`${activeCategory}-pills`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h3 className="text-lg font-semibold text-secondary-800 mb-4 text-center">
              Top Quality Skills
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {skills[activeCategory]?.topSkills?.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skills[activeCategory]?.allSkills?.map((skill, index) => (
              <SkillCard key={`${skill.name}-${activeCategory}`} skill={skill} index={index} />
            ))}
          </motion.div>

          {/* Bottom Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">15+</div>
                <div className="text-secondary-600">Technologies Mastered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">5+</div>
                <div className="text-secondary-600">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">10+</div>
                <div className="text-secondary-600">Projects Completed</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;