'use client'

import { motion } from 'framer-motion'
import { Heart, DollarSign, Briefcase, HelpCircle, Calendar, GitBranch, CheckCircle, Zap } from 'lucide-react'

const ServicesSection = () => {
  const services = [
    {
      icon: Heart,
      title: 'Любовный расклад ❤️',
      description: 'Профессиональный анализ любовных отношений. Узнаешь истинные чувства партнера, его намерения и перспективы вашего союза 💫',
      price: '1200 ₽',
      oldPrice: '5000 ₽',
      duration: '~1800 символов',
      features: ['Чувства партнера к тебе', 'Его истинные намерения', 'Перспективы отношений', 'Что делать дальше'],
      color: 'from-pink-500 to-rose-600',
      bgGradient: 'from-pink-500/10 to-rose-600/10',
      borderColor: 'border-pink-500/30',
    },
    {
      icon: DollarSign,
      title: 'Денежный расклад 💰',
      description: 'Экспертный анализ финансовой ситуации. Выявим источники дохода, препятствия и создадим план приумножения капитала 🌟',
      price: '1500 ₽',
      oldPrice: '6000 ₽',
      duration: '~2100 символов',
      features: ['Источники дохода', 'Финансовые возможности', 'Что мешает деньгам', 'Конкретный план действий'],
      color: 'from-green-500 to-emerald-600',
      bgGradient: 'from-green-500/10 to-emerald-600/10',
      borderColor: 'border-green-500/30',
    },
    {
      icon: Briefcase,
      title: 'Карьерный расклад 💼',
      description: 'Определение профессионального предназначения. Выявим скрытые таланты и покажем оптимальный карьерный путь ✨',
      price: '1800 ₽',
      oldPrice: '7000 ₽',
      duration: '~2400 символов',
      features: ['Твое предназначение', 'Скрытые таланты', 'Перспективы роста', 'Когда действовать'],
      color: 'from-blue-500 to-indigo-600',
      bgGradient: 'from-blue-500/10 to-indigo-600/10',
      borderColor: 'border-blue-500/30',
    },
    {
      icon: HelpCircle,
      title: 'Разбор ситуации 🔍',
      description: 'Глубокий анализ сложной ситуации. Выявим корень проблемы и создадим четкий план решения 🎯',
      price: '1000 ₽',
      oldPrice: '4000 ₽',
      duration: '~1500 символов',
      features: ['Суть проблемы', 'Скрытые причины', 'Четкий план', 'Когда ждать результат'],
      color: 'from-purple-500 to-violet-600',
      bgGradient: 'from-purple-500/10 to-violet-600/10',
      borderColor: 'border-purple-500/30',
    },
    {
      icon: Calendar,
      title: 'Прогноз будущего 🔮',
      description: 'Прогнозирование будущих событий. Узнаешь что тебя ждет и получишь рекомендации по подготовке к важным моментам 🌙',
      price: '2000 ₽',
      oldPrice: '8000 ₽',
      duration: '~2700 символов',
      features: ['События ближайших месяцев', 'Важные даты', 'Возможности и вызовы', 'Как подготовиться'],
      color: 'from-orange-500 to-amber-600',
      bgGradient: 'from-orange-500/10 to-amber-600/10',
      borderColor: 'border-orange-500/30',
    },
    {
      icon: GitBranch,
      title: 'Выбор пути ⚖️',
      description: 'Анализ сложного выбора. Рассмотрим все варианты, их последствия и определим оптимальное решение 💫',
      price: '1400 ₽',
      oldPrice: '5600 ₽',
      duration: '~1950 символов',
      features: ['Анализ всех вариантов', 'Последствия решений', 'Мой совет', 'Оптимальное время'],
      color: 'from-teal-500 to-cyan-600',
      bgGradient: 'from-teal-500/10 to-cyan-600/10',
      borderColor: 'border-teal-500/30',
    },
    {
      icon: CheckCircle,
      title: 'Быстрый ответ ⚡',
      description: 'Быстрый и точный ответ на важный вопрос. Получишь четкое "да" или "нет" с детальным обоснованием 🎯',
      price: '750 ₽',
      oldPrice: '3000 ₽',
      duration: '~900 символов',
      features: ['Четкий ответ', 'Почему именно так', 'Дополнительные советы', 'Быстро и честно'],
      color: 'from-red-500 to-pink-600',
      bgGradient: 'from-red-500/10 to-pink-600/10',
      borderColor: 'border-red-500/30',
    },
    {
      icon: Zap,
      title: 'Предназначение души 🌟',
      description: 'Раскрытие кармического предназначения. Узнаешь свою миссию в этой жизни и получишь план духовного развития ✨',
      price: '2500 ₽',
      oldPrice: '10000 ₽',
      duration: '~3000 символов',
      features: ['Твоя кармическая задача', 'Духовные способности', 'Путь развития', 'Препятствия и их смысл'],
      color: 'from-gold-500 to-yellow-600',
      bgGradient: 'from-gold-500/10 to-yellow-600/10',
      borderColor: 'border-gold-500/30',
    },
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="relative py-[120px] bg-gradient-dark overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.03),transparent_70%)]" />
      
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
              <Briefcase className="w-[20px] h-[20px] text-gold-400" />
              <span className="text-[16px] text-gold-400 font-medium">
                Мои услуги
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[48px] md:text-[56px] font-mystical font-bold leading-[1.1] mb-[25px]"
            >
              <span className="text-white">Профессиональные таро-консультации</span>
              <br />
              <span className="text-gradient">со скидкой 75% 🔥</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-[20px] md:text-[22px] text-gray-300 leading-relaxed max-w-[800px] mx-auto"
            >
              Выбери подходящую консультацию и получи детальный анализ в мессенджере! 
              Каждый расклад основан на глубоком анализе энергетики и дает точные прогнозы ✨
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[30px]">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`group relative bg-gradient-to-br ${service.bgGradient} backdrop-blur-sm border ${service.borderColor} rounded-[25px] p-[30px] cursor-pointer overflow-hidden flex flex-col h-full`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-dark-200/40 to-dark-300/40 backdrop-blur-sm" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-[20px]">
                    <div className={`w-[60px] h-[60px] bg-gradient-to-br ${service.color} rounded-[15px] flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-[30px] h-[30px] text-white" />
                    </div>
                    <div className="text-right">
                      {'oldPrice' in service && (
                        <div className="text-[14px] text-gray-500 line-through mb-[2px]">
                          {service.oldPrice}
                        </div>
                      )}
                      <div className={`text-[20px] font-bold bg-gradient-to-r ${service.color} bg-clip-text text-transparent flex items-center gap-[8px]`}>
                        {service.price}
                        {'oldPrice' in service && (
                          <span className="text-[12px] bg-red-500 text-white px-[6px] py-[2px] rounded-full">
                            -75%
                          </span>
                        )}
                      </div>
                      <div className="text-[12px] text-gray-400">
                        {service.duration}
                      </div>
                      {'oldPrice' in service && (
                        <div className="text-[10px] text-gold-400 mt-[2px]">
                          🔥 Скидка для тебя!
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-[20px] font-semibold text-white mb-[15px] group-hover:text-gold-400 transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-[14px] text-gray-300 leading-relaxed mb-[20px]">
                    {service.description}
                  </p>

                  <ul className="space-y-[8px] mb-[25px] flex-grow">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-[10px]">
                        <CheckCircle className="w-[16px] h-[16px] text-gold-400 flex-shrink-0" />
                        <span className="text-[13px] text-gray-400">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToContact}
                    className={`w-full bg-gradient-to-r ${service.color} text-white py-[12px] rounded-full font-semibold text-[14px] transition-all duration-300 hover:shadow-lg group-hover:shadow-lg`}
                  >
                    Заказать расклад
                  </motion.button>
                </div>

                <motion.div
                  className="absolute top-0 right-0 w-[100px] h-[100px] bg-gradient-to-br from-gold-400/10 to-transparent rounded-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center mt-[80px]"
          >
            <div className="mystical-border p-[40px] max-w-[600px] mx-auto">
              <h3 className="text-[24px] font-semibold text-white mb-[15px]">
                🔮 Нужна индивидуальная консультация?
              </h3>
              <p className="text-[16px] text-gray-300 mb-[25px]">
                У тебя сложная или нестандартная ситуация? Не проблема! 💫 Я создам персональный расклад под твой конкретный вопрос. 
                Опиши ситуацию подробно - и получишь максимально точный анализ! ✨
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="btn-primary"
              >
                🌟 Персональный расклад
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
