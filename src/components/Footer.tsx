import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from 'react-icons/fa';
import { socialLinks } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent mb-2">
              Ankit.dev
            </h3>
            <p className="text-gray-700 dark:text-gray-400 text-sm">
              Building the future, one line of code at a time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center gap-6"
          >
            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white dark:bg-gray-800 hover:bg-gradient-to-br hover:from-teal-500 hover:to-blue-500 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-white transition-all"
            >
              <FaGithub size={18} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-teal-500 hover:to-blue-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all"
            >
              <FaLinkedin size={18} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-teal-500 hover:to-blue-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all"
            >
              <FaInstagram size={18} />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center md:text-right"
          >
            <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center justify-center md:justify-end gap-2">
              Made with <FaHeart className="text-red-500 animate-pulse" /> by Ankit Chaurasiya
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 pt-8 border-t border-gray-800 text-center"
        >
          <p className="text-gray-500 text-sm">
            © 2025 Ankit Chaurasiya. All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
