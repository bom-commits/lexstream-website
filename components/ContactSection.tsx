'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const contactLinks = [
    { label: '채용 문의', desc: 'Join Our Mission', link: '#careers' },
    { label: '광고/파트너십', desc: 'Work With Us', link: '#partnership' },
    { label: '미디어 문의', desc: 'Press & Media', link: '#press' },
  ]

  return (
    <section ref={ref} className="min-h-screen bg-gradient-to-b from-black to-extreme-dark py-20 px-4 flex items-center">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            MISSION CONTROL
          </h2>
          <p className="text-2xl text-gray-400">
            두려움 없이, 경계 없이, 가장 뜨겁게 움직이십시오
          </p>
        </motion.div>

        {/* Contact Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactLinks.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.link}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black p-8 border border-gray-800 hover:border-extreme-accent transition-all duration-300"
            >
              <div className="relative z-10">
                <div className="text-2xl font-bold mb-2 group-hover:text-extreme-accent transition-colors">
                  {item.label}
                </div>
                <div className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  {item.desc}
                </div>
              </div>
              
              {/* Hover effect */}
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-extreme-accent/5"
              />
            </motion.a>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div className="text-4xl md:text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-extreme-accent to-purple-500 bg-clip-text text-transparent">
              LOVE THE PAST,
            </span>
            <br />
            <span className="text-white">AND GOODBYE</span>
          </div>
          
          <div className="text-xl text-gray-400 mb-8">
            미디어의 종말. NOW.<br />
            회사가 '비주얼 테크'로 변할 때 — <span className="text-extreme-accent">HOW ABOUT YOU?</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 bg-extreme-accent text-black font-bold rounded-full text-lg hover:bg-white transition-colors duration-300"
          >
            JOIN L'EXTREME
          </motion.button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 text-center text-gray-600 text-sm"
        >
          <div className="mb-4">
            ⓒ 2026 L'EXTREME Visual Tech Group. All rights reserved.
          </div>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-extreme-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-extreme-accent transition-colors">TikTok</a>
            <a href="#" className="hover:text-extreme-accent transition-colors">YouTube</a>
            <a href="#" className="hover:text-extreme-accent transition-colors">LinkedIn</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
