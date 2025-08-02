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
  FaFire,
  FaHandshake,
  FaCheckCircle
} from 'react-icons/fa'

const guarantees = [
  {
    icon: <FaMoneyBillWave className="text-3xl" />,
    title: 'لا تدفع إلا عند البيع',
    description: 'لا رسوم مقدمة، لا مبالغ شهرية، فقط نسبة من المبيعات المحققة',
    color: 'from-green-400 to-emerald-600'
  },
  {
    icon: <FaChartLine className="text-3xl" />,
    title: 'ضمان النتائج',
    description: 'نضمن تحسين ROAS بنسبة 50% على الأقل أو لن تدفع شيئاً',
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
    description: 'حرية إيقاف التعاون في أي وقت بدون أي التزامات',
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
              <h3 className="text-2xl lg:text-3xl font-bold">عرض حصري لهذا الشهر!</h3>
              <FaFire className="text-3xl animate-pulse" />
            </div>
            
            <p className="text-lg mb-6">
              نسبة أقل على مبيعاتك + تحليل مجاني لمتجرك قيمته 2000 ريال
              <br />
              <span className="text-2xl font-bold">تدفع فقط عندما تبيع!</span>
            </p>
            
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
          <h3 className="text-2xl font-bold text-center mb-8">لماذا يثق بي أكثر من 200 عميل؟</h3>
          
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

        {/* Performance-Based Payment Model */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-12"
        >
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600/20 via-teal-600/20 to-cyan-600/20 rounded-3xl p-8 lg:p-12 border-2 border-emerald-500/30">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
            
            {/* Floating Icons */}
            <div className="absolute top-8 right-8 text-emerald-400/20 text-6xl animate-float">
              <FaHandshake />
            </div>
            <div className="absolute bottom-8 left-8 text-teal-400/20 text-6xl animate-float-delayed">
              <FaMoneyBillWave />
            </div>
            
            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ type: "spring", stiffness: 100, delay: 0.8 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mb-4 shadow-2xl"
                >
                  <FaHandshake className="text-4xl text-white" />
                </motion.div>
                
                <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                  نموذج دفع <span className="text-gradient bg-gradient-to-r from-emerald-400 to-teal-400">عادل وشفاف</span>
                </h3>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  لا تدفع إلا عندما تحقق مبيعات فعلية
                </p>
              </div>

              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 text-center"
                >
                  <div className="text-red-400 text-3xl mb-3">❌</div>
                  <h4 className="text-lg font-semibold text-red-400 mb-2">لا راتب ثابت</h4>
                  <p className="text-gray-400">لن تدفع أي مبالغ شهرية ثابتة مهما كانت النتائج</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6 text-center"
                >
                  <div className="text-yellow-400 text-3xl mb-3">❌</div>
                  <h4 className="text-lg font-semibold text-yellow-400 mb-2">لا نسبة على الإعلانات</h4>
                  <p className="text-gray-400">لن تدفع نسبة على ميزانية الإعلانات المدفوعة</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 text-center"
                >
                  <div className="text-emerald-400 text-3xl mb-3">✅</div>
                  <h4 className="text-lg font-semibold text-emerald-400 mb-2">نسبة على المبيعات فقط</h4>
                  <p className="text-gray-400">تدفع نسبة فقط من كل طلب يتم تسليمه بنجاح</p>
                </motion.div>
              </div>

              {/* Key Message */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-r from-emerald-600/30 to-teal-600/30 rounded-2xl p-6 lg:p-8 text-center border border-emerald-500/50"
              >
                <div className="flex items-center justify-center gap-3 mb-4">
                  <FaCheckCircle className="text-emerald-400 text-2xl" />
                  <h4 className="text-2xl font-bold">الضمان الأقوى في السوق</h4>
                  <FaCheckCircle className="text-emerald-400 text-2xl" />
                </div>
                
                <p className="text-lg lg:text-xl text-gray-200 mb-6 leading-relaxed">
                  <span className="font-bold text-emerald-400">أنت تربح أولاً</span> - ثم أحصل على نسبتي
                  <br />
                  هذا يعني أنني شريكك في النجاح، وليس مجرد مقدم خدمة
                </p>
                
                <div className="flex flex-wrap justify-center gap-4 text-sm lg:text-base">
                  <div className="flex items-center gap-2 bg-dark-800/50 px-4 py-2 rounded-full">
                    <FaCheckCircle className="text-emerald-400" />
                    <span>لا مخاطرة</span>
                  </div>
                  <div className="flex items-center gap-2 bg-dark-800/50 px-4 py-2 rounded-full">
                    <FaCheckCircle className="text-emerald-400" />
                    <span>نتائج مضمونة</span>
                  </div>
                  <div className="flex items-center gap-2 bg-dark-800/50 px-4 py-2 rounded-full">
                    <FaCheckCircle className="text-emerald-400" />
                    <span>شراكة حقيقية</span>
                  </div>
                </div>
              </motion.div>

              {/* Bottom Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1 }}
                className="text-center mt-6"
              >
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg">
                  <FaShieldAlt />
                  <span>مصالحنا متوافقة - نجاحك هو نجاحي</span>
                </div>
              </motion.div>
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
              ابدأ الآن بدون مخاطرة
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">نسبة أقل</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Guarantees 