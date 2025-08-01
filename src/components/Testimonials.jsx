import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaStar, FaQuoteRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const testimonials = [
  {
    name: 'عامر السعيد',
    position: 'مدير التسويق - متجر أباية بست',
    image: '/images/reviews/amer.jpg',
    content: 'أحمد من أفضل المحترفين في إدارة الحملات الإعلانية. حقق لنا نتائج مذهلة وزاد مبيعاتنا بنسبة 400% خلال 6 أشهر فقط.',
    rating: 5,
  },
  {
    name: 'سارة الفايز',
    position: 'صاحبة متجر أزياء',
    image: '/images/reviews/Sarah_AlFayez.png',
    content: 'احترافية عالية وفهم عميق لاحتياجات السوق. أحمد ساعدنا في الوصول لشريحة جديدة من العملاء وزيادة معدل التحويل بشكل ملحوظ.',
    rating: 5,
  },
  {
    name: 'خالد الشمري',
    position: 'مدير عام - شركة تقنية',
    image: '/images/reviews/Khalid_AlShammari.png',
    content: 'خبرة استثنائية في إدارة حملات جوجل وميتا. النتائج فاقت توقعاتنا والعائد على الاستثمار وصل إلى 15X.',
    rating: 5,
  },
  {
    name: 'نورا الحربي',
    position: 'مديرة التسويق الرقمي',
    image: '/images/reviews/Noura_AlHarbi.png',
    content: 'أحمد يتميز بالإبداع في إنشاء الحملات الإعلانية. حملاتنا على TikTok حققت انتشاراً واسعاً بفضل استراتيجياته المبتكرة.',
    rating: 5,
  },
  {
    name: 'عبدالله الدوسري',
    position: 'رئيس قسم المبيعات',
    image: '/images/reviews/Abdullah_AlDosari.png',
    content: 'تعاملنا مع أحمد لأكثر من 3 سنوات. دائماً ما يقدم حلولاً مبتكرة ويحقق أهداف المبيعات بكفاءة عالية.',
    rating: 5,
  },
  {
    name: 'يوسف القحطاني',
    position: 'مؤسس متجر إلكتروني',
    image: '/images/reviews/Yousef_AlQahtani.png',
    content: 'بفضل خبرة أحمد في إدارة الحملات الإعلانية، تمكنا من توسيع نطاق أعمالنا وزيادة قاعدة العملاء بنسبة 300%.',
    rating: 5,
  },
  {
    name: 'فهد العتيبي',
    position: 'مدير المشاريع',
    image: '/images/reviews/Fahad_AlOtaibi.png',
    content: 'أحمد خبير حقيقي في مجاله. يتابع أحدث التطورات ويطبقها بشكل فعال لتحقيق أفضل النتائج.',
    rating: 5,
  },
  {
    name: 'هاجر محمد',
    position: 'صاحبة متجر مستحضرات',
    image: '/images/reviews/hagar.jpg',
    content: 'نتائج مبهرة في وقت قياسي. أحمد ساعدنا في بناء هوية رقمية قوية وزيادة الوعي بعلامتنا التجارية.',
    rating: 5,
  },
  {
    name: 'بسمة أحمد',
    position: 'مديرة التسويق - شركة أزياء',
    image: '/images/reviews/basma.webp',
    content: 'التعامل مع أحمد كان نقطة تحول في استراتيجيتنا التسويقية. حملاته الإبداعية حققت نتائج استثنائية.',
    rating: 5,
  },
  {
    name: 'روضة الخالدي',
    position: 'مؤسسة علامة تجارية',
    image: '/images/reviews/rawda.webp',
    content: 'أحمد يفهم احتياجات السوق السعودي بعمق. ساعدنا في الوصول للجمهور المستهدف بدقة عالية.',
    rating: 5,
  },
  {
    name: 'بدر السالم',
    position: 'مدير عام - متجر رياضي',
    image: '/images/reviews/badr.webp',
    content: 'خبرة ممتازة في إدارة الميديا باير. حققنا أرقام مبيعات قياسية بفضل استراتيجيات أحمد الفعالة.',
    rating: 5,
  },
  {
    name: 'خالد عبدالرحمن',
    position: 'رئيس قسم التجارة الإلكترونية',
    image: '/images/reviews/khaled.webp',
    content: 'أحمد محترف في تحليل البيانات وتحسين الحملات. ROI تضاعف 3 مرات خلال الأشهر الأولى من التعاون.',
    rating: 5,
  },
  {
    name: 'عبدالهادي محمود',
    position: 'مدير المبيعات الإقليمي',
    image: '/images/reviews/abdelhadi.jpg',
    content: 'تجربة رائعة في العمل مع أحمد. يتميز بالمرونة والاستجابة السريعة لمتطلبات السوق المتغيرة.',
    rating: 5,
  },
  {
    name: 'إبراهيم العلي',
    position: 'صاحب سلسلة متاجر',
    image: '/images/reviews/ebrahim.jpg',
    content: 'أحمد ساعدنا في التحول الرقمي بشكل كامل. نمت مبيعاتنا الأونلاين بنسبة 500% في عام واحد.',
    rating: 5,
  },
  {
    name: 'أسامة المنصور',
    position: 'مدير تطوير الأعمال',
    image: '/images/reviews/osama.jpg',
    content: 'استراتيجيات تسويقية مدروسة ونتائج ملموسة. أحمد يعرف كيف يحقق الأهداف بأقل تكلفة ممكنة.',
    rating: 5,
  },
  {
    name: 'أسماء الشريف',
    position: 'مديرة العلامة التجارية',
    image: '/images/reviews/asmaa.png',
    content: 'احترافية في التعامل وإبداع في التنفيذ. حملاتنا الإعلانية أصبحت أكثر فعالية وتأثيراً.',
    rating: 5,
  },
  {
    name: 'نشوى حسن',
    position: 'مؤسسة متجر أطفال',
    image: '/images/reviews/nashwa.jpeg',
    content: 'أحمد خبير في استهداف الجمهور المناسب. ساعدنا في بناء قاعدة عملاء وفية ومتنامية.',
    rating: 5,
  },
  {
    name: 'مروة الزهراني',
    position: 'مديرة المحتوى الرقمي',
    image: '/images/reviews/marwa.webp',
    content: 'تعاون مثمر ونتائج مبهرة. أحمد يجمع بين الخبرة التقنية والحس الإبداعي بشكل متميز.',
    rating: 5,
  },
  {
    name: 'محمد العتيبي',
    position: 'رئيس مجلس إدارة',
    image: '/images/reviews/otibi.avif',
    content: 'استثمارنا في خدمات أحمد كان من أفضل قراراتنا. عائد الاستثمار تجاوز 20X في السنة الأولى.',
    rating: 5,
  },
  {
    name: 'محمد علي',
    position: 'مدير التسويق الاستراتيجي',
    image: '/images/reviews/mohamed_ali.jpg',
    content: 'أحمد يتميز بالرؤية الاستراتيجية الواضحة. ساعدنا في وضع خطة تسويقية شاملة حققت نمواً مستداماً.',
    rating: 5,
  },
  {
    name: 'مهند الأحمد',
    position: 'مطور أعمال',
    image: '/images/reviews/mohanad.avif',
    content: 'خبرة عميقة في جميع منصات الإعلانات الرقمية. النتائج تتحدث عن نفسها - نمو 350% في المبيعات.',
    rating: 5,
  },
  {
    name: 'ناصر القرني',
    position: 'مدير عمليات التجزئة',
    image: '/images/reviews/nasser.jpg',
    content: 'أحمد محترف في تحليل سلوك العملاء وتحسين رحلة الشراء. معدل التحويل زاد بنسبة 180%.',
    rating: 5,
  },
  {
    name: 'فضل الدين',
    position: 'مستشار تسويق',
    image: '/images/reviews/fadl.jpg',
    content: 'تعاملت مع العديد من المسوقين، لكن أحمد يتميز بالاحترافية والنتائج الحقيقية المستدامة.',
    rating: 5,
  },
  {
    name: 'محسن عبدالله',
    position: 'رئيس قسم التجارة الرقمية',
    image: '/images/reviews/mohsen.png',
    content: 'أحمد غيّر مفهومنا عن التسويق الرقمي. استراتيجياته المبتكرة ضاعفت حصتنا السوقية.',
    rating: 5,
  },
  {
    name: 'نهى الراشد',
    position: 'مديرة تطوير المنتجات',
    image: '/images/reviews/noha.avif',
    content: 'دقة في التنفيذ وإبداع في الأفكار. أحمد ساعدنا في إطلاق منتجاتنا الجديدة بنجاح كبير.',
    rating: 5,
  },
]

const Testimonials = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const [currentPage, setCurrentPage] = useState(0)
  const testimonialsPerPage = 6
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage)

  const getCurrentTestimonials = () => {
    const start = currentPage * testimonialsPerPage
    const end = start + testimonialsPerPage
    return testimonials.slice(start, end)
  }

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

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
            آراء <span className="text-gradient">عملائنا الكرام</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            أكثر من {testimonials.length} عميل راضٍ عن خدماتنا
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {getCurrentTestimonials().map((testimonial, index) => (
                <motion.div
                  key={`${currentPage}-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative h-full"
                >
                  <div className="glass rounded-2xl p-6 h-full hover:scale-[1.02] transition-transform duration-300 flex flex-col">
                    {/* Quote Icon */}
                    <FaQuoteRight className="absolute top-4 left-4 text-3xl text-primary-500/20" />
                    
                    {/* Rating */}
                    <div className="flex gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="text-yellow-400 text-sm" />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-gray-300 leading-relaxed mb-4 text-sm flex-grow">
                      {testimonial.content}
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 mt-auto">
                      {testimonial.image && (
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-500/30"
                          onError={(e) => {
                            e.target.src = '/images/reviews/default-avatar.png'
                          }}
                        />
                      )}
                      <div>
                        <h4 className="font-semibold text-sm">{testimonial.name}</h4>
                        <p className="text-gray-400 text-xs">{testimonial.position}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevPage}
              className="p-3 rounded-full glass hover:bg-white/20 transition-colors duration-300"
              aria-label="Previous testimonials"
            >
              <FaChevronRight className="text-xl" />
            </button>
            
            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentPage === index
                      ? 'w-8 bg-primary-500'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextPage}
              className="p-3 rounded-full glass hover:bg-white/20 transition-colors duration-300"
              aria-label="Next testimonials"
            >
              <FaChevronLeft className="text-xl" />
            </button>
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center gap-8">
            <div className="glass px-8 py-4 rounded-full">
              <p className="text-2xl font-bold text-primary-400">4.9/5</p>
              <p className="text-gray-400">تقييم العملاء</p>
            </div>
            <div className="glass px-8 py-4 rounded-full">
              <p className="text-2xl font-bold text-secondary-400">98%</p>
              <p className="text-gray-400">رضا العملاء</p>
            </div>
            <div className="glass px-8 py-4 rounded-full">
              <p className="text-2xl font-bold text-yellow-400">100%</p>
              <p className="text-gray-400">نسبة التجديد</p>
            </div>
            <div className="glass px-8 py-4 rounded-full">
              <p className="text-2xl font-bold text-green-400">{testimonials.length}+</p>
              <p className="text-gray-400">عميل سعيد</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials 