import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaArrowUp, 
  FaDollarSign, 
  FaShoppingCart,
  FaUsers,
  FaChartLine,
  FaPercentage,
  FaCalendarAlt,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa'

const caseStudies = [
  {
    id: 1,
    title: 'متجر أزياء نسائية',
    industry: 'التجارة الإلكترونية',
    logo: '/images/partners/abayabest.webp',
    challenge: 'انخفاض المبيعات وتكلفة اكتساب عميل مرتفعة جداً (150 ريال)',
    solution: 'إعادة هيكلة الحملات على Meta وGoogle، استهداف جمهور جديد، وتحسين صفحات الهبوط',
    results: {
      salesGrowth: 420,
      roas: 12.5,
      cac: 35,
      conversionRate: 4.8,
      duration: '3 أشهر'
    },
    testimonial: 'أحمد غيّر مسار شركتنا بالكامل. النتائج فاقت كل توقعاتنا',
    platforms: ['Meta', 'Google', 'TikTok'],
    budget: '15,000 ريال/شهر',
    beforeAfter: {
      before: {
        sales: '50,000 ريال',
        orders: '250 طلب',
        roas: '2.5X'
      },
      after: {
        sales: '260,000 ريال',
        orders: '1,300 طلب',
        roas: '12.5X'
      }
    }
  },
  {
    id: 2,
    title: 'شركة خدمات رقمية',
    industry: 'B2B Services',
    logo: '/images/partners/123-mqry1Vqb.png',
    challenge: 'صعوبة في الوصول للعملاء المستهدفين وتكلفة Lead مرتفعة',
    solution: 'حملات LinkedIn وGoogle Search مع landing pages مخصصة وإعادة استهداف ذكية',
    results: {
      salesGrowth: 280,
      roas: 8.2,
      cac: 120,
      conversionRate: 12.5,
      duration: '4 أشهر'
    },
    testimonial: 'الاستراتيجية التي وضعها أحمد كانت نقطة تحول في أعمالنا',
    platforms: ['Google', 'LinkedIn', 'Facebook'],
    budget: '25,000 ريال/شهر',
    beforeAfter: {
      before: {
        leads: '20 lead/شهر',
        contracts: '3 عقود',
        revenue: '150,000 ريال'
      },
      after: {
        leads: '120 lead/شهر',
        contracts: '18 عقد',
        revenue: '570,000 ريال'
      }
    }
  },
  {
    id: 3,
    title: 'متجر إلكترونيات',
    industry: 'متاجر التجزئة',
    logo: '/images/partners/SharafDG-Logo.png',
    challenge: 'منافسة شديدة وهوامش ربح منخفضة مع ارتفاع تكلفة الإعلانات',
    solution: 'التركيز على المنتجات عالية الهامش، حملات Google Shopping محسّنة، وبرامج ولاء',
    results: {
      salesGrowth: 180,
      roas: 15.8,
      cac: 45,
      conversionRate: 3.2,
      duration: '6 أشهر'
    },
    testimonial: 'خبرة أحمد في Google Shopping لا مثيل لها. حققنا أرقاماً قياسية',
    platforms: ['Google Shopping', 'Facebook', 'Snapchat'],
    budget: '50,000 ريال/شهر',
    beforeAfter: {
      before: {
        sales: '800,000 ريال',
        orders: '2,000 طلب',
        aov: '400 ريال'
      },
      after: {
        sales: '2,240,000 ريال',
        orders: '4,480 طلب',
        aov: '500 ريال'
      }
    }
  }
]

