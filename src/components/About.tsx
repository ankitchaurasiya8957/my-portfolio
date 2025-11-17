import { motion } from 'framer-motion';
import { FaTrophy, FaCertificate, FaAmazon, FaCode } from 'react-icons/fa';
import { achievements } from '../data/portfolioData';

const iconMap: { [key: string]: JSX.Element } = {
  FaTrophy: <FaTrophy />,
  FaCertificate: <FaCertificate />,
  FaAmazon: <FaAmazon />,
  FaCode: <FaCode />
};

const About = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm a passionate Full-Stack Developer with a keen eye for creating exceptional digital experiences.
              My journey in web development is driven by the desire to build solutions that are not only functional
              but also beautiful and user-friendly.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              With expertise in modern web technologies and a strong foundation in programming, I transform ideas
              into reality through clean code and innovative design. Every project is an opportunity to push boundaries
              and deliver excellence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-blue-500 rounded-2xl blur-xl opacity-20" />
              <div className="relative bg-white dark:bg-gradient-to-br dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-700">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-bold text-teal-400">5+</div>
                    <div className="text-gray-700 dark:text-gray-300">Projects Completed</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-bold text-blue-400">100%</div>
                    <div className="text-gray-700 dark:text-gray-300">Client Satisfaction</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-bold text-purple-400">2+</div>
                    <div className="text-gray-700 dark:text-gray-300">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-white dark:bg-gradient-to-br dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-teal-500 transition-all shadow-lg"
            >
              <div className="text-4xl text-teal-400 mb-4">
                {iconMap[achievement.icon]}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {achievement.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
