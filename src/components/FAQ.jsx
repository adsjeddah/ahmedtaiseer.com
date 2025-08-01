import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaQuestionCircle, 
  FaChartLine, 
  FaClock, 
  FaMoneyBillWave,
  FaRocket,
  FaShieldAlt,
  FaChartPie,
  FaTrophy,
  FaHandshake,
  FaPlus,
  FaMinus
} from 'react-icons/fa'

const faqs = [
  {
    id: 1,
    question: 'ما هو متوسط العائد على الاستثمار الإعلاني (ROAS) الذي يمكن توقعه؟',
    answer: 'بناءً على خبرتي مع أكثر من 150 حملة ناجحة، متوسط ROAS يتراوح بين 5X إلى 15X حسب القطاع ونوع المنتج. في قطاع التجارة الإلكترونية، حققنا متوسط 8.5X، وفي بعض الحالات وصلنا إلى 20X. الأمر يعتمد على عوامل متعددة مثل جودة المنتج، السعر، والاستهداف الصحيح.',
    icon: <FaChartLine className="text-2xl" />,
    color: 'from-green-400 to-emerald-600'
  },
  {
    id: 2,
    question: 'متى سأبدأ في رؤية نتائج حقيقية من الحملات الإعلانية؟',
    answer: 'النتائج الأولية تظهر خلال 7-14 يوم من بداية الحملة. خلال الشهر الأول نركز على جمع البيانات وتحسين الاستهداف. النتائج المستقرة والمثلى تظهر عادة بعد 45-60 يوم. في تجربتي، 80% من العملاء يحققون نمواً ملحوظاً في المبيعات خلال الشهر الثاني.',
    icon: <FaClock className="text-2xl" />,
    color: 'from-blue-400 to-indigo-600'
  },
  {
    id: 3,
    question: 'ما هي الميزانية الإعلانية المناسبة للبدء؟',
    answer: 'أنصح بميزانية لا تقل عن 3000-5000 ريال شهرياً للحصول على بيانات كافية وتحقيق نتائج ملموسة. لكن الميزانية المثلى تعتمد على هامش الربح وسعر المنتج. كقاعدة عامة، يجب أن تكون الميزانية 20-30% من المبيعات المستهدفة. مع العملاء الذين بدأوا بـ 5000 ريال، حققنا مبيعات تتجاوز 50,000 ريال شهرياً.',
    icon: <FaMoneyBillWave className="text-2xl" />,
    color: 'from-yellow-400 to-orange-600'
  },
  {
    id: 4,
    question: 'كيف أختار المنصة الإعلانية المناسبة لنشاطي التجاري؟',
    answer: 'الاختيار يعتمد على طبيعة منتجك وجمهورك المستهدف. Google Ads ممتاز للمنتجات التي يبحث عنها العملاء. Meta (Facebook/Instagram) مثالي للمنتجات المرئية والأزياء. TikTok للوصول للجمهور الشاب. Snapchat فعال جداً في السوق السعودي. أقوم بتحليل نشاطك وأنصحك بالمنصة الأنسب، وغالباً نبدأ بمنصتين لتنويع مصادر العملاء.',
    icon: <FaRocket className="text-2xl" />,
    color: 'from-purple-400 to-pink-600'
  },
  {
    id: 5,
    question: 'هل تقدمون ضمانات على النتائج؟',
    answer: 'أقدم ضمان الشفافية الكاملة والعمل الاحترافي. ستحصل على تقارير أسبوعية مفصلة وتحليل دقيق للأداء. بناءً على خبرتي، 95% من عملائي حققوا نمواً في المبيعات يتجاوز 200% خلال 6 أشهر. إذا لم تحقق الحملة النتائج المتوقعة خلال 60 يوم، أقوم بإعادة هيكلة الاستراتيجية بالكامل دون تكلفة إضافية.',
    icon: <FaShieldAlt className="text-2xl" />,
    color: 'from-red-400 to-rose-600'
  },
  {
    id: 6,
    question: 'كيف تتم متابعة وتحليل أداء الحملات؟',
    answer: 'أستخدم أدوات تحليل متقدمة مثل Google Analytics 4, Meta Pixel, وأدوات خاصة لتتبع كل تفصيلة. ستحصل على داشبورد خاص بك لمتابعة الأداء اللحظي، تقارير أسبوعية مفصلة، واجتماعات شهرية لمناقشة الاستراتيجية. كل قرار نتخذه مبني على البيانات وليس التخمين.',
    icon: <FaChartPie className="text-2xl" />,
    color: 'from-teal-400 to-cyan-600'
  },
  {
    id: 7,
    question: 'ما الذي يميزك عن الوكالات الأخرى؟',
    answer: 'خبرة 9+ سنوات مع ميزانية إجمالية 3.2 مليون دولار تعني أنني رأيت كل السيناريوهات الممكنة. أتعامل مع كل عميل كشريك نجاح وليس مجرد عميل. أقدم خدمة شخصية مباشرة، استجابة سريعة 24/7، وأسعار أقل 40% من الوكالات الكبرى مع نتائج أفضل. العديد من عملائي معي منذ أكثر من 3 سنوات.',
    icon: <FaTrophy className="text-2xl" />,
    color: 'from-amber-400 to-yellow-600'
  },
  {
    id: 8,
    question: 'هل تقدمون خدمات إنتاج المحتوى الإعلاني؟',
    answer: 'نعم، أقدم خدمة متكاملة تشمل إنتاج الفيديوهات الإعلانية الاحترافية، تصميم الصور والبانرات، كتابة النصوص الإعلانية المقنعة، وإنشاء صفحات الهبوط. فريقي من المصممين والمحررين ينتج محتوى يحقق معدلات نقر (CTR) تتجاوز معايير الصناعة بـ 3 أضعاف.',
    icon: <FaHandshake className="text-2xl" />,
    color: 'from-indigo-400 to-purple-600'
  }
]

const FAQ = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const [openItems, setOpenItems] = useState([])

  const toggleItem = (id) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-2xl">
              <FaQuestionCircle className="text-4xl text-white" />
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            الأسئلة <span className="text-gradient">الشائعة</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            إجابات شاملة على أكثر الأسئلة التي تدور في ذهنك
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass rounded-2xl overflow-hidden hover:bg-white/5 transition-all duration-300">
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full p-6 text-right flex items-start gap-4 focus:outline-none"
                >
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${faq.color} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {faq.icon}
                  </div>

                  {/* Question */}
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors duration-300 text-right">
                      {faq.question}
                    </h3>
                  </div>

                  {/* Toggle Icon */}
                  <div className="flex-shrink-0">
                    <motion.div
                      animate={{ rotate: openItems.includes(faq.id) ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-8 h-8 rounded-full bg-dark-700 flex items-center justify-center"
                    >
                      {openItems.includes(faq.id) ? (
                        <FaMinus className="text-primary-400" />
                      ) : (
                        <FaPlus className="text-gray-400" />
                      )}
                    </motion.div>
                  </div>
                </button>

                {/* Answer */}
                <AnimatePresence>
                  {openItems.includes(faq.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pr-20">
                        <p className="text-gray-300 leading-relaxed text-right">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">
            لديك سؤال آخر؟ لا تتردد في التواصل معي
          </p>
          <a
            href="https://wa.me/971558164922?text=لدي سؤال بخصوص خدمات إدارة الحملات الإعلانية"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            <FaHandshake />
            تواصل معي مباشرة
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ 