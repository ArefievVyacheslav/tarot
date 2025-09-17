# Деплой на Netlify

## Настройка проекта

Проект уже настроен для деплоя на Netlify:

1. **next.config.js** - настроен для статического экспорта
2. **netlify.toml** - конфигурация для Netlify
3. **public/_redirects** - для правильной работы SPA

## Инструкция по деплою

### Вариант 1: Через GitHub (рекомендуется)

1. Зайди на [netlify.com](https://netlify.com)
2. Нажми "New site from Git"
3. Выбери GitHub и найди репозиторий `ArefievVyacheslav/tarot`
4. Настройки деплоя:
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
   - **Node version**: `18`
5. Нажми "Deploy site"

### Вариант 2: Drag & Drop

1. Выполни команду: `npm run build`
2. Зайди на [netlify.com](https://netlify.com)
3. Перетащи папку `out` в область "Deploy manually"
4. Сайт будет доступен по ссылке типа `https://random-name.netlify.app`

## Настройка домена

1. В панели Netlify зайди в "Domain settings"
2. Добавь свой домен
3. Настрой DNS записи:
   - A record: `75.2.60.5`
   - CNAME: `www` -> `your-site.netlify.app`

## Переменные окружения

Если понадобятся переменные окружения, добавь их в:
- Site settings → Environment variables

## Автоматический деплой

При подключении к GitHub каждый push в main ветку будет автоматически деплоить сайт.

## Проверка

После деплоя проверь:
- [ ] Главная страница загружается
- [ ] Все ссылки работают
- [ ] Мобильная версия корректна
- [ ] Формы работают (если есть)
- [ ] Изображения загружаются

## Поддержка

Если что-то не работает:
1. Проверь логи в панели Netlify
2. Убедись что все файлы загружены
3. Проверь настройки в netlify.toml
