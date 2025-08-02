import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaRocket, FaChartLine, FaAward, FaPlay, FaTimes } from 'react-icons/fa'
import { BsArrowDownCircle } from 'react-icons/bs'

const Hero = () => {
  const [showVideo, setShowVideo] = useState(false)
  
  // Placeholder video URL - replace with actual video URL later
  const videoUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace this with actual video

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-0">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900 opacity-50"></div>
      
      {/* Animated shapes - Hidden on mobile for better performance */}
      <div className="absolute inset-0 overflow-hidden hidden sm:block">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-primary-500 rounded-full opacity-10 blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-20 -left-20 w-96 h-96 bg-secondary-500 rounded-full opacity-10 blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-right order-2 lg:order-1"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6">
              <span className="text-gradient">أحمد تيسير</span>
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-4 sm:mb-8 text-gray-300">
              خبير إدارة الحملات الإعلانية الرقمية
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-400 mb-8 sm:mb-12 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              أكثر من 11 سنة من الخبرة في إدارة الحملات الإعلانية
              <br />
              مع ميزانية إجمالية تتجاوز 
              <span className="text-primary-400 font-bold"> 5.5 مليون دولار </span>
              على جميع المنصات الرقمية
            </p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap gap-3 sm:gap-6 justify-center lg:justify-start mb-8 sm:mb-12"
            >
              <div className="glass px-4 sm:px-6 py-2 sm:py-3 rounded-full flex items-center gap-2 text-sm sm:text-base">
                <FaRocket className="text-primary-400" />
                <span>لا تدفع إلا عند البيع</span>
              </div>
              <div className="glass px-4 sm:px-6 py-2 sm:py-3 rounded-full flex items-center gap-2 text-sm sm:text-base">
                <FaChartLine className="text-secondary-400" />
                <span>ROI مضمون</span>
              </div>
              <div className="glass px-4 sm:px-6 py-2 sm:py-3 rounded-full flex items-center gap-2 text-sm sm:text-base">
                <FaAward className="text-yellow-400" />
                <span>شراكة في النجاح</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#contact"
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary-500/25 text-center"
              >
                ابدأ بدون مخاطرة
              </a>
              <a
                href="#services"
                className="glass hover:bg-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 text-center"
              >
                تعرف على خدماتي
              </a>
            </motion.div>
          </motion.div>

          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="relative group">
              {/* Video Thumbnail/Placeholder */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-dark-800 aspect-video">
                {/* Placeholder gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-secondary-600/20"></div>
                
                {/* Play button */}
                <button
                  onClick={() => setShowVideo(true)}
                  className="absolute inset-0 flex items-center justify-center group cursor-pointer"
                >
                  <div className="relative">
                    {/* Pulse effect */}
                    <div className="absolute inset-0 bg-white rounded-full animate-ping"></div>
                    <div className="relative bg-white rounded-full p-6 sm:p-8 shadow-2xl transform transition-all duration-300 group-hover:scale-110">
                      <FaPlay className="text-3xl sm:text-4xl text-primary-600 mr-[-4px]" />
                    </div>
                  </div>
                </button>

                {/* Video title overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-dark-900/90 to-transparent">
                  <h3 className="text-lg sm:text-xl font-semibold mb-1">شاهد قصة نجاحي</h3>
                  <p className="text-sm sm:text-base text-gray-300">كيف حققت نتائج استثنائية لأكثر من 200 عميل</p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-secondary-500/20 to-primary-500/20 rounded-full blur-2xl"></div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator - Hidden on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
        >
          <BsArrowDownCircle className="text-4xl text-primary-400 animate-bounce" />
        </motion.div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
          onClick={() => setShowVideo(false)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-12 right-0 text-white hover:text-primary-400 transition-colors"
            >
              <FaTimes className="text-3xl" />
            </button>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video bg-dark-900">
              <iframe
                src={videoUrl}
                title="Ahmed Tayseer Portfolio Video"
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

export default Hero 