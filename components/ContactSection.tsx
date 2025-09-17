'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Phone, MessageCircle, Clock, MapPin, Star } from 'lucide-react'

const ContactSection = () => {
  return (
    <section id="contact" className="relative py-[120px] bg-dark-100 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(251,191,36,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(147,51,234,0.05),transparent_50%)]" />

      <div className="section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-[80px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-[10px] bg-gold-500/10 border border-gold-500/30 rounded-full px-[25px] py-[12px] mb-[30px]"
            >
              <MessageSquare className="w-[20px] h-[20px] text-gold-400" />
              <span className="text-[16px] text-gold-400 font-medium">
                Связаться со мной
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[48px] md:text-[56px] font-mystical font-bold leading-[1.1] mb-[25px]"
            >
              <span className="text-white">Готова ответить</span>
              <br />
              <span className="text-gradient">на все вопросы 🔮</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-[20px] md:text-[22px] text-gray-300 leading-relaxed max-w-[700px] mx-auto"
            >
              Свяжитесь со мной удобным способом и получите персональную консультацию! 
              Отвечаю быстро и подробно ✨
            </motion.p>
          </motion.div>

          <div className="max-w-[800px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mystical-border p-[40px]"
            >
              <h3 className="text-[28px] font-semibold text-white mb-[30px] text-center">
                💫 Мои контакты
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[25px] mb-[40px]">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://wa.me/84565102072"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-[20px] p-[25px] bg-dark-200/30 rounded-[20px] border border-gold-500/20 hover:border-gold-400/40 transition-colors duration-300"
                >
                  <Phone className="w-[24px] h-[24px] text-gold-400" />
                  <div>
                    <h4 className="text-[18px] font-semibold text-white mb-[5px]">
                      WhatsApp
                    </h4>
                    <p className="text-[16px] text-gray-300">
                      +84565102072
                    </p>
                    <p className="text-[14px] text-gold-400 mt-[5px]">
                      Нажмите для перехода
                    </p>
                  </div>
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://t.me/taro_lina_79"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-[20px] p-[25px] bg-dark-200/30 rounded-[20px] border border-gold-500/20 hover:border-gold-400/40 transition-colors duration-300"
                >
                  <MessageCircle className="w-[24px] h-[24px] text-gold-400" />
                  <div>
                    <h4 className="text-[18px] font-semibold text-white mb-[5px]">
                      Telegram
                    </h4>
                    <p className="text-[16px] text-gray-300">
                      @taro_lina_79
                    </p>
                    <p className="text-[14px] text-gold-400 mt-[5px]">
                      Нажмите для перехода
                    </p>
                  </div>
                </motion.a>
              </div>

              <div className="space-y-[20px]">
                <div className="flex items-center space-x-[15px] p-[20px] bg-dark-200/20 rounded-[15px]">
                  <Clock className="w-[20px] h-[20px] text-gold-400" />
                  <div>
                    <h4 className="text-[16px] font-semibold text-white">
                      Время работы
                    </h4>
                    <p className="text-[14px] text-gray-300">
                      Ежедневно с 10:00 до 22:00 (МСК)
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-[15px] p-[20px] bg-dark-200/20 rounded-[15px]">
                  <Star className="w-[20px] h-[20px] text-gold-400" />
                  <div>
                    <h4 className="text-[16px] font-semibold text-white">
                      Время ответа
                    </h4>
                    <p className="text-[14px] text-gray-300">
                      Обычно отвечаю в течение 1-3 часов
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-[15px] p-[20px] bg-dark-200/20 rounded-[15px]">
                  <MapPin className="w-[20px] h-[20px] text-gold-400" />
                  <div>
                    <h4 className="text-[16px] font-semibold text-white">
                      Формат работы
                    </h4>
                    <p className="text-[14px] text-gray-300">
                      Онлайн консультации в мессенджерах
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-[40px] p-[25px] bg-gradient-to-br from-gold-500/10 to-purple-600/10 border border-gold-500/30 rounded-[20px] text-center">
                <h4 className="text-[20px] font-semibold text-white mb-[10px]">
                  🔮 Готова помочь прямо сейчас!
                </h4>
                <p className="text-[16px] text-gray-300 mb-[20px]">
                  Выберите удобный мессенджер и напишите мне. Расскажу все, что покажут карты!
                </p>
                <div className="flex flex-col sm:flex-row gap-[15px] justify-center">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://wa.me/84565102072"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center justify-center space-x-[10px]"
                  >
                    <Phone className="w-[20px] h-[20px]" />
                    <span>Написать в WhatsApp</span>
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://t.me/taro_lina_79"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center justify-center space-x-[10px]"
                  >
                    <MessageCircle className="w-[20px] h-[20px]" />
                    <span>Написать в Telegram</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection