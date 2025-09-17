'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Play, Instagram, ExternalLink, Heart, MessageCircle } from 'lucide-react'

const VideoTestimonialsSection = () => {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null)

  const videoTestimonials = [
    {
      id: 1,
      thumbnail: '🎬',
      title: 'Анна делится результатом расклада',
      description: 'После любовного расклада нашла свою половинку! 💕',
      instagramUrl: 'https://www.instagram.com/stories/highlights/18027153980417684/',
      views: '1.2k',
      likes: '156',
    },
    {
      id: 2,
      thumbnail: '📱',
      title: 'История Марии о карьерном росте',
      description: 'Поменяла работу по совету из расклада и теперь счастлива! ✨',
      instagramUrl: 'https://www.instagram.com/stories/highlights/18027153980417684/',
      views: '890',
      likes: '127',
    },
    {
      id: 3,
      thumbnail: '💫',
      title: 'Елена о денежном раскладе',
      description: 'Доходы выросли в 3 раза! Карты показали правильный путь 💰',
      instagramUrl: 'https://www.instagram.com/stories/highlights/18027153980417684/',
      views: '2.1k',
      likes: '298',
    },
    {
      id: 4,
      thumbnail: '🌟',
      title: 'Ольга благодарит за прогноз',
      description: 'Все сбылось в точности! Теперь верю в силу карт 🔮',
      instagramUrl: 'https://www.instagram.com/stories/highlights/18027153980417684/',
      views: '1.5k',
      likes: '189',
    },
    {
      id: 5,
      thumbnail: '✨',
      title: 'Катя рассказывает о судьбоносной встрече',
      description: 'Расклад предсказал встречу с будущим мужем! 💍',
      instagramUrl: 'https://www.instagram.com/stories/highlights/18027153980417684/',
      views: '3.2k',
      likes: '421',
    },
    {
      id: 6,
      thumbnail: '🎯',
      title: 'Дарья о быстром ответе',
      description: 'Помогла принять важное решение за 5 минут! ⚡',
      instagramUrl: 'https://www.instagram.com/stories/highlights/18027153980417684/',
      views: '967',
      likes: '98',
    },
  ]

  return (
    <section id="video-testimonials" className="relative py-[120px] bg-gradient-mystic overflow-hidden">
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
              className="inline-flex items-center space-x-[10px] bg-pink-500/10 border border-pink-500/30 rounded-full px-[25px] py-[12px] mb-[30px]"
            >
              <Play className="w-[20px] h-[20px] text-pink-400" />
              <span className="text-[16px] text-pink-400 font-medium">
                Видео отзывы
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[48px] md:text-[56px] font-mystical font-bold leading-[1.1] mb-[25px]"
            >
              <span className="text-white">Живые эмоции</span>
              <br />
              <span className="text-gradient">моих красоток 🎬</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-[20px] md:text-[22px] text-gray-300 leading-relaxed max-w-[700px] mx-auto"
            >
              Настоящие истории девочек, которые довериться картам и изменили свою жизнь! 
              Смотри видео отзывы в моем Insta ✨
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mb-[60px]">
              {videoTestimonials.map((video, index) => (
                <motion.a
                  key={video.id}
                  href={video.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative bg-gradient-to-br from-dark-200/60 to-dark-300/60 backdrop-blur-sm border border-pink-500/30 rounded-[25px] p-[20px] cursor-pointer overflow-hidden block"
                >
                <div className="relative">
                  <div className="aspect-[4/3] bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-[15px] flex items-center justify-center mb-[15px] relative overflow-hidden">
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                      className="text-[48px]"
                    >
                      {video.thumbnail}
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    >
                      <Play className="w-[40px] h-[40px] text-white" />
                    </motion.div>

                    <div className="absolute top-[10px] right-[10px] bg-black/70 rounded-full px-[10px] py-[5px] text-[12px] text-white">
                      {video.views} просмотров
                    </div>
                  </div>

                  <h4 className="text-[16px] font-semibold text-white mb-[8px] group-hover:text-pink-400 transition-colors duration-300">
                    {video.title}
                  </h4>

                  <p className="text-[14px] text-gray-300 leading-relaxed mb-[15px]">
                    {video.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-[15px] text-[12px] text-gray-400">
                      <div className="flex items-center space-x-[5px]">
                        <Heart className="w-[14px] h-[14px] text-red-400" />
                        <span>{video.likes}</span>
                      </div>
                      <div className="flex items-center space-x-[5px]">
                        <MessageCircle className="w-[14px] h-[14px] text-blue-400" />
                        <span>Комментарии</span>
                      </div>
                    </div>

                      <div className="flex items-center space-x-[5px] text-[12px] text-pink-400">
                        <Instagram className="w-[14px] h-[14px]" />
                        <span>Смотреть</span>
                        <ExternalLink className="w-[12px] h-[12px]" />
                      </div>
                  </div>
                </div>

                <motion.div
                  className="absolute top-0 right-0 w-[80px] h-[80px] bg-gradient-to-br from-pink-400/10 to-transparent rounded-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                />
                </motion.a>
              ))}
            </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center"
          >
            <div className="mystical-border p-[40px] max-w-[600px] mx-auto">
              <h3 className="text-[24px] font-semibold text-white mb-[15px]">
                Хочешь увидеть больше отзывов?
              </h3>
              <p className="text-[16px] text-gray-300 mb-[25px]">
                Подпишись на мой Insta @taro_lina_79 и смотри реальные истории 
                моих клиентов каждый день! ✨
              </p>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.instagram.com/stories/highlights/18027153980417684/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center space-x-[10px]"
              >
                <Instagram className="w-[20px] h-[20px]" />
                <span>Подписаться на Insta</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default VideoTestimonialsSection
