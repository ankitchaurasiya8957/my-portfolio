import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp, FaGitAlt, FaCode } from 'react-icons/fa';
import { SiC, SiCplusplus } from 'react-icons/si';
import { skills } from '../data/portfolioData';

const iconMap: { [key: string]: JSX.Element } = {
  FaHtml5: <FaHtml5 />,
  FaCss3Alt: <FaCss3Alt />,
  FaJs: <FaJs />,
  FaReact: <FaReact />,
  FaPhp: <FaPhp />,
  SiC: <SiC />,
  SiCplusplus: <SiCplusplus />,
  FaGitAlt: <FaGitAlt />,
  SiVisualstudiocode: <FaCode />
};

const Skills = () => {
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  const SkillCard = ({ name, icon }: { name: string; icon: string }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -10, scale: 1.1 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-blue-500 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
      <div className="relative bg-white dark:bg-gradient-to-br dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 group-hover:border-teal-500 transition-all shadow-lg backdrop-blur-sm">
        <div className="text-5xl text-teal-400 mb-4 flex justify-center">
          {iconMap[icon]}
        </div>
        <h3 className="text-gray-900 dark:text-white text-center font-semibold">
          {name}
        </h3>
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-teal-500 rounded-full" />
              Frontend Development
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {skills.frontend.map((skill) => (
                <SkillCard key={skill.name} {...skill} />
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-blue-500 rounded-full" />
              Backend Development
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {skills.backend.map((skill) => (
                <SkillCard key={skill.name} {...skill} />
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-purple-500 rounded-full" />
              Programming Languages
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {skills.programming.map((skill) => (
                <SkillCard key={skill.name} {...skill} />
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-pink-500 rounded-full" />
              Tools & Technologies
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {skills.tools.map((skill) => (
                <SkillCard key={skill.name} {...skill} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
