import { motion } from 'framer-motion';
import { FaCode, FaPalette, FaMobileAlt, FaRocket } from 'react-icons/fa';
import { services } from '../data/portfolioData';

const iconMap: { [key: string]: JSX.Element } = {
  FaCode: <FaCode />,
  FaPalette: <FaPalette />,
  FaMobileAlt: <FaMobileAlt />,
  FaRocket: <FaRocket />
};

const Services = () => {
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-blue-500 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Delivering comprehensive solutions tailored to your needs with cutting-edge technologies.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.05 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-blue-500 rounded-xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300" />

              <div className="relative h-full bg-white dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 group-hover:border-teal-500 transition-all shadow-lg">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-500/10 to-blue-500/10 rounded-full blur-2xl" />

                <div className="relative space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-500 rounded-lg flex items-center justify-center text-3xl text-white shadow-lg">
                    {iconMap[service.icon]}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-teal-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-700 dark:text-gray-400 leading-relaxed text-sm">
                    {service.description}
                  </p>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center text-teal-400 font-semibold text-sm cursor-pointer"
                  >
                    Learn More
                    <span className="ml-2">→</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
