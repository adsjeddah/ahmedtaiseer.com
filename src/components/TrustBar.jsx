import React from 'react'
import { FaCheckCircle, FaUsers, FaDollarSign, FaTrophy } from 'react-icons/fa'

const TrustBar = () => {
  const items = [
    { icon: <FaUsers />, text: '150+ عميل سعيد' },
    { icon: <FaDollarSign />, text: '3.2M+ دولار ميزانية مدارة' },
    { icon: <FaTrophy />, text: '98% نسبة رضا العملاء' },
    { icon: <FaCheckCircle />, text: 'ضمان استرداد الأموال' },
  ]

  return (
    <div className="bg-gradient-to-r from-primary-900 to-secondary-900 py-3 overflow-hidden relative">
      <div className="flex animate-infinite-scroll">
        {[...items, ...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center gap-2 px-6 text-sm whitespace-nowrap">
            <span className="text-yellow-400">{item.icon}</span>
            <span className="text-white">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrustBar 