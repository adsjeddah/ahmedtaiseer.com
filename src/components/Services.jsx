import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaGoogle, 
  FaFacebook, 
  FaSnapchatGhost,
  FaVideo,
  FaChartBar,
  FaBullhorn,
  FaPaintBrush,
  FaCogs
} from 'react-icons/fa'
import { SiTiktok, SiGoogleads } from 'react-icons/si'

const services = [
  {
    icon: <FaGoogle className="text-5xl" />,
    title: 'إعلانات جوجل',
    description: 'حملات البحث والعرض والتسوق وإعلانات YouTube للوصول الأمثل',
    color: 'from-blue-500 to-red-500',
    shadowColor: 'shadow-blue-500/50',
  },
  {
    icon: <FaFacebook className="text-5xl" />,
    title: 'إعلانات Meta',
    description: 'Facebook و Instagram Ads بأحدث الاستراتيجيات والاستهداف الدقيق',
    color: 'from-blue-600 to-blue-400',
    shadowColor: 'shadow-blue-600/50',
  },
  {
    icon: <SiTiktok className="text-5xl" />,
    title: 'إعلانات TikTok',
    description: 'الوصول للجمهور الشاب بمحتوى إبداعي وحملات فيروسية',
    color: 'from-pink-500 to-purple-500',
    shadowColor: 'shadow-pink-500/50',
  },
  {
    icon: <FaSnapchatGhost className="text-5xl" />,
    title: 'إعلانات Snapchat',
    description: 'استهداف الجمهور الخليجي بإعلانات مبتكرة وتفاعلية',
    color: 'from-yellow-400 to-yellow-600',
    shadowColor: 'shadow-yellow-400/50',
  },
  {
    icon: <FaVideo className="text-5xl" />,
    title: 'إنتاج فيديوهات إعلانية',
    description: 'فيديوهات احترافية مصممة خصيصاً لتحقيق أعلى معدلات التحويل',
    color: 'from-red-500 to-pink-500',
    shadowColor: 'shadow-red-500/50',
  },
  {
    icon: <FaPaintBrush className="text-5xl" />,
    title: 'تصميم الصور الإعلانية',
    description: 'تصاميم جذابة تتماشى مع هوية علامتك التجارية',
    color: 'from-purple-500 to-indigo-500',
    shadowColor: 'shadow-purple-500/50',
  },
  {
    icon: <FaChartBar className="text-5xl" />,
    title: 'تحليل الأداء',
    description: 'تقارير مفصلة ورؤى عميقة لتحسين الحملات باستمرار',
    color: 'from-green-500 to-teal-500',
    shadowColor: 'shadow-green-500/50',
  },
  {
    icon: <FaCogs className="text-5xl" />,
    title: 'إدارة الميديا باير',
    description: 'إدارة كاملة للحملات من التخطيط حتى التنفيذ والتحسين',
    color: 'from-orange-500 to-red-500',
    shadowColor: 'shadow-orange-500/50',
  },
]

const Services = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            خدماتي <span className="text-gradient">المتكاملة</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            حلول إعلانية شاملة لتحقيق أهدافك التسويقية بأعلى كفاءة ممكنة
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="glass rounded-2xl p-6 h-full transition-all duration-300 hover:bg-white/10 relative overflow-hidden">
                {/* 3D Icon Container */}
                <motion.div 
                  className="relative mb-4"
                  whileHover={{ 
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  {/* Icon Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${service.color} blur-xl opacity-50 rounded-full scale-150 group-hover:opacity-80 transition-opacity duration-300`}></div>
                  
                  {/* Icon Background Circle */}
                  <div className={`relative w-24 h-24 mx-auto bg-gradient-to-br ${service.color} rounded-2xl shadow-2xl ${service.shadowColor} flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    {/* Inner Glass Effect */}
                    <div className="absolute inset-0 bg-white/20 rounded-2xl backdrop-blur-sm"></div>
                    
                    {/* Shine Effect */}
                    <div className="absolute inset-0 rounded-2xl overflow-hidden">
                      <div className="absolute -inset-full bg-gradient-to-tr from-transparent via-white/30 to-transparent rotate-45 group-hover:translate-x-full group-hover:translate-y-full transition-transform duration-1000"></div>
                    </div>
                    
                    {/* Icon */}
                    <div className="relative text-white z-10 drop-shadow-lg">
                      {service.icon}
                    </div>
                  </div>
                  
                  {/* Floating Particles */}
                  <motion.div
                    className={`absolute top-0 right-0 w-2 h-2 bg-gradient-to-r ${service.color} rounded-full`}
                    animate={{
                      y: [-10, -20, -10],
                      x: [0, 10, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  />
                  <motion.div
                    className={`absolute bottom-0 left-0 w-3 h-3 bg-gradient-to-r ${service.color} rounded-full`}
                    animate={{
                      y: [10, 20, 10],
                      x: [0, -10, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 relative z-10">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">{service.description}</p>
                
                {/* Bottom Gradient Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
                
                {/* Corner Accent */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${service.color} opacity-10 rounded-bl-full transform translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services 