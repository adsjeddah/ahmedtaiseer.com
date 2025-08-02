import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGoogle, FaFacebook, FaSnapchatGhost } from 'react-icons/fa'
import { SiTiktok, SiGoogleads, SiGoogleanalytics, SiMeta } from 'react-icons/si'

const platforms = [
  {
    name: 'Google Ads',
    icon: <SiGoogleads />,
    budget: '2.2M',
    experience: '11 سنة',
    campaigns: '750+',
    color: 'from-blue-500 to-red-500',
  },
  {
    name: 'Meta Ads',
    icon: <SiMeta />,
    budget: '1.8M',
    experience: '10 سنوات',
    campaigns: '600+',
    color: 'from-blue-600 to-purple-600',
  },
  {
    name: 'TikTok Ads',
    icon: <SiTiktok />,
    budget: '850K',
    experience: '4 سنوات',
    campaigns: '250+',
    color: 'from-pink-500 to-purple-500',
  },
  {
    name: 'Snapchat Ads',
    icon: <FaSnapchatGhost />,
    budget: '650K',
    experience: '5 سنوات',
    campaigns: '180+',
    color: 'from-yellow-400 to-yellow-600',
  },
]

const Experience = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            خبرتي في <span className="text-gradient">المنصات الإعلانية</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            تجربة عميقة ونتائج مثبتة عبر أهم المنصات الإعلانية الرقمية
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {platforms.map((platform, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative overflow-hidden"
            >
              <div className="glass rounded-2xl p-8 hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className={`text-5xl bg-gradient-to-r ${platform.color} bg-clip-text text-transparent`}>
                      {platform.icon}
                    </div>
                    <h3 className="text-2xl font-bold">{platform.name}</h3>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">الميزانية المدارة</span>
                    <span className="text-2xl font-bold text-primary-400">${platform.budget}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">سنوات الخبرة</span>
                    <span className="text-xl font-semibold">{platform.experience}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">الحملات المنفذة</span>
                    <span className="text-xl font-semibold">{platform.campaigns}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-6">
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: '90%' } : {}}
                      transition={{ duration: 1.5, delay: index * 0.2 }}
                      className={`h-full bg-gradient-to-r ${platform.color}`}
                    />
                  </div>
                </div>

                {/* Background decoration */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${platform.color} opacity-10 rounded-full blur-3xl`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold mb-8">شهادات معتمدة</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="glass px-6 py-3 rounded-full flex items-center gap-2">
              <SiGoogleads className="text-xl text-blue-500" />
              <span>Google Ads Certified</span>
            </div>
            <div className="glass px-6 py-3 rounded-full flex items-center gap-2">
              <SiGoogleanalytics className="text-xl text-orange-500" />
              <span>Google Analytics Certified</span>
            </div>
            <div className="glass px-6 py-3 rounded-full flex items-center gap-2">
              <SiMeta className="text-xl text-blue-600" />
              <span>Meta Blueprint Certified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience 