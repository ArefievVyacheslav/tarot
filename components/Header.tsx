'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Star, Moon } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const menuItems = [
    { name: 'Обо мне', id: 'about' },
    { name: 'Услуги', id: 'services' },
    { name: 'Отзывы', id: 'testimonials' },
    { name: 'FAQ', id: 'faq' },
    { name: 'Контакты', id: 'contact' },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-dark-100/90 backdrop-blur-lg border-b border-gold-500/20'
          : 'bg-transparent'
      }`}
    >
      <div className="section-padding">
        <div className="container-max">
          <div className="flex items-center justify-between py-[20px]">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-[15px] cursor-pointer"
              onClick={() => scrollToSection('hero')}
            >
              <div className="relative">
                <div className="w-[45px] h-[65px] bg-gradient-to-br from-purple-900 via-indigo-800 to-purple-950 rounded-[8px] border-2 border-gold-500/60 shadow-xl shadow-gold-500/40 flex items-center justify-center transform rotate-[-3deg] backdrop-blur-sm">
                  <div className="text-[28px]">🌟</div>
                </div>
                <Star className="w-[12px] h-[12px] text-gold-400 absolute -top-[3px] -right-[3px] animate-pulse" />
              </div>
              <div>
                <h1 className="text-[24px] font-mystical font-bold text-gradient">
                  ТАРО ЛИНА
                </h1>
                <p className="text-[12px] text-gold-400 font-light tracking-[2px]">
                  🔮 ВАША СУДЬБА В КАРТАХ
                </p>
              </div>
            </motion.div>

            <nav className="hidden lg:flex items-center space-x-[40px]">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => scrollToSection(item.id)}
                  className="text-[16px] font-medium text-white hover:text-gold-400 transition-colors duration-300"
                >
                  {item.name}
                </motion.button>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-[20px]">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.instagram.com/taro_lina_79/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Insta
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="btn-primary"
              >
                Заказать расклад
              </motion.button>
            </div>

            <button
              className="lg:hidden text-white hover:text-gold-400 transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-dark-100/95 backdrop-blur-lg border-b border-gold-500/20"
        >
          <div className="section-padding py-[30px]">
            <nav className="flex flex-col space-y-[20px]">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-[18px] font-medium text-white hover:text-gold-400 transition-colors duration-300 text-left"
                >
                  {item.name}
                </button>
              ))}
              <div className="flex flex-col space-y-[15px] pt-[20px] border-t border-gold-500/20">
                <a
                  href="https://www.instagram.com/taro_lina_79/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-center"
                >
                  Insta
                </a>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="btn-primary"
                >
                  Заказать расклад
                </button>
              </div>
            </nav>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}

export default Header
