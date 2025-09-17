'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown, HelpCircle, Clock, Shield, CreditCard, MessageCircle, Star, Users } from 'lucide-react'

const FAQSection = () => {
  const [openItems, setOpenItems] = useState<number[]>([0])

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    )
  }

  const faqItems = [
    {
      icon: HelpCircle,
      question: '🔮 Как проходит консультация?',
      answer: 'Привет, красотка! 😊 Консультация проходит в WhatsApp или Telegram в формате переписки! 💬 Я делаю глубокий расклад на картах Таро и пишу его текстом подробно - что означает каждая карта, как связано с твоей ситуацией и что делать дальше! 🌟✨',
    },
    {
      icon: Clock,
      question: '⏰ Как долго делаешь расклад?',
      answer: 'Отвечаю обычно в течение 24 часов! 🕰️ Каждый расклад делаю подробно и обстоятельно, чтобы ты поняла всё до мелочей! 🌙✨',
    },
    {
      icon: CreditCard,
      question: '💳 Как оплачивать?',
      answer: 'Принимаю оплату рублями и криптовалютой! 🌍 Карты России, Казахстана, Украины, Беларуси, PayPal, Bitcoin, USDT. 💳 🎯 Работаю только по предоплате - это гарантирует серьезность намерений и качество консультации! ⚡ 🔮',
    },
    {
      icon: Shield,
      question: '🤐 А конфиденциальность?',
      answer: 'Конечно, милая! 🤐 Всё что ты мне расскажешь - остается строго между нами! Я никогда не делюсь личными деталями клиентов. 🔒 Доверяй мне как подруге - никому ничего не расскажу! 🌟 Магия требует доверия! ✨',
    },
    {
      icon: MessageCircle,
      question: '💬 Можно задавать вопросы после расклада?',
      answer: 'Конечно! 💬 Мы общаемся до тех пор, пока ты не почувствуешь, что получила все ответы на свои вопросы! 🔮 Если что-то непонятно - пиши сразу! 😊 Я останавливаюсь только тогда, когда ты сама понимаешь, что все стало ясно 🌙✨',
    },
    {
      icon: Star,
      question: '🎯 Где посмотреть твои отзывы?',
      answer: 'У меня в соцсетях много отзывов и хайлайтс с результатами! 📱 Загляни в мой Instagram в хайлайтс "Отзывы" - там реальные истории клиентов! 🔮 Также можешь посмотреть видео-отзывы прямо на сайте! ✨💫',
    },
    {
      icon: Users,
      question: '💑 Работаешь с парами?',
      answer: 'Конечно! 💑 Могу посмотреть совместимость, разобрать конфликты, показать перспективы отношений через карты Таро. ✨ Можно как вдвоем провести расклад, так и отдельно каждому. 💖 Стоимость парного расклада - полторы обычного тарифа. 🔮',
    },
    {
      icon: Clock,
      question: '🚀 Как быстро отвечаешь?',
      answer: 'Обычно отвечаю в течение суток! ⏰ Но если ОЧЕНЬ срочно - могу сделать в тот же день за доплату. 🚀 Просто напиши что горит и я посмотрю что можно сделать! ✨ Качество от скорости не страдает! 🌟',
    },
  ]

  return (
    <section id="faq" className="relative py-[120px] bg-gradient-mystic overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(251,191,36,0.08),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_60%,rgba(147,51,234,0.08),transparent_60%)]" />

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
              <HelpCircle className="w-[20px] h-[20px] text-gold-400" />
              <span className="text-[16px] text-gold-400 font-medium">
                Часто задаваемые вопросы
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[48px] md:text-[56px] font-mystical font-bold leading-[1.1] mb-[25px]"
            >
              <span className="text-white">Популярные вопросы</span>
              <br />
              <span className="text-gradient">красоток 🔮</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-[20px] md:text-[22px] text-gray-300 leading-relaxed max-w-[700px] mx-auto"
            >
              Ответы на самые частые вопросы обо мне и моей работе! 
              Если не найдешь ответ - пиши прямо в мессенджер ✨
            </motion.p>
          </motion.div>

          <div className="max-w-[900px] mx-auto">
            <div className="space-y-[20px]">
              {faqItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="mystical-border overflow-hidden"
                >
                  <motion.button
                    whileHover={{ backgroundColor: 'rgba(251, 191, 36, 0.05)' }}
                    onClick={() => toggleItem(index)}
                    className="w-full p-[25px] flex items-center justify-between text-left transition-colors duration-300"
                  >
                    <div className="flex items-center space-x-[20px]">
                      <div className="w-[50px] h-[50px] bg-gradient-gold rounded-full flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-[24px] h-[24px] text-dark-100" />
                      </div>
                      <h3 className="text-[18px] md:text-[20px] font-semibold text-white">
                        {item.question}
                      </h3>
                    </div>
                    <motion.div
                      animate={{ rotate: openItems.includes(index) ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className="w-[24px] h-[24px] text-gold-400" />
                    </motion.div>
                  </motion.button>

                  <AnimatePresence>
                    {openItems.includes(index) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-[25px] pb-[25px] pl-[95px]">
                          <p className="text-[16px] md:text-[18px] text-gray-300 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center mt-[80px]"
          >
            <div className="mystical-border p-[40px] max-w-[700px] mx-auto">
              <h3 className="text-[28px] font-semibold text-white mb-[15px]">
                Остались вопросы?
              </h3>
              <p className="text-[18px] text-gray-300 mb-[25px] leading-relaxed">
                Напишите мне лично, и я отвечу на все ваши вопросы. 
                Также вы можете записаться на бесплатную 10-минутную предварительную консультацию.
              </p>
              <div className="flex flex-col sm:flex-row gap-[15px] justify-center">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://clck.ru/3LkT3N"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Написать в WhatsApp
                </motion.a>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const element = document.getElementById('contact')
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className="btn-primary"
                >
                  Записаться на консультацию
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection
