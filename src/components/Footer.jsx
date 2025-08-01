import React from 'react'
import { FaHeart, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-900 border-t border-dark-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-right">
            <p className="text-gray-400">
              © {currentYear} جميع الحقوق محفوظة - 
              <span className="text-primary-400 font-semibold"> أحمد تيسير</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              صُنع بـ <FaHeart className="inline text-red-500 mx-1" /> لتحقيق النجاح
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="#"
              className="glass p-3 rounded-full hover:scale-110 transition-transform duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="text-xl" />
            </a>
            <a
              href="#"
              className="glass p-3 rounded-full hover:scale-110 transition-transform duration-300"
              aria-label="Twitter"
            >
              <FaTwitter className="text-xl" />
            </a>
            <a
              href="#"
              className="glass p-3 rounded-full hover:scale-110 transition-transform duration-300"
              aria-label="Instagram"
            >
              <FaInstagram className="text-xl" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 