'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Mail, Phone, MapPin, Star, Moon, Heart } from 'lucide-react'

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const socialLinks = [
    {
      name: 'Telegram',
      icon: MessageCircle,
      url: 'https://t.me/taro_lina_79',
      color: 'hover:text-blue-400',
    },
    {
      name: 'TikTok',
      icon: Star,
      url: 'https://tiktok.com/@taro_lina_79',
      color: 'hover:text-pink-400',
    },
    {
      name: 'WhatsApp',
      icon: Phone,
      url: 'https://wa.me/84565102072',
      color: 'hover:text-green-400',
    },
  ]

  const quickLinks = [
    { name: 'Обо мне', id: 'about' },
    { name: 'Услуги', id: 'services' },
    { name: 'Отзывы', id: 'testimonials' },
    { name: 'FAQ', id: 'faq' },
    { name: 'Контакты', id: 'contact' },
  ]

  return (
    <footer className="bg-gradient-mystic border-t border-gold-500/20">
      <div className="section-padding py-[80px]">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[40px] lg:gap-[60px]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="flex items-center space-x-[15px] mb-[25px]">
                <div className="relative">
                  <div className="w-[55px] h-[75px] bg-gradient-to-br from-purple-900 via-indigo-800 to-purple-950 rounded-[10px] border-2 border-gold-500/60 shadow-xl shadow-gold-500/40 flex items-center justify-center transform rotate-[-3deg] backdrop-blur-sm">
                    <div className="text-[32px]">🌟</div>
                  </div>
                  <Star className="w-[18px] h-[18px] text-gold-400 absolute -top-[5px] -right-[5px] animate-pulse" />
                </div>
                <div>
                  <h3 className="text-[28px] font-mystical font-bold text-gradient">
                    ТАРО ЛИНА
                  </h3>
                  <p className="text-[14px] text-gold-400 font-light tracking-[2px]">
                    🔮 ВАША СУДЬБА В КАРТАХ
                  </p>
                </div>
              </div>
              
              <p className="text-[18px] text-gray-300 leading-relaxed mb-[30px] max-w-[500px]">
                Откройте тайны своего будущего с помощью древней мудрости карт Таро. 
                Профессиональные расклады и консультации для тех, кто ищет ответы на 
                важные жизненные вопросы.
              </p>

              <div className="flex items-center space-x-[20px]">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className={`w-[50px] h-[50px] bg-dark-200/50 border border-gold-500/30 rounded-full flex items-center justify-center text-gold-500 transition-all duration-300 ${social.color}`}
                  >
                    <social.icon size={24} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-[20px] font-semibold text-gold-400 mb-[25px]">
                Быстрые ссылки
              </h4>
              <ul className="space-y-[15px]">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-[16px] text-gray-300 hover:text-gold-400 transition-colors duration-300"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="text-[20px] font-semibold text-gold-400 mb-[25px]">
                Контакты
              </h4>
              <div className="space-y-[20px]">
                
                <div className="flex items-start space-x-[15px]">
                  <Phone className="w-[20px] h-[20px] text-gold-500 mt-[2px]" />
                  <div>
                    <p className="text-[16px] text-gray-300">WhatsApp</p>
                    <a
                      href="https://wa.me/84565102072"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[16px] text-gold-400 hover:text-gold-300 transition-colors duration-300"
                    >
                      +84565102072
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-[15px]">
                  <MapPin className="w-[20px] h-[20px] text-gold-500 mt-[2px]" />
                  <div>
                    <p className="text-[16px] text-gray-300">Консультации в переписке</p>
                    <p className="text-[16px] text-gold-400">Telegram, WhatsApp</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="border-t border-gold-500/20 mt-[60px] pt-[30px]"
          >
            <div className="flex flex-col md:flex-row items-center justify-between space-y-[20px] md:space-y-0">
              <p className="text-[14px] text-gray-400 text-center md:text-left">
                © 2024 Mystic Tarot. Все права защищены. 
                <span className="ml-[10px]">
                  Создано с <Heart className="w-[14px] h-[14px] text-red-500 inline mx-[5px]" /> для души
                </span>
              </p>
              
              <div className="flex items-center space-x-[30px]">
                <a 
                  href="/privacy" 
                  className="text-[14px] text-gray-400 hover:text-gold-400 transition-colors duration-300"
                >
                  Политика конфиденциальности
                </a>
                <button className="text-[14px] text-gray-400 hover:text-gold-400 transition-colors duration-300">
                  Условия использования
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
