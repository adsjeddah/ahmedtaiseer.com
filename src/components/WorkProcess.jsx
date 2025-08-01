import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaSearch, 
  FaLightbulb, 
  FaRocket, 
  FaChartBar,
  FaCheckCircle,
  FaArrowLeft
} from 'react-icons/fa'

const steps = [
  {
    id: 1,
    title: 'التحليل والاستكشاف',
    description: 'أدرس نشاطك التجاري بعمق، أحلل منافسيك، وأفهم جمهورك المستهدف لوضع استراتيجية مخصصة',
    icon: <FaSearch className="text-3xl" />,
    duration: '3-5 أيام',
    deliverables: ['تقرير تحليل السوق', 'خطة استهداف الجمهور', 'تحليل المنافسين'],
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 2,
    title: 'وضع الاستراتيجية',
    description: 'أصمم استراتيجية إعلانية متكاملة تشمل اختيار المنصات، الميزانيات، والرسائل الإعلانية',
    icon: <FaLightbulb className="text-3xl" />,
    duration: '2-3 أيام',
    deliverables: ['خطة الحملة الشاملة', 'توزيع الميزانية', 'جدول زمني للتنفيذ'],
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 3,
    title: 'الإطلاق والتنفيذ',
    description: 'أطلق حملاتك الإعلانية على المنصات المختارة مع مراقبة دقيقة للأداء من اليوم الأول',
    icon: <FaRocket className="text-3xl" />,
    duration: 'فوري',
    deliverables: ['إعداد الحملات', 'Pixel وأدوات التتبع', 'اختبارات A/B'],
    color: 'from-orange-500 to-red-600'
  },
  {
    id: 4,
    title: 'التحسين المستمر',
    description: 'أحلل البيانات يومياً وأجري تحسينات مستمرة لضمان أفضل النتائج وأعلى عائد استثمار',
    icon: <FaChartBar className="text-3xl" />,
    duration: 'يومياً',
    deliverables: ['تقارير أسبوعية', 'تحسينات الأداء', 'توصيات النمو'],
    color: 'from-green-500 to-emerald-600'
  }
]

const WorkProcess = () => {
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
            كيف <span className="text-gradient">أعمل معك</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            عملية واضحة ومنظمة تضمن تحقيق أهدافك بأسرع وقت وأفضل النتائج
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line - Hidden on mobile */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-600 to-secondary-600 hidden lg:block transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                {/* Mobile Connection Line */}
                {index < steps.length - 1 && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-primary-600 to-secondary-600 lg:hidden"></div>
                )}

                <div className="glass rounded-2xl p-6 hover:scale-105 transition-transform duration-300 h-full">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.id}
                  </div>

                  {/* Icon */}
                  <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center text-white shadow-xl`}>
                    {step.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-2 text-center">{step.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 text-center">{step.description}</p>

                  {/* Duration */}
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <FaCheckCircle className="text-green-400" />
                    <span className="text-sm text-gray-300">المدة: {step.duration}</span>
                  </div>

                  {/* Deliverables */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-gray-400 text-center">ما ستحصل عليه:</p>
                    <ul className="space-y-1">
                      {step.deliverables.map((item, idx) => (
                        <li key={idx} className="text-xs text-gray-500 flex items-start gap-1">
                          <span className="text-primary-400 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Desktop Arrow */}
                {index < steps.length - 1 && (
                  <div className="absolute top-1/2 -left-4 transform -translate-y-1/2 text-primary-400 hidden lg:block">
                    <FaArrowLeft className="text-2xl" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <p className="text-xl text-gray-300 mb-6">
            جاهز لبدء رحلة النمو؟
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary-500/25"
          >
            ابدأ مشروعك الآن
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default WorkProcess 