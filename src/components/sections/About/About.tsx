'use client';

import { motion } from 'framer-motion';

interface AboutProps {
  shouldAnimate: boolean;
}

export default function About({ shouldAnimate }: AboutProps) {

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-200"
          initial={{ opacity: 0, y: 50 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            About Me
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            animate={shouldAnimate ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div>
              <h3 className="text-xl font-semibold mb-4">Skills</h3>
              <div className="space-y-2">
                {['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js'].map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="flex items-center space-x-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={shouldAnimate ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span>{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Experience</h3>
              <motion.p
                className="text-gray-600 leading-relaxed"
                initial={{ opacity: 0, x: 20 }}
                animate={shouldAnimate ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                Passionate developer with experience in modern web technologies...
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}