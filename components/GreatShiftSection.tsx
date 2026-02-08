'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function GreatShiftSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const timeline = [
    { year: '2017', label: '창립', desc: 'DAZED KOREA 런칭' },
    { year: '2021', label: '스튜디오', desc: '복합 문화 공간' },
    { year: '2026', label: '비주얼 테크', desc: 'The Great Shift' },
  ]

  return (
    <section ref={ref} className="min-h-screen bg-extreme-dark py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            THE GREAT SHIFT
          </h2>
          <p className="text-2xl text-gray-400">
            From Paper to Pixel, From Editor to Creator
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-extreme-accent transform -translate-x-1/2" />

          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              className={`flex items-center mb-16 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                <div className="text-6xl font-bold text-extreme-accent mb-2">
                  {item.year}
                </div>
                <div className="text-2xl font-semibold mb-2">
                  {item.label}
                </div>
                <div className="text-gray-400">
                  {item.desc}
                </div>
              </div>

              {/* Center Dot */}
              <div className="w-2/12 flex justify-center">
                <div className="w-6 h-6 bg-extreme-accent rounded-full border-4 border-extreme-dark shadow-lg shadow-extreme-accent/50" />
              </div>

              {/* Spacer */}
              <div className="w-5/12" />
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 text-center"
        >
          <blockquote className="text-2xl md:text-3xl italic text-gray-300 border-l-4 border-extreme-accent pl-6 max-w-3xl mx-auto">
            "우리는 잡지사가 아니라,<br />
            K-컬처를 제조하는 '비주얼 테크(Visual Tech)' 기업"
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}
