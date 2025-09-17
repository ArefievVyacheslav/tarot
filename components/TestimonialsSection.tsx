'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight, User } from 'lucide-react'

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const testimonials = [
    {
      id: 1,
      name: 'Катя М. 💕',
      service: 'Любовный расклад',
      text: 'Девочки, я в ШОКЕ!!! 😭✨ Лина описала моего парня прям В ТОЧКУ - даже то, что я сама не замечала! Говорила что он серьезно настроен, но осторожен из-за прошлого опыта... И ведь все оказалось правдой! Теперь мы вместе и я понимаю его намного лучше 🙏',
      rating: 5,
      date: '3 дня назад',
    },
    {
      id: 2,
      name: 'Александра К. 🌟',
      service: 'Денежный расклад',
      text: 'Лина, ты ВОЛШЕБНИЦА!!! 💰 Сказала что деньги придут через творчество в марте. Я рисую для себя и думала "какое творчество, о чем ты..."😅 А тут заказ на иллюстрации свалился как снег на голову! Теперь зарабатываю больше основной работы! СПАСИБО 🔥',
      rating: 5,
      date: '1 неделя назад',
    },
    {
      id: 3,
      name: 'Марина З. ⚡',
      service: 'Карьерный расклад',
      text: 'После увольнения была в панике... Лина сказала четко - это освобождение места для лучшего! Что через 2 месяца будет офер мечты. Не верила, но БАМ! 💥 Ровно через 2 месяца предложили руководящую должность с зарплатой в 2 раза больше! 😍',
      rating: 5,
      date: '2 недели назад',
    },
    {
      id: 4,
      name: 'Дарья Н. 🔮',
      service: 'Быстрый ответ',
      text: 'Спрашивала стоит ли переезжать. Лина прямо: "НЕТ! Подожди до осени, сейчас не твое время". Чуть не ослушалась, но интуиция подсказала довериться 🙏 Осенью появился ИДЕАЛЬНЫЙ вариант! А если бы поехала летом - была бы фигня полная!',
      rating: 5,
      date: '4 дня назад',
    },
    {
      id: 5,
      name: 'Юлия Р. 💫',
      service: 'Разбор ситуации',
      text: 'Конфликт с подругой меня добивал... Лина разложила ВСЕ как на ладони! Оказалось подруга банально завидовала моей новой работе 😅 Дала четкие советы как себя вести. Последовала - и мы стали еще крепче дружить! 💗 Лина читает людей как рентген!',
      rating: 5,
      date: '5 дней назад',
    },
    {
      id: 6,
      name: 'Анастасия Б. ✨',
      service: 'Прогноз будущего',
      text: 'Прогноз на полгода заказала. Лина предупредила про здоровье в апреле - "иди проверься заранее!". Пошла к врачам и ВОВРЕМЯ поймали проблему на раннем этапе! 😱 Сейчас все ОК, но без этого предупреждения... Лина СПАСЛА меня!',
      rating: 5,
      date: '1 неделя назад',
    },
    {
      id: 7,
      name: 'Ольга С. 🌹',
      service: 'Выбор пути',
      text: 'Декрет или работа? Лина показала последствия КАЖДОГО варианта в деталях! Если работа - повышение через год, но пропущу важное с малышом. Выбрала декрет и НИ КАПЛИ не жалею! 👶 А коллегу и правда повысили через год...',
      rating: 5,
      date: '3 недели назад',
    },
    {
      id: 8,
      name: 'Екатерина Л. 🔥',
      service: 'Предназначение души',
      text: 'Я РЕВЕЛА от этого расклада!!! 😭 Лина рассказала про мою кармическую задачу так глубоко... Все паззлы сложились - детские травмы, странные ситуации... ТЕПЕРЬ все понятно! Начала терапию и чувствую как исцеляюсь 🦋 ЭТО НЕЧТО!',
      rating: 5,
      date: '2 недели назад',
    },
    {
      id: 9,
      name: 'Виктория П. 💎',
      service: 'Любовный расклад',
      text: 'После развода думала все, любовь мимо... Лина: "В октябре встретишь СВОЕГО человека!" 35 лет мне, думаю да ладно 😅 НО! В октябре на ДР подруги познакомилась с МУЖЧИНОЙ МЕЧТЫ! 😍 Уже полгода вместе, планируем свадьбу!',
      rating: 5,
      date: '6 дней назад',
    },
    {
      id: 10,
      name: 'Светлана Ю. 🌟',
      service: 'Денежный расклад',
      text: 'Скептически настроена была... Но Лина ТАК точно описала мои денежные блоки! "Деньги есть, но ты их сама отталкиваешь страхами". Дала упражнения для работы с установками. Месяц работала над собой и ОФИГЕЛА! 💰 Доход +60%! МАГИЯ какая-то!',
      rating: 5,
      date: '2 дня назад',
    },
  ]

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlay, testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlay(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlay(false)
  }

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlay(false)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-[16px] h-[16px] ${
          i < rating ? 'text-gold-400 fill-current' : 'text-gray-600'
        }`}
      />
    ))
  }

  return (
    <section id="testimonials" className="relative py-[120px] bg-dark-100 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(251,191,36,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(147,51,234,0.05),transparent_50%)]" />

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
              <Star className="w-[20px] h-[20px] text-gold-400" />
              <span className="text-[16px] text-gold-400 font-medium">
                Отзывы клиентов
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[48px] md:text-[56px] font-mystical font-bold leading-[1.1] mb-[25px]"
            >
              <span className="text-white">Реальные истории</span>
              <br />
              <span className="text-gradient">моих красоток 💫</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-[20px] md:text-[22px] text-gray-300 leading-relaxed max-w-[700px] mx-auto"
            >
              Живые отзывы девочек, которые получили честные ответы и изменили свою жизнь! 
              Читай и убеждайся - я реально творю чудеса ✨🔮
            </motion.p>
          </motion.div>

          <div className="relative max-w-[1000px] mx-auto">
            <div className="relative h-[400px] md:h-[350px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <div className="mystical-border p-[40px] md:p-[50px] h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-[25px]">
                        <div className="flex items-center space-x-[15px]">
                          <div className="w-[60px] h-[60px] bg-gradient-gold rounded-full flex items-center justify-center">
                            <User className="w-[30px] h-[30px] text-dark-100" />
                          </div>
                          <div>
                            <h4 className="text-[20px] font-semibold text-white">
                              {testimonials[currentIndex].name}
                            </h4>
                            <p className="text-[14px] text-gold-400">
                              {testimonials[currentIndex].service}
                            </p>
                          </div>
                        </div>
                        <Quote className="w-[40px] h-[40px] text-gold-400/30" />
                      </div>

                      <p className="text-[18px] md:text-[20px] text-gray-300 leading-relaxed mb-[25px] italic">
                        &ldquo;{testimonials[currentIndex].text}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-[10px]">
                        {renderStars(testimonials[currentIndex].rating)}
                      </div>
                      <span className="text-[14px] text-gray-400">
                        {testimonials[currentIndex].date}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between mt-[40px]">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-[50px] h-[50px] bg-dark-200/50 border border-gold-500/30 rounded-full flex items-center justify-center text-gold-400 hover:bg-gold-500/10 transition-colors duration-300"
              >
                <ChevronLeft className="w-[24px] h-[24px]" />
              </motion.button>

              <div className="flex items-center space-x-[10px]">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.2 }}
                    onClick={() => goToTestimonial(index)}
                    className={`w-[12px] h-[12px] rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-gold-400 scale-125'
                        : 'bg-gray-600 hover:bg-gold-400/50'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-[50px] h-[50px] bg-dark-200/50 border border-gold-500/30 rounded-full flex items-center justify-center text-gold-400 hover:bg-gold-500/10 transition-colors duration-300"
              >
                <ChevronRight className="w-[24px] h-[24px]" />
              </motion.button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-[40px] mt-[80px]"
          >
            <div className="text-center">
              <div className="text-[48px] font-bold text-gradient mb-[10px]">500+</div>
              <div className="text-[18px] text-gray-300">Довольных клиентов</div>
              <div className="text-[14px] text-gray-500 mt-[5px]">за все время работы</div>
            </div>
            <div className="text-center">
              <div className="text-[48px] font-bold text-gradient mb-[10px]">98%</div>
              <div className="text-[18px] text-gray-300">Точность прогнозов</div>
              <div className="text-[14px] text-gray-500 mt-[5px]">подтвержденная клиентами</div>
            </div>
            <div className="text-center">
              <div className="text-[48px] font-bold text-gradient mb-[10px]">5.0</div>
              <div className="text-[18px] text-gray-300">Средняя оценка</div>
              <div className="flex items-center justify-center mt-[10px] space-x-[5px]">
                {renderStars(5)}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
