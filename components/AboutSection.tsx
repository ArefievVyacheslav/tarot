'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Eye, Heart, Sparkles, Compass, Shield, Crown, Moon, Star, Flame } from 'lucide-react'

const AboutSection = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['100px', '-100px'])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  const features = [
    {
      icon: Eye,
      title: '🔮 Интуитивное видение',
      description: 'Вижу то, что скрыто от глаз — твою истинную ситуацию и все её тайные нюансы',
    },
    {
      icon: Heart,
      title: '💫 Эмпатичный подход',
      description: 'Деликатно работаю с чувствительными темами, понимая каждое твоё переживание',
    },
    {
      icon: Sparkles,
      title: '✨ Авторские методики',
      description: 'Уникальные техники чтения карт, которые я развивала годами практики',
    },
    {
      icon: Compass,
      title: '🎯 Четкие ориентиры',
      description: 'Даю конкретные рекомендации и точный план действий, а не размытые фразы',
    },
    {
      icon: Shield,
      title: '🛡️ Защита информации',
      description: 'Твои секреты останутся только между нами — гарантирую полную конфиденциальность',
    },
    {
      icon: Crown,
      title: '👑 Премиальный сервис',
      description: 'Индивидуальный подход к каждой красотке — ты получишь именно то, что нужно',
    },
  ]

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-[80px] overflow-hidden bg-dark-100"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(251,191,36,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(147,51,234,0.05),transparent_50%)]" />

      <div className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
            <motion.div
              style={{ y, opacity }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative max-w-[500px] mx-auto lg:mx-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-400/20 to-purple-600/20 rounded-[40px] blur-[40px]" />
                  
                  <div className="relative bg-gradient-to-br from-dark-200/60 to-dark-300/60 backdrop-blur-sm border border-gold-500/30 rounded-[40px] p-[40px]">
                    <div className="aspect-square bg-gradient-to-br from-gold-500/10 to-purple-600/10 rounded-[30px] border border-gold-500/20 flex items-center justify-center relative overflow-hidden">
                      {/* Магический шар в центре */}
                      <motion.div
                        animate={{
                          rotate: [0, 360],
                        }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="w-[180px] h-[180px] relative"
                      >
                        {/* Внешние кольца */}
                        <div className="absolute inset-0 border-2 border-gold-500/30 rounded-full" />
                        <div className="absolute inset-[15px] border border-purple-500/40 rounded-full" />
                        <div className="absolute inset-[30px] border border-gold-400/50 rounded-full" />
                        
                        {/* Центральный магический шар */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <motion.div
                            animate={{
                              scale: [1, 1.15, 1],
                              boxShadow: [
                                '0 0 20px rgba(251, 191, 36, 0.3)',
                                '0 0 40px rgba(147, 51, 234, 0.5)',
                                '0 0 20px rgba(251, 191, 36, 0.3)'
                              ],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                            }}
                            className="w-[90px] h-[90px] bg-gradient-to-br from-purple-600/80 to-indigo-800/80 rounded-full flex items-center justify-center backdrop-blur-sm border border-gold-400/60"
                          >
                            <motion.div
                              animate={{
                                opacity: [0.5, 1, 0.5],
                                scale: [1, 1.1, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                              }}
                              className="text-[24px]"
                            >
                              🔮
                            </motion.div>
                          </motion.div>
                        </div>

                        {/* Летающие карты таро */}
                        {[
                          { angle: 0, card: '🌟', delay: 0 },
                          { angle: 72, card: '🌙', delay: 0.5 },
                          { angle: 144, card: '☀️', delay: 1 },
                          { angle: 216, card: '💫', delay: 1.5 },
                          { angle: 288, card: '🔥', delay: 2 }
                        ].map((item, index) => (
                          <motion.div
                            key={index}
                            className="absolute w-[32px] h-[45px] bg-gradient-to-br from-dark-300/90 to-dark-400/90 border border-gold-400/60 rounded-[6px] flex items-center justify-center text-[16px] backdrop-blur-sm"
                            style={{
                              top: '50%',
                              left: '50%',
                              transformOrigin: '16px 16px',
                            }}
                            animate={{
                              rotate: [item.angle, item.angle + 360],
                              x: [
                                Math.cos((item.angle * Math.PI) / 180) * 70,
                                Math.cos(((item.angle + 360) * Math.PI) / 180) * 70
                              ],
                              y: [
                                Math.sin((item.angle * Math.PI) / 180) * 70,
                                Math.sin(((item.angle + 360) * Math.PI) / 180) * 70
                              ],
                            }}
                            transition={{
                              duration: 15,
                              repeat: Infinity,
                              ease: 'linear',
                              delay: item.delay,
                            }}
                          >
                            {item.card}
                          </motion.div>
                        ))}

                        {/* Мистические свечи по углам */}
                        {[
                          { x: -60, y: -60, delay: 0 },
                          { x: 60, y: -60, delay: 1 },
                          { x: -60, y: 60, delay: 2 },
                          { x: 60, y: 60, delay: 3 }
                        ].map((pos, index) => (
                          <motion.div
                            key={`candle-${index}`}
                            className="absolute w-[24px] h-[35px] bg-gradient-to-b from-amber-200/80 to-amber-600/80 rounded-[2px] flex flex-col items-center justify-start"
                            style={{
                              top: '50%',
                              left: '50%',
                              x: pos.x,
                              y: pos.y,
                              transform: 'translate(-50%, -50%)',
                            }}
                            animate={{
                              scale: [1, 1.05, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: pos.delay,
                            }}
                          >
                            <motion.div
                              animate={{
                                opacity: [0.8, 1, 0.8],
                                scale: [1, 1.2, 1],
                              }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: pos.delay,
                              }}
                              className="w-[8px] h-[8px] bg-gradient-to-t from-orange-400 to-yellow-300 rounded-full mb-[2px]"
                            />
                            <div className="flex-1 bg-gradient-to-b from-amber-200 to-amber-600 w-full rounded-[2px]" />
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [-15, 15],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                  className="absolute -top-[30px] -right-[30px] w-[100px] h-[100px] bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30"
                >
                  <Sparkles className="w-[50px] h-[50px] text-white" />
                </motion.div>

                <motion.div
                  animate={{
                    x: [-10, 10],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                  className="absolute -bottom-[40px] -left-[40px] w-[80px] h-[80px] bg-gradient-gold rounded-full flex items-center justify-center shadow-lg shadow-gold-500/30"
                >
                  <Crown className="w-[40px] h-[40px] text-dark-100" />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-[40px] order-1 lg:order-2"
            >
              <div className="space-y-[20px]">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-center space-x-[10px] bg-gold-500/10 border border-gold-500/30 rounded-full px-[20px] py-[10px]"
                >
                  <Crown className="w-[18px] h-[18px] text-gold-400" />
                  <span className="text-[14px] text-gold-400 font-medium">
                    Обо мне
                  </span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-[42px] md:text-[52px] font-mystical font-bold leading-[1.1]"
                >
                  <span className="text-white">Профессиональный таролог,</span>
                  <br />
                  <span className="text-gradient">который видит твою судьбу ✨</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-[18px] md:text-[20px] text-gray-300 leading-relaxed"
                >
                  Привет! 🌟 Я профессиональный таролог с 8+ летним опытом работы. 
                  Помогла более 2500+ клиентам принять правильные решения и кардинально изменить свою жизнь. 
                  Мои расклады основаны на глубоком анализе энергетики и дают точные прогнозы!
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="text-[18px] md:text-[20px] text-gray-300 leading-relaxed"
                >
                  Получишь детальный анализ ситуации, четкие ответы на все вопросы и конкретный план действий! 💫 
                  Каждый расклад уникален и адаптирован под твою личную энергетику. 
                  Свяжись со мной в Telegram @taro_lina_79 и получи персональную консультацию! 🔮
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]"
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="mystical-border p-[20px] group cursor-pointer"
                  >
                    <div className="flex items-start space-x-[15px]">
                      <div className="w-[40px] h-[40px] bg-gradient-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <feature.icon className="w-[20px] h-[20px] text-dark-100" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-[16px] font-semibold text-white mb-[5px]">
                          {feature.title}
                        </h4>
                        <p className="text-[14px] text-gray-400 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.5 }}
                className="flex flex-col sm:flex-row gap-[20px] pt-[20px]"
              >
                <div className="flex items-center space-x-[15px]">
                  <div className="text-[24px] font-bold text-gradient">500+</div>
                  <div className="text-[14px] text-gray-400">
                    Успешных консультаций
                  </div>
                </div>
                <div className="flex items-center space-x-[15px]">
                  <div className="text-[24px] font-bold text-gradient">98%</div>
                  <div className="text-[14px] text-gray-400">
                    Точность прогнозов
                  </div>
                </div>
                <div className="flex items-center space-x-[15px]">
                  <div className="text-[24px] font-bold text-gradient">24/7</div>
                  <div className="text-[14px] text-gray-400">
                    Поддержка клиентов
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
