'use client';

import { motion } from 'framer-motion';

interface ContactProps {
  shouldAnimate: boolean;
}

export default function Contact({ shouldAnimate }: ContactProps) {

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          Get In Touch
        </motion.h2>

        <motion.div
          className="bg-gray-50 rounded-lg p-8 border border-gray-200 shadow-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={shouldAnimate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.p
            className="text-gray-600 text-center mb-6 text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Interested in working together? Lets talk!
          </motion.p>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.a
              href="mailto:your.email@example.com"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300 text-lg"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Send Email
            </motion.a>
          </motion.div>

          {/* Thêm thông tin liên hệ bổ sung */}
          <motion.div
            className="mt-8 flex justify-center space-x-6"
            initial={{ opacity: 0 }}
            animate={shouldAnimate ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {[
              { name: 'LinkedIn', href: 'https://linkedin.com/in/yourprofile', icon: '🔗' },
              { name: 'GitHub', href: 'https://github.com/yourusername', icon: '💻' },
              { name: 'Twitter', href: 'https://twitter.com/yourhandle', icon: '🐦' }
            ].map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-300 text-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <span className="sr-only">{social.name}</span>
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}