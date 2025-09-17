# 🚀 Инструкция по развертыванию

## Развертывание на Vercel (рекомендуется)

### 1. Подготовка
1. Зарегистрируйтесь на [Vercel](https://vercel.com)
2. Установите Vercel CLI: `npm i -g vercel`
3. Подключите ваш GitHub репозиторий

### 2. Настройка переменных окружения
В панели Vercel добавьте переменные:

#### Обязательные:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587  
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_EMAIL=your-contact@email.com
```

#### Опциональные:
```
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
NEXT_PUBLIC_YANDEX_METRICA_ID=XXXXXXXXX
```

### 3. Развертывание
```bash
vercel --prod
```

## Развертывание на других платформах

### Netlify
1. Подключите репозиторий
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Добавьте переменные окружения

### Railway
1. Подключите репозиторий
2. Добавьте переменные окружения
3. Railway автоматически определит Next.js

### DigitalOcean App Platform
1. Создайте новое приложение
2. Подключите репозиторий
3. Настройте переменные окружения

## Настройка SMTP

### Gmail
1. Включите 2FA в Google Account
2. Создайте App Password
3. Используйте App Password в `SMTP_PASS`

### Яндекс.Почта
```env
SMTP_HOST=smtp.yandex.ru
SMTP_PORT=465
```

### Mail.ru
```env
SMTP_HOST=smtp.mail.ru  
SMTP_PORT=465
```

## Кастомный домен

### Vercel
1. В настройках проекта → Domains
2. Добавьте ваш домен
3. Настройте DNS записи

### Cloudflare (рекомендуется)
1. Добавьте сайт в Cloudflare
2. Настройте DNS
3. Включите SSL/TLS

## Мониторинг производительности

### Google Analytics
Добавьте в `.env.local`:
```env
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

### Яндекс.Метрика
```env
NEXT_PUBLIC_YANDEX_METRICA_ID=XXXXXXXXX
```

## Чеклист перед запуском

- [ ] Настроены переменные окружения
- [ ] Протестирована отправка email
- [ ] Проверены все ссылки
- [ ] Заменены placeholder изображения
- [ ] Добавлены реальные отзывы
- [ ] Настроена аналитика
- [ ] Проверена работа на мобильных
- [ ] Настроен кастомный домен
- [ ] Добавлен SSL сертификат

## Техническая поддержка

При возникновении проблем:
1. Проверьте логи в панели хостинга
2. Убедитесь в корректности переменных окружения
3. Проверьте работу SMTP
4. Обратитесь к документации хостинга

## Резервное копирование

Рекомендуется настроить автоматическое резервное копирование:
- Код: автоматически через Git
- База данных: если используется
- Медиафайлы: через облачное хранилище
