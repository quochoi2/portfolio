'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import VideoModal from '../../common/VideoModal';
import "./projects.css";
import { projects } from '../../../data/projects';

interface ProjectsProps {
  shouldAnimate: boolean;
}

export default function Projects({ shouldAnimate }: ProjectsProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const openVideo = () => setIsVideoOpen(true);
  const closeVideo = () => setIsVideoOpen(false);

  // ...VideoModal moved to src/components/common/VideoModal.tsx
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentProject = projects[currentProjectIndex];

  const nextProject = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSlideDirection('left');

    setTimeout(() => {
      setCurrentProjectIndex((prev) => (prev + 1) % projects.length);
      setSlideDirection(null);
      setIsAnimating(false);
    }, 700);
  };

  const prevProject = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSlideDirection('right');

    setTimeout(() => {
      setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
      setSlideDirection(null);
      setIsAnimating(false);
    }, 700);
  };

  const goToProject = (index: number) => {
    if (isAnimating || index === currentProjectIndex) return;

    const direction = index > currentProjectIndex ? 'left' : 'right';
    setIsAnimating(true);
    setSlideDirection(direction);

    setTimeout(() => {
      setCurrentProjectIndex(index);
      setSlideDirection(null);
      setIsAnimating(false);
    }, 700);
  };

  return (
    <section id="projects" className="flex items-center justify-center py-8 md:py-12 lg:py-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Section với animation */}
        <motion.div
          className="text-center mb-12 md:mb-16 lg:mb-14"
          initial={{ opacity: 0, y: 50 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            My Projects
          </motion.h2>
          <motion.p
            className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Một số dự án tôi đã xây dựng với các công nghệ hiện đại và best practices
          </motion.p>
        </motion.div>

        {/* Main Project Container */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={shouldAnimate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Previous Button - Desktop */}
          <div className='absolute -left-4 md:-left-6 lg:-left-[25px] top-1/2 -translate-y-1/2 z-10 hidden sm:block'>
            <motion.button
              onClick={prevProject}
              disabled={isAnimating}
              className="flex items-center justify-center cursor-pointer w-10 h-10 md:w-12 md:h-12 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 shadow-sm hover:shadow-md opacity-40 hover:opacity-100 disabled:opacity-30 disabled:cursor-not-allowed"
              initial={{ opacity: 0, x: -20 }}
              animate={shouldAnimate ? { opacity: 0.4, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
            >
              <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
          </div>

          {/* Project Content */}
          <motion.div
            className="bg-white rounded-xl md:rounded-2xl shadow-lg md:shadow-xl overflow-hidden border border-gray-200 w-full relative"
            initial={{ opacity: 0, y: 30 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className={`grid lg:grid-cols-2 min-h-[500px] md:min-h-[550px] lg:min-h-[600px] transition-transform duration-300 ease-out ${slideDirection === 'left' ? 'project-slide-left' :
              slideDirection === 'right' ? 'project-slide-right' : ''
              }`}>

              {/* Left Side - Project Image */}
              <div className="relative bg-gray-100 order-1 lg:order-1">
                <motion.div
                  className="w-full h-full min-h-[300px] md:min-h-[350px] lg:min-h-full bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center"
                  style={{
                    backgroundImage: `url(${currentProject.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  key={currentProjectIndex} // Key để trigger re-animation khi project thay đổi
                >
                  {/* Fallback nếu không có image */}
                  {!currentProject.image && (
                    <div className="text-center p-6 md:p-8">
                      <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                        <span className="text-2xl md:text-3xl">🚀</span>
                      </div>
                      <h3 className="text-lg md:text-xl font-semibold text-gray-700">{currentProject.name}</h3>
                    </div>
                  )}
                </motion.div>

                {/* Project Counter */}
                <motion.div
                  className="absolute top-3 left-3 md:top-4 md:left-4 bg-black/70 text-white px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={shouldAnimate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: 0.9 }}
                >
                  {currentProjectIndex + 1} / {projects.length}
                </motion.div>
              </div>

              {/* Right Side - Project Details */}
              <div className="p-6 md:p-8 lg:p-10 xl:p-12 flex flex-col order-2 lg:order-1">
                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto project-details-scroll">
                  {/* Project Name */}
                  <motion.h3
                    className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 md:mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    key={`title-${currentProjectIndex}`}
                  >
                    {currentProject.name}
                  </motion.h3>

                  {/* Long Description */}
                  <motion.div
                    className="min-h-[60px] md:min-h-[70px] lg:min-h-[80px] mb-4 md:mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    key={`desc-${currentProjectIndex}`}
                  >
                    <p className="text-sm md:text-base text-gray-500 leading-relaxed line-clamp-3">
                      {currentProject.longDescription}
                    </p>
                  </motion.div>

                  {/* Technologies */}
                  <motion.div
                    className="min-h-[80px] md:min-h-[90px] lg:min-h-[100px] mb-4 md:mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    key={`tech-${currentProjectIndex}`}
                  >
                    <h4 className="text-xs md:text-sm font-semibold text-gray-900 mb-2 md:mb-3 uppercase tracking-wide">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-1 md:gap-2">
                      {currentProject.technologies.map((tech, index) => (
                        <motion.span
                          key={tech}
                          className="px-2 py-1 md:px-3 md:py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm font-medium"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Features */}
                  <motion.div
                    className="min-h-[100px] md:min-h-[110px] lg:min-h-[120px]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    key={`features-${currentProjectIndex}`}
                  >
                    <h4 className="text-xs md:text-sm font-semibold text-gray-900 mb-2 md:mb-3 uppercase tracking-wide">
                      Key Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 md:gap-2">
                      {currentProject.features.map((feature, index) => (
                        <motion.li
                          key={feature}
                          className="flex items-start text-gray-600"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                        >
                          <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 rounded-full mr-2 md:mr-3 mt-1.5 md:mt-2 flex-shrink-0"></span>
                          <span className="text-xs md:text-sm leading-tight md:leading-relaxed">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Action Buttons */}
                <motion.div
                  className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 md:pt-6 border-t border-gray-200 mt-4 md:mt-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  key={`buttons-${currentProjectIndex}`}
                >
                  <motion.button
                      onClick={openVideo}
                      className="flex-1 bg-blue-500 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg hover:bg-blue-600 transition-colors duration-300 text-center font-semibold flex items-center justify-center gap-2 text-sm md:text-base"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="text-base md:text-lg">🌐</span>
                      Live Demo
                    </motion.button>
                  <motion.a
                    href={currentProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gray-500 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg hover:bg-gray-900 transition-colors duration-300 text-center font-semibold flex items-center justify-center gap-2 text-sm md:text-base"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-base md:text-lg">💻</span>
                    Source Code
                  </motion.a>
    </motion.div>

  {/* Video Modal */}
  <VideoModal src="/videos/paslive-viet.mp4" open={isVideoOpen} onClose={closeVideo} />
              </div>
            </div>
          </motion.div>

          {/* Next Button - Desktop */}
          <div className='absolute -right-4 md:-right-6 lg:-right-[25px] top-1/2 -translate-y-1/2 z-10 hidden sm:block'>
            <motion.button
              onClick={nextProject}
              disabled={isAnimating}
              className="flex items-center justify-center cursor-pointer w-10 h-10 md:w-12 md:h-12 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 shadow-sm hover:shadow-md opacity-40 hover:opacity-100 disabled:opacity-30 disabled:cursor-not-allowed"
              initial={{ opacity: 0, x: 20 }}
              animate={shouldAnimate ? { opacity: 0.4, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
            >
              <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </motion.div>

        {/* Mobile Navigation & Dots Indicator */}
        <motion.div
          className="flex flex-col items-center gap-4 mt-6 md:mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          {/* Mobile Navigation Buttons - Hiển thị trên mobile */}
          <div className="flex gap-3 md:gap-4 sm:hidden">
            <motion.button
              onClick={prevProject}
              disabled={isAnimating}
              className="flex items-center justify-center w-12 h-12 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors duration-300 shadow-sm disabled:opacity-30 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button
              onClick={nextProject}
              disabled={isAnimating}
              className="flex items-center justify-center w-12 h-12 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors duration-300 shadow-sm disabled:opacity-30 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>

          {/* Project Dots Indicator */}
          <div className="flex gap-1.5 md:gap-2">
            {projects.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToProject(index)}
                disabled={isAnimating}
                className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${index === currentProjectIndex
                  ? 'bg-blue-500 scale-110 md:scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
                  } disabled:opacity-30 disabled:cursor-not-allowed`}
                initial={{ opacity: 0, scale: 0 }}
                animate={shouldAnimate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ duration: 0.3, delay: 1.0 + index * 0.1 }}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </motion.div>

        {/* Project Thumbnails */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mt-6 md:mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              onClick={() => goToProject(index)}
              disabled={isAnimating}
              className={`text-left p-3 md:p-4 rounded-lg border-2 transition-all duration-300 hover:shadow-md ${index === currentProjectIndex
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 bg-white hover:border-gray-300'
                } disabled:opacity-30 disabled:cursor-not-allowed`}
              initial={{ opacity: 0, y: 20 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-sm md:text-base lg:text-lg">🚀</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-gray-900 text-sm md:text-base truncate">{project.name}</h4>
                  <p className="text-gray-500 text-xs md:text-sm line-clamp-2 mt-0.5">{project.description}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}