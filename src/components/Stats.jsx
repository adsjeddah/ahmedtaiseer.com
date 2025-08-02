import React from 'react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { FaDollarSign, FaBriefcase, FaTrophy, FaUsers } from 'react-icons/fa'

const stats = [
  {
    icon: <FaDollarSign className="text-4xl mb-4" />,
    value: 5.5,
    suffix: 'M+',
    label: 'ميزانية إعلانية',
    color: 'text-green-400',
  },
  {
    icon: <FaBriefcase className="text-4xl mb-4" />,
    value: 11,
    suffix: '+',
    label: 'سنوات خبرة',
    color: 'text-primary-400',
  },
  {
    icon: <FaTrophy className="text-4xl mb-4" />,
    value: 1800,
    suffix: '+',
    label: 'حملة ناجحة',
    color: 'text-yellow-400',
  },
  {
    icon: <FaUsers className="text-4xl mb-4" />,
    value: 200,
    suffix: '+',
    label: 'عميل راضي',
    color: 'text-secondary-400',
  },
]

const Stats = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            أرقام تتحدث عن <span className="text-gradient">النجاح</span>
          </h2>
          <p className="text-gray-400 text-lg">إنجازات حقيقية ونتائج ملموسة</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="glass rounded-2xl p-8 hover:scale-105 transition-transform duration-300">
                <div className={stat.color}>{stat.icon}</div>
                <div className="text-4xl font-bold mb-2">
                  {inView && (
                    <CountUp
                      start={0}
                      end={stat.value}
                      duration={2.5}
                      decimals={stat.value % 1 !== 0 ? 1 : 0}
                      suffix={stat.suffix}
                    />
                  )}
                </div>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats 