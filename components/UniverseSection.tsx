'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const divisions = [
  {
    id: 'lextreme',
    name: "L'EXTREME",
    role: '모기업',
    desc: '그룹 전체의 전략 컨트롤 타워 & IP 홀딩스',
    color: '#ffffff',
    gradient: 'from-white to-gray-300',
  },
  {
    id: 'dazed',
    name: 'DAZED KOREA',
    role: '미디어 R&D',
    desc: '브랜드 권위를 유지하는 R&D 센터이자 쇼케이스',
    color: '#00ff88',
    gradient: 'from-emerald-400 to-green-600',
  },
  {
    id: 'earth',
    name: 'EARTH ROUND',
    role: '제작',
    desc: '상업 영상, 광고, 뮤직비디오 수익 창출 엔진',
    color: '#3b82f6',
    gradient: 'from-blue-400 to-blue-600',
  },
  {
    id: 'nextreme',
    name: 'NEXTREME',
    role: '팬덤',
    desc: '아이돌 IP, 굿즈, 전시, 팝업 + 퀴어 콘텐트 미래 먹거리',
    color: '#8b5cf6',
    gradient: 'from-purple-400 to-purple-600',
  },
]

export default function UniverseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section ref={ref} className="min-h-screen bg-gradient-to-b from-extreme-dark to-black py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            L'EXTREME UNIVERSE
          </h2>
          <p className="text-2xl text-gray-400">
            Visual Production by L'EXTREME
          </p>
        </motion.div>

        {/* 4 Divisions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {divisions.map((division, index) => (
            <motion.div
              key={division.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              onMouseEnter={() => setHoveredId(division.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative group cursor-pointer"
            >
              <div
                className={`
                  relative overflow-hidden rounded-2xl p-8 h-80
                  bg-gradient-to-br ${division.gradient}
                  transition-all duration-500
                  ${hoveredId === division.id ? 'scale-105 shadow-2xl' : 'scale-100'}
                `}
                style={{
                  boxShadow: hoveredId === division.id
                    ? `0 20px 60px ${division.color}40`
                    : 'none',
                }}
              >
                {/* Planet Icon */}
                <motion.div
                  animate={{
                    rotate: hoveredId === division.id ? 360 : 0,
                  }}
                  transition={{ duration: 2 }}
                  className="text-6xl mb-4"
                >
                  {division.id === 'lextreme' && '🪐'}
                  {division.id === 'dazed' && '📰'}
                  {division.id === 'earth' && '🎬'}
                  {division.id === 'nextreme' && '⭐'}
                </motion.div>

                {/* Content */}
                <h3 className="text-3xl font-bold mb-2 text-white">
                  {division.name}
                </h3>
                <div className="text-sm uppercase tracking-widest mb-4 text-white/80">
                  {division.role}
                </div>
                <p className="text-white/90 text-sm leading-relaxed">
                  {division.desc}
                </p>

                {/* Hover Effect */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredId === division.id ? 0.1 : 0 }}
                  className="absolute inset-0 bg-white"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="text-2xl text-gray-300 leading-relaxed">
            <span className="text-extreme-accent font-semibold">DAZED</span>는 우리의 '명함'이자 'R&D 센터'일 뿐,
            <br />
            우리의 본업은 <span className="text-extreme-accent font-semibold">세상에 없던 비주얼</span>을 만들어내고
            <br />
            브랜드와 팬덤을 연결하는 <span className="text-extreme-accent font-semibold">크리에이티브 생산 기지</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
