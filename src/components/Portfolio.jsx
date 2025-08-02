import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaHandshake, FaChartLine, FaTrophy, FaUsers } from 'react-icons/fa'

const partners = [
  { name: 'Ninja Sellers', logo: '/images/partners/ninja-sellers-inverted.png' },
  { name: 'COD Network', logo: '/images/partners/cod-network-logo-light.svg' },
  { name: 'Taager', logo: '/images/partners/Taager_logo.webp' },
  { name: 'Salla', logo: '/images/partners/salla-logo.webp' },
  { name: 'Abaya Best', logo: '/images/partners/abayabest.webp' },
  { name: 'Boksha', logo: '/images/partners/boksha-ar.png' },
  { name: '123', logo: '/images/partners/123-mqry1Vqb.png' },
  { name: 'Client 1', logo: '/images/partners/clients1-BT8apBg9.webp' },
  { name: 'Client 2', logo: '/images/partners/clients2-B_1qkHug.webp' },
  { name: 'Client 3', logo: '/images/partners/clients3-CPVr79yG.webp' },
  { name: 'Client 4', logo: '/images/partners/clients4-BOalx-mY.webp' },
  { name: 'Client 5', logo: '/images/partners/clients5-BNOA-ZpA.webp' },
]

const achievements = [
  { 
    title: 'زيادة المبيعات', 
    value: '350%', 
    description: 'متوسط نمو المبيعات للعملاء',
    icon: <FaChartLine className="text-3xl mb-3" />,
    color: 'from-green-400 to-emerald-600'
  },
  { 
    title: 'ROAS', 
    value: '8.5X', 
    description: 'متوسط العائد على الإنفاق الإعلاني',
    icon: <FaTrophy className="text-3xl mb-3" />,
    color: 'from-yellow-400 to-orange-600'
  },
  { 
    title: 'خفض التكلفة', 
    value: '45%', 
    description: 'متوسط خفض تكلفة الاكتساب',
    icon: <FaHandshake className="text-3xl mb-3" />,
    color: 'from-blue-400 to-indigo-600'
  },
  { 
    title: 'نمو العملاء', 
    value: '220%', 
    description: 'متوسط نمو قاعدة العملاء',
    icon: <FaUsers className="text-3xl mb-3" />,
    color: 'from-purple-400 to-pink-600'
  },
]

const Portfolio = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            شركاء <span className="text-gradient">النجاح</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            نفتخر بالعمل مع أفضل العلامات التجارية وتحقيق نتائج استثنائية
          </p>
        </motion.div>

        {/* Partners Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20"
        >
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="group"
              >
                <div className="glass rounded-xl p-6 h-24 flex items-center justify-center hover:bg-white/10 transition-all duration-300">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain filter brightness-0 invert opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 relative overflow-hidden">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-10`}></div>
                
                {/* Icon */}
                <div className={`relative z-10 bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}>
                  {achievement.icon}
                </div>
                
                {/* Content */}
                <h3 className="relative z-10 text-3xl font-bold mb-2">{achievement.value}</h3>
                <h4 className="relative z-10 text-lg font-semibold mb-1">{achievement.title}</h4>
                <p className="relative z-10 text-sm text-gray-400">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center glass rounded-2xl p-8 mb-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-3xl font-bold text-primary-400">200+</h3>
              <p className="text-gray-400">شريك نجاح</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-secondary-400">1800+</h3>
              <p className="text-gray-400">حملة ناجحة</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-yellow-400">5.5M+</h3>
              <p className="text-gray-400">دولار ميزانية</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-green-400">98%</h3>
              <p className="text-gray-400">رضا العملاء</p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center"
        >
          <p className="text-xl text-gray-300 mb-6">
            هل تريد أن تكون شريك النجاح التالي؟
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary-500/25"
          >
            لنبدأ رحلة النجاح معاً
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio 