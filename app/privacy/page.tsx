'use client'

import { motion } from 'framer-motion'
import { Shield, Eye, Lock, UserCheck, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gradient-mystic">
      <div className="section-padding py-[120px]">
        <div className="container-max max-w-[800px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-[60px]"
          >
            <div className="inline-flex items-center space-x-[10px] bg-gold-500/10 border border-gold-500/30 rounded-full px-[25px] py-[12px] mb-[30px]">
              <Shield className="w-[20px] h-[20px] text-gold-400" />
              <span className="text-[16px] text-gold-400 font-medium">
                🛡️ Политика конфиденциальности
              </span>
            </div>

            <h1 className="text-[48px] md:text-[56px] font-mystical font-bold leading-[1.1] mb-[25px]">
              <span className="text-white">Защита твоих</span>
              <br />
              <span className="text-gradient">секретов 🔮</span>
            </h1>

            <p className="text-[20px] text-gray-300 leading-relaxed">
              Твоя конфиденциальность священна для меня, красотка! ✨
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mystical-border p-[40px] space-y-[40px]"
          >
            <section>
              <div className="flex items-center space-x-[15px] mb-[20px]">
                <div className="w-[50px] h-[50px] bg-gradient-gold rounded-full flex items-center justify-center">
                  <UserCheck className="w-[25px] h-[25px] text-dark-100" />
                </div>
                <h2 className="text-[24px] font-semibold text-gold-400">
                  📝 Какую информацию я собираю
                </h2>
              </div>
              <div className="text-[16px] text-gray-300 leading-relaxed space-y-[15px] ml-[65px]">
                <p>
                  Детка, я собираю только то, что нужно для качественной работы с тобой:
                </p>
                <ul className="list-disc pl-[20px] space-y-[8px]">
                  <li>🔮 Твои вопросы для расклада</li>
                  <li>💬 Контактные данные (имя, мессенджер)</li>
                  <li>💳 Информацию об оплате (только для проведения транзакции)</li>
                  <li>📱 Переписку в мессенджерах</li>
                </ul>
              </div>
            </section>

            <section>
              <div className="flex items-center space-x-[15px] mb-[20px]">
                <div className="w-[50px] h-[50px] bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center">
                  <Eye className="w-[25px] h-[25px] text-white" />
                </div>
                <h2 className="text-[24px] font-semibold text-gold-400">
                  🔒 Как я использую эту информацию
                </h2>
              </div>
              <div className="text-[16px] text-gray-300 leading-relaxed space-y-[15px] ml-[65px]">
                <p>
                  Вся информация используется исключительно для:
                </p>
                <ul className="list-disc pl-[20px] space-y-[8px]">
                  <li>✨ Проведения качественного расклада именно для тебя</li>
                  <li>💬 Общения и консультаций</li>
                  <li>💳 Обработки платежей</li>
                  <li>📞 Связи с тобой по поводу заказа</li>
                </ul>
                <p className="text-gold-400 font-medium">
                  🚫 Я НИКОГДА не продаю, не передаю и не распространяю твои данные третьим лицам!
                </p>
              </div>
            </section>

            <section>
              <div className="flex items-center space-x-[15px] mb-[20px]">
                <div className="w-[50px] h-[50px] bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center">
                  <Lock className="w-[25px] h-[25px] text-white" />
                </div>
                <h2 className="text-[24px] font-semibold text-gold-400">
                  🛡️ Как я защищаю твои данные
                </h2>
              </div>
              <div className="text-[16px] text-gray-300 leading-relaxed space-y-[15px] ml-[65px]">
                <ul className="list-disc pl-[20px] space-y-[8px]">
                  <li>🔐 Все переписки хранятся в зашифрованном виде</li>
                  <li>📱 Использую только защищенные мессенджеры</li>
                  <li>🔑 Никто кроме меня не имеет доступа к нашим диалогам</li>
                  <li>💾 Регулярно удаляю старые диалоги (через 6 месяцев)</li>
                  <li>🚫 Никогда не делюсь деталями раскладов с посторонними</li>
                </ul>
              </div>
            </section>

            <section>
              <div className="text-[16px] text-gray-300 leading-relaxed space-y-[15px]">
                <h3 className="text-[20px] font-semibold text-gold-400 mb-[15px]">
                  ⚖️ Твои права
                </h3>
                <p>
                  Красотка, ты всегда можешь:
                </p>
                <ul className="list-disc pl-[20px] space-y-[8px]">
                  <li>📝 Запросить копию всех данных о тебе</li>
                  <li>✏️ Попросить исправить неточности</li>
                  <li>🗑️ Потребовать удаления всех данных</li>
                  <li>🚫 Отозвать согласие на обработку</li>
                </ul>
                <p className="text-gold-400">
                  Просто напиши мне в Telegram @taro_lina_79 - решим все вопросы! 💫
                </p>
              </div>
            </section>

            <section className="bg-gradient-to-br from-gold-500/10 to-purple-600/10 border border-gold-500/30 rounded-[20px] p-[30px]">
              <h3 className="text-[20px] font-semibold text-gold-400 mb-[15px]">
                💎 Моя личная гарантия
              </h3>
              <p className="text-[16px] text-gray-300 leading-relaxed">
                Дорогая, я работаю с 2016 года и за все это время НИ РАЗУ не нарушила конфиденциальность клиентов! 
                Твои секреты останутся только между нами - это основа доверия в магической работе. 
                Обращайся ко мне как к подруге - я никогда тебя не подведу! 🌟✨
              </p>
            </section>

            <div className="text-[14px] text-gray-500 text-center">
              <p>Последнее обновление: Декабрь 2024</p>
              <p className="mt-[10px]">
                По всем вопросам пиши в Telegram: 
                <a href="https://t.me/taro_lina_79" className="text-gold-400 hover:text-gold-300 transition-colors duration-300 ml-[5px]">
                  @taro_lina_79
                </a>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-[60px]"
          >
            <Link
              href="/"
              className="inline-flex items-center space-x-[10px] btn-secondary px-[30px] py-[15px]"
            >
              <ArrowLeft className="w-[20px] h-[20px]" />
              <span>🏠 Вернуться на главную</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