const CaseStudies = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const [currentCase, setCurrentCase] = useState(0)

  const nextCase = () => {
    setCurrentCase((prev) => (prev + 1) % caseStudies.length)
  }

  const prevCase = () => {
    setCurrentCase((prev) => (prev - 1 + caseStudies.length) % caseStudies.length)
  }

  const caseStudy = caseStudies[currentCase]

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
            قصص <span className="text-gradient">نجاح حقيقية</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            نتائج موثقة وأرقام حقيقية من عملاء حققوا نمواً استثنائياً
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentCase}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            <div className="glass rounded-3xl p-8 lg:p-12">
              {/* Header */}
              <div className="flex flex-col lg:flex-row items-center justify-between mb-8 gap-6">
                <div className="flex items-center gap-4">
                  <img 
                    src={caseStudy.logo} 
                    alt={caseStudy.title}
                    className="w-20 h-20 object-contain filter brightness-0 invert opacity-80"
                  />
                  <div>
                    <h3 className="text-2xl font-bold">{caseStudy.title}</h3>
                    <p className="text-gray-400">{caseStudy.industry}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {caseStudy.platforms.map((platform, idx) => (
                    <span key={idx} className="px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full text-sm">
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenge & Solution */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-red-400">التحدي</h4>
                  <p className="text-gray-300">{caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-green-400">الحل</h4>
                  <p className="text-gray-300">{caseStudy.solution}</p>
                </div>
              </div>

              {/* Results Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                <div className="bg-dark-800 rounded-xl p-4 text-center">
                  <FaArrowUp className="text-green-400 text-2xl mx-auto mb-2" />
                  <p className="text-3xl font-bold text-green-400">+{caseStudy.results.salesGrowth}%</p>
                  <p className="text-sm text-gray-400">نمو المبيعات</p>
                </div>
                <div className="bg-dark-800 rounded-xl p-4 text-center">
                  <FaDollarSign className="text-yellow-400 text-2xl mx-auto mb-2" />
                  <p className="text-3xl font-bold text-yellow-400">{caseStudy.results.roas}X</p>
                  <p className="text-sm text-gray-400">ROAS</p>
                </div>
                <div className="bg-dark-800 rounded-xl p-4 text-center">
                  <FaShoppingCart className="text-blue-400 text-2xl mx-auto mb-2" />
                  <p className="text-3xl font-bold text-blue-400">{caseStudy.results.cac}</p>
                  <p className="text-sm text-gray-400">ريال CAC</p>
                </div>
                <div className="bg-dark-800 rounded-xl p-4 text-center">
                  <FaPercentage className="text-purple-400 text-2xl mx-auto mb-2" />
                  <p className="text-3xl font-bold text-purple-400">{caseStudy.results.conversionRate}%</p>
                  <p className="text-sm text-gray-400">معدل التحويل</p>
                </div>
                <div className="bg-dark-800 rounded-xl p-4 text-center col-span-2 lg:col-span-1">
                  <FaCalendarAlt className="text-cyan-400 text-2xl mx-auto mb-2" />
                  <p className="text-xl font-bold text-cyan-400">{caseStudy.results.duration}</p>
                  <p className="text-sm text-gray-400">المدة</p>
                </div>
              </div>

              {/* Before/After Comparison */}
              <div className="bg-dark-800/50 rounded-2xl p-6 mb-8">
                <h4 className="text-lg font-semibold mb-4 text-center">قبل وبعد</h4>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Before */}
                  <div className="text-center">
                    <p className="text-sm text-gray-400 mb-2">قبل</p>
                    <div className="space-y-2">
                      {Object.entries(caseStudy.beforeAfter.before).map(([key, value]) => (
                        <p key={key} className="text-gray-500">
                          <span className="text-red-400">{value}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                  
                  {/* Arrow */}
                  <div className="flex items-center justify-center">
                    <div className="text-4xl text-primary-400">←</div>
                  </div>
                  
                  {/* After */}
                  <div className="text-center">
                    <p className="text-sm text-gray-400 mb-2">بعد</p>
                    <div className="space-y-2">
                      {Object.entries(caseStudy.beforeAfter.after).map(([key, value]) => (
                        <p key={key} className="text-gray-300">
                          <span className="text-green-400 font-bold">{value}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div className="bg-gradient-to-r from-primary-600/20 to-secondary-600/20 rounded-xl p-6 mb-8">
                <p className="text-lg text-gray-300 italic text-center">
                  "{caseStudy.testimonial}"
                </p>
              </div>

              {/* Budget & Navigation */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-right">
                  <p className="text-sm text-gray-400">الميزانية الشهرية</p>
                  <p className="text-xl font-bold text-primary-400">{caseStudy.budget}</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <button
                    onClick={prevCase}
                    className="p-3 rounded-full glass hover:bg-white/20 transition-colors"
                  >
                    <FaChevronRight className="text-xl" />
                  </button>
                  
                  <div className="flex gap-2">
                    {caseStudies.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentCase(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          currentCase === index
                            ? 'w-8 bg-primary-500'
                            : 'bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  
                  <button
                    onClick={nextCase}
                    className="p-3 rounded-full glass hover:bg-white/20 transition-colors"
                  >
                    <FaChevronLeft className="text-xl" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-xl text-gray-300 mb-6">
            كل هذه النجاحات تحققت بنموذج الدفع القائم على النتائج
            <br />
            <span className="text-2xl font-bold text-primary-400">عملائي لم يدفعوا إلا بعد تحقيق المبيعات</span>
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary-500/25"
          >
            كن قصة النجاح التالية - بدون مخاطرة
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default CaseStudies 