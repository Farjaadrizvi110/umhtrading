'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface PreloaderProps {
  onComplete: () => void
}

const preloaderImages = [
  {
    url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80",
    title: "Global Warehouse Solutions",
    subtitle: "Connecting businesses worldwide"
  },
  {
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
    title: "International Trade Network",
    subtitle: "Your trusted wholesale partner"
  },
  {
    url: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&q=80",
    title: "Premium Quality Products",
    subtitle: "Excellence in every delivery"
  },
  {
    url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&q=80",
    title: "Indonesian Heritage",
    subtitle: "Bridging cultures through trade"
  },
  {
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
    title: "Modern Infrastructure",
    subtitle: "Building tomorrow's commerce"
  }
]

export default function Preloader({ onComplete }: PreloaderProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [particles, setParticles] = useState<Array<{left: string, top: string}>>([])

  useEffect(() => {
    // Initialize particle positions
    const initialParticles = Array.from({ length: 20 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`
    }))
    setParticles(initialParticles)

    const imageInterval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % preloaderImages.length)
    }, 1200)

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsComplete(true)
          setTimeout(() => {
            onComplete()
          }, 800)
          return 100
        }
        return prev + 2
      })
    }, 60)

    return () => {
      clearInterval(imageInterval)
      clearInterval(progressInterval)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
        >
          {/* Background Image Slider */}
          <div className="absolute inset-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <img
                  src={preloaderImages[currentImageIndex].url}
                  alt={preloaderImages[currentImageIndex].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Content Overlay */}
          <div className="relative z-10 text-center text-white px-8 max-w-4xl mx-auto">
            {/* Logo/Brand */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent mb-4">
                UMH
              </h1>
              <p className="text-2xl md:text-3xl font-light tracking-wider text-gray-200">
                TRADING
              </p>
            </motion.div>

            {/* Dynamic Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-semibold mb-3 text-white drop-shadow-lg">
                  {preloaderImages[currentImageIndex].title}
                </h2>
                <p className="text-xl md:text-2xl text-gray-300 font-light">
                  {preloaderImages[currentImageIndex].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Progress Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full max-w-md mx-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-gray-300">Loading</span>
                <span className="text-sm font-medium text-gray-300">{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-700/50 rounded-full h-2 backdrop-blur-sm">
                <motion.div
                  className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full shadow-lg"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                ></motion.div>
              </div>
            </motion.div>

            {/* Loading Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex justify-center space-x-2 mt-8"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 bg-red-500 rounded-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                ></motion.div>
              ))}
            </motion.div>

            {/* Image Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex justify-center space-x-3 mt-12"
            >
              {preloaderImages.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex
                      ? 'bg-red-500 w-8'
                      : 'bg-gray-500/50'
                  }`}
                ></div>
              ))}
            </motion.div>
          </div>

          {/* Floating Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {particles.map((particle, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-red-400/30 rounded-full"
                style={{
                  left: particle.left,
                  top: particle.top
                }}
                animate={{
                  y: [-20, -100],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 2
                }}
              ></motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}