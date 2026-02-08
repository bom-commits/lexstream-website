'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const achievements = [
  { number: '100만+', label: 'Instagram Followers', icon: '📸' },
  { number: '9년', label: '비주얼 테크 여정', icon: '🚀' },
  { number: '4개', label: '사업 부문', icon: '🪐' },
  { number: '∞', label: 'Creative Impact', icon: '⚡' },
]

export default function ImpactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="min-h-screen bg-black py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            IMPACT BY NUMBERS
          </h2>
          <p className="text-2xl text-gray-400">
            우리가 찍으면 유행이 되고, 우리가 만들면 매출이 됩니다
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {achievements.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="text-6xl mb-4"
              >
                {item.icon}
              </motion.div>
              <div className="text-5xl font-bold text-extreme-accent mb-2">
                {item.number}
              </div>
              <div className="text-gray-400 uppercase tracking-wide">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-extreme-accent/20 to-purple-600/20 p-12 border border-extreme-accent/30"
        >
          <div className="relative z-10">
            <div className="text-4xl md:text-5xl font-bold mb-6 text-center">
              "터졌습니다"
            </div>
            <div className="text-xl text-gray-300 text-center max-w-3xl mx-auto leading-relaxed">
              조회수 100만, 광고 수주 X억 — 이것만 성과로 인정합니다.
              <br />
              <span className="text-extreme-accent">완성도는 기본값, 업로드 이유일 수 없습니다.</span>
            </div>
          </div>

          {/* Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-extreme-accent/10 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  )
}
