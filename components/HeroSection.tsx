'use client'

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Sparkles, Star, Moon, ArrowRight, MessageCircle } from 'lucide-react'

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])


  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const floatingElements = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 4,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 4,
    duration: 6 + Math.random() * 4,
  }))

  if (!mounted) {
    return <div className="h-screen bg-gradient-mystic" />
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-gradient-mystic"
    >
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(147,51,234,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(124,45,18,0.1),transparent_50%)]" />
        
        {floatingElements.map((element) => (
          <motion.div
            key={element.id}
            className="absolute"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              width: `${element.size}px`,
              height: `${element.size}px`,
            }}
            animate={{
              y: [-20, 20],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: element.duration,
              delay: element.delay,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          >
            {element.id % 3 === 0 ? (
              <Star className="w-full h-full text-gold-400" />
            ) : element.id % 3 === 1 ? (
              <Sparkles className="w-full h-full text-gold-500" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gold-400 to-gold-600 rounded-full opacity-60" />
            )}
          </motion.div>
        ))}
      </motion.div>

      <div className="relative z-10 section-padding min-h-screen flex items-center pt-[120px] md:pt-[80px]">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="space-y-[30px]"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="inline-flex items-center space-x-[10px] bg-dark-200/30 backdrop-blur-sm border border-gold-500/30 rounded-full px-[20px] py-[10px]"
              >
                                  <Sparkles className="w-[20px] h-[20px] text-gold-400" />
                  <span className="text-[14px] text-gold-400 font-medium">
                    ✨ Премиальные таро-консультации
                  </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-[48px] md:text-[64px] lg:text-[72px] font-mystical font-bold leading-[0.9] text-shadow"
              >
                <span className="text-white">Твоя личная таролог,</span>
                <br />
                <span className="text-gradient">которая видит</span>
                <br />
                <span className="text-white">твою судьбу 🔮</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-[20px] md:text-[24px] text-gray-300 leading-relaxed max-w-[600px] font-light"
              >
                Привет! ✨ Я Лина — профессиональный таролог с 8+ летним опытом. 
                Помогла более 2500+ клиентам принять правильные решения и изменить жизнь к лучшему. 
                Мои расклады точны на 98% — ты получишь четкие ответы на все вопросы! 🔮💫
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-[20px] pt-[20px]"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToContact}
                  className="btn-primary group flex items-center justify-center space-x-[10px] text-[18px] px-[40px] py-[18px]"
                >
                  <span>🔮 Заказать расклад</span>
                  <ArrowRight 
                    className="w-[20px] h-[20px] transition-transform duration-300 group-hover:translate-x-[5px]" 
                  />
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://t.me/taro_lina_79"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary group flex items-center justify-center space-x-[10px] text-[18px] px-[40px] py-[18px]"
                >
                  <MessageCircle className="w-[20px] h-[20px]" />
                  <span>💬 Написать мне</span>
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="flex items-center space-x-[40px] pt-[30px]"
              >
                <div className="text-center">
                  <div className="text-[32px] font-bold text-gradient">2500+</div>
                  <div className="text-[14px] text-gray-400">🔮 Довольных клиентов</div>
                </div>
                <div className="text-center">
                  <div className="text-[32px] font-bold text-gradient">8+</div>
                  <div className="text-[14px] text-gray-400">✨ Лет магии</div>
                </div>
                <div className="text-center">
                  <div className="text-[32px] font-bold text-gradient">98%</div>
                  <div className="text-[14px] text-gray-400">🎯 Точность прогнозов</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative"
            >
              <div className="relative w-full max-w-[600px] mx-auto">
                <motion.div
                  animate={{
                    rotate: [0, 2, -2, 0],
                    scale: [1, 1.01, 1],
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-400/30 to-purple-600/30 rounded-[40px] blur-[40px]" />
                  
                  <div className="relative bg-gradient-to-br from-dark-200/90 to-dark-300/90 backdrop-blur-sm border border-gold-500/40 rounded-[40px] p-[50px]">
                    <div className="aspect-square bg-gradient-to-br from-gold-500/10 to-purple-600/10 rounded-[30px] border border-gold-500/20 flex items-center justify-center relative overflow-hidden">
                      <motion.div
                        animate={{
                          rotate: [0, 360],
                        }}
                        transition={{
                          duration: 25,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="w-[300px] h-[300px] relative"
                      >
                        <div className="absolute inset-0 border-4 border-gold-500/40 rounded-full" />
                        <div className="absolute inset-[20px] border-2 border-purple-500/50 rounded-full" />
                        <div className="absolute inset-[40px] border border-gold-400/60 rounded-full" />
                        <div className="absolute inset-[60px] border border-purple-400/40 rounded-full" />
                        
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <motion.div
                            animate={{
                              scale: [1, 1.2, 1],
                              boxShadow: [
                                '0 0 30px rgba(251, 191, 36, 0.4)',
                                '0 0 60px rgba(147, 51, 234, 0.6)',
                                '0 0 30px rgba(251, 191, 36, 0.4)'
                              ],
                            }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                            }}
                            className="w-[120px] h-[120px] bg-gradient-to-br from-purple-600/90 to-indigo-800/90 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-gold-400/70"
                          >
                            <motion.div
                              animate={{
                                opacity: [0.6, 1, 0.6],
                                scale: [1, 1.1, 1],
                              }}
                              transition={{
                                duration: 3,
                                repeat: Infinity,
                              }}
                              className="text-[40px]"
                            >
                              🔮
                            </motion.div>
                          </motion.div>
                        </div>

                        {[
                          { angle: 0, card: '🌟', delay: 0, size: 40 },
                          { angle: 45, card: '🌙', delay: 1, size: 35 },
                          { angle: 90, card: '☀️', delay: 2, size: 38 },
                          { angle: 135, card: '💫', delay: 3, size: 36 },
                          { angle: 180, card: '🔥', delay: 4, size: 37 },
                          { angle: 225, card: '❤️', delay: 5, size: 35 },
                          { angle: 270, card: '⚖️', delay: 6, size: 36 },
                          { angle: 315, card: '🗡️', delay: 7, size: 38 }
                        ].map((item, index) => (
                          <motion.div
                            key={index}
                            className="absolute w-[50px] h-[70px] bg-gradient-to-br from-dark-300/95 to-dark-400/95 border-2 border-gold-400/70 rounded-[8px] flex items-center justify-center text-[20px] backdrop-blur-sm shadow-lg"
                            style={{
                              top: '50%',
                              left: '50%',
                              transformOrigin: '25px 25px',
                            }}
                            animate={{
                              rotate: [item.angle, item.angle + 360],
                              x: [
                                Math.cos((item.angle * Math.PI) / 180) * 100,
                                Math.cos(((item.angle + 360) * Math.PI) / 180) * 100
                              ],
                              y: [
                                Math.sin((item.angle * Math.PI) / 180) * 100,
                                Math.sin(((item.angle + 360) * Math.PI) / 180) * 100
                              ],
                            }}
                            transition={{
                              duration: 20,
                              repeat: Infinity,
                              ease: 'linear',
                              delay: item.delay,
                            }}
                          >
                            {item.card}
                          </motion.div>
                        ))}

                        {[
                          { x: -80, y: -80, delay: 0 },
                          { x: 80, y: -80, delay: 1.5 },
                          { x: -80, y: 80, delay: 3 },
                          { x: 80, y: 80, delay: 4.5 }
                        ].map((pos, index) => (
                          <motion.div
                            key={`candle-${index}`}
                            className="absolute w-[30px] h-[45px] bg-gradient-to-b from-amber-200/90 to-amber-600/90 rounded-[3px] flex flex-col items-center justify-start"
                            style={{
                              top: '50%',
                              left: '50%',
                              x: pos.x,
                              y: pos.y,
                              transform: 'translate(-50%, -50%)',
                            }}
                            animate={{
                              scale: [1, 1.08, 1],
                            }}
                            transition={{
                              duration: 2.5,
                              repeat: Infinity,
                              delay: pos.delay,
                            }}
                          >
                            <motion.div
                              animate={{
                                opacity: [0.7, 1, 0.7],
                                scale: [1, 1.3, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: pos.delay,
                              }}
                              className="w-[10px] h-[10px] bg-gradient-to-t from-orange-400 to-yellow-300 rounded-full mb-[3px]"
                            />
                            <div className="flex-1 bg-gradient-to-b from-amber-200 to-amber-600 w-full rounded-[3px]" />
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [-15, 15],
                    rotate: [0, 360],
                  }}
                  transition={{
                    y: {
                      duration: 6,
                      repeat: Infinity,
                      repeatType: 'reverse',
                    },
                    rotate: {
                      duration: 30,
                      repeat: Infinity,
                      ease: 'linear',
                    },
                  }}
                  className="absolute -top-[30px] -right-[30px] w-[100px] h-[100px] bg-gradient-gold rounded-full flex items-center justify-center shadow-lg shadow-gold-500/60"
                >
                  <Star className="w-[50px] h-[50px] text-dark-100" />
                </motion.div>

                <motion.div
                  animate={{
                    y: [15, -15],
                    x: [-8, 8],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                  className="absolute -bottom-[40px] -left-[40px] w-[80px] h-[80px] bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/60"
                >
                  <Moon className="w-[40px] h-[40px] text-white" />
                </motion.div>

                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="absolute top-[20px] left-[20px] w-[60px] h-[60px] bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center shadow-lg shadow-pink-500/50"
                >
                  <Sparkles className="w-[30px] h-[30px] text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-[30px] left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="flex flex-col items-center space-y-[10px] cursor-pointer"
          onClick={() => {
            const element = document.getElementById('about')
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' })
            }
          }}
        >
          <span className="text-[14px] text-gold-400 font-medium">Узнать больше</span>
          <div className="w-[2px] h-[30px] bg-gradient-to-b from-gold-400 to-transparent rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
