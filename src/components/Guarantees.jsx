import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaShieldAlt, 
  FaMoneyBillWave, 
  FaHeadset, 
  FaChartLine,
  FaClock,
  FaGift,
  FaPercentage,
  FaFire
} from 'react-icons/fa'

const guarantees = [
  {
    icon: <FaMoneyBillWave className="text-3xl" />,
    title: 'ضمان استرداد الأموال',
    description: 'إذا لم تحقق نتائج ملموسة خلال 60 يوم، استرد أموالك كاملة',
    color: 'from-green-400 to-emerald-600'
  },
  {
    icon: <FaChartLine className="text-3xl" />,
    title: 'ضمان النتائج',
    description: 'نضمن تحسين ROAS بنسبة 50% على الأقل خلال 90 يوم',
    color: 'from-blue-400 to-cyan-600'
  },
  {
    icon: <FaHeadset className="text-3xl" />,
    title: 'دعم على مدار الساعة',
    description: 'دعم فني وإستشارات طارئة 24/7 عبر WhatsApp',
    color: 'from-purple-400 to-pink-600'
  },
  {
    icon: <FaShieldAlt className="text-3xl" />,
    title: 'بدون عقود طويلة',
    description: 'حرية إلغاء الخدمة في أي وقت بدون غرامات',
    color: 'from-red-400 to-rose-600'
  }
]

const Guarantees = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  // Countdown timer for limited offer
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 23,
    minutes: 59,
    seconds: 59
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Limited Offer Banner */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-6 lg:p-8 text-center shadow-2xl">
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaFire className="text-3xl animate-pulse" />
              <h3 className="text-2xl lg:text-3xl font-bold">عرض محدود لهذا الشهر فقط!</h3>
              <FaFire className="text-3xl animate-pulse" />
            </div>
            
            <p className="text-lg mb-6">احصل على خصم 30% على أول 3 شهور + استشارة مجانية قيمتها 1500 ريال</p>
            
            {/* Countdown Timer */}
            <div className="flex justify-center gap-4 mb-6">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="bg-dark-900/50 rounded-lg p-3 min-w-[80px]">
                  <div className="text-3xl font-bold">{value.toString().padStart(2, '0')}</div>
                  <div className="text-xs">{unit === 'days' ? 'يوم' : unit === 'hours' ? 'ساعة' : unit === 'minutes' ? 'دقيقة' : 'ثانية'}</div>
                </div>
              ))}
            </div>
            
            <div className="flex items-center justify-center gap-2">
              <FaGift className="text-xl" />
              <p className="text-sm">متبقي 3 أماكن فقط من أصل 5 لهذا الشهر</p>
            </div>
          </div>
        </motion.div>

        {/* Guarantees Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            ضماناتي <span className="text-gradient">لك</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            أعمل بثقة تامة في قدرتي على تحقيق نتائج استثنائية لك
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {guarantees.map((guarantee, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-6 hover:bg-white/5 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className={`p-4 bg-gradient-to-br ${guarantee.color} rounded-xl text-white flex-shrink-0`}>
                  {guarantee.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{guarantee.title}</h3>
                  <p className="text-gray-400">{guarantee.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="glass rounded-2xl p-8 mb-12"
        >
          <h3 className="text-2xl font-bold text-center mb-8">لماذا يثق بي أكثر من 150 عميل؟</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl text-primary-400 mb-3">0%</div>
              <h4 className="font-semibold mb-2">رسوم خفية</h4>
              <p className="text-sm text-gray-400">شفافية كاملة في الأسعار والتكاليف</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-green-400 mb-3">100%</div>
              <h4 className="font-semibold mb-2">ملكية الحملات</h4>
              <p className="text-sm text-gray-400">تحتفظ بكامل حقوق حملاتك وبياناتك</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-yellow-400 mb-3">24/7</div>
              <h4 className="font-semibold mb-2">متابعة مستمرة</h4>
              <p className="text-sm text-gray-400">مراقبة يومية وتحسينات فورية</p>
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div className="inline-block">
            <div className="flex items-center gap-2 text-sm text-yellow-400 mb-4">
              <FaClock />
              <span>العرض ينتهي قريباً - لا تفوت الفرصة!</span>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              <FaPercentage />
              احصل على الخصم الآن
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">30% خصم</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Guarantees 