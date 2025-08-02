import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa'

const Contact = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            لنبدأ <span className="text-gradient">رحلة النجاح</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            تواصل معي الآن للحصول على استشارة مجانية وخطة مخصصة لنمو أعمالك
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 mb-2">الاسم الكامل</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 glass rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="اكتب اسمك"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 glass rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="example@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 glass rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="+971 50 123 4567"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">رسالتك</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 glass rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  placeholder="اشرح لي كيف يمكنني مساعدتك..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary-500/25 flex items-center justify-center gap-2"
              >
                <FaPaperPlane />
                أرسل رسالتك
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">معلومات التواصل</h3>
              
              <div className="space-y-6">
                <a
                  href="https://wa.me/971558164922"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 glass rounded-lg p-6 hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="bg-green-500 p-3 rounded-full">
                    <FaWhatsapp className="text-2xl text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">واتساب</p>
                    <p className="text-lg font-semibold">+971 55 816 4922</p>
                  </div>
                </a>

                <a
                  href="mailto:taysiro@gmail.com"
                  className="flex items-center gap-4 glass rounded-lg p-6 hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="bg-primary-500 p-3 rounded-full">
                    <FaEnvelope className="text-2xl text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">البريد الإلكتروني</p>
                    <p className="text-lg font-semibold">taysiro@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 glass rounded-lg p-6">
                  <div className="bg-secondary-500 p-3 rounded-full">
                    <FaMapMarkerAlt className="text-2xl text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">الموقع</p>
                    <p className="text-lg font-semibold">دبي، الإمارات العربية المتحدة</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-lg p-8">
              <h4 className="text-xl font-bold mb-4">ساعات العمل</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">الأحد - الخميس</span>
                  <span>9:00 ص - 6:00 م</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">الجمعة - السبت</span>
                  <span>مغلق</span>
                </div>
              </div>
            </div>

            <div className="glass rounded-lg p-8 bg-gradient-to-br from-primary-900/20 to-secondary-900/20">
              <h4 className="text-xl font-bold mb-2">ابدأ بدون أي مخاطرة</h4>
              <p className="text-gray-300 mb-4">
                احصل على تحليل مجاني لمتجرك واكتشف إمكانيات النمو
                <br />
                <span className="text-lg font-semibold text-primary-400">لن تدفع شيئاً حتى تحقق مبيعات</span>
              </p>
              <a
                href="https://wa.me/971558164922?text=مرحبا، أريد معرفة المزيد عن نموذج الدفع القائم على النتائج"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
              >
                ابدأ رحلة النجاح الآن
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact 