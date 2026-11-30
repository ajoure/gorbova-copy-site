import{r as n,j as e}from"./index-Cdp7Mpym.js";import{a1 as $,u as Y,cd as X,b as Z,aU as _,aR as b,cm as S,aK as w,D as J,bU as p,b9 as ee,af as Q,M as v,d0 as z,K as y,c$ as D,cU as se,bV as te,h as ie,W as re,$ as ae,ac as ne,B as x,a7 as oe,O as M,d1 as le,_ as ce,a0 as de,bR as me,I as ue,X as he,av as j,w as o,x as c,y as d,z as l,cW as W,cX as I,cY as R,cZ as F,aY as U,d2 as f,cC as xe}from"./App-CK9wdBC6.js";import{W as pe}from"./wand-sparkles-BxNCax8l.js";import{B as ge}from"./blocks-D6QWliDb.js";import{T as je}from"./type-B6hHLu60.js";import{S as fe}from"./square-check-big-sL4pDbZd.js";import{F as Ne}from"./folder-open-CsR6R09N.js";import{U as G}from"./user-plus-DUasMcZg.js";import{L as E}from"./layout-dashboard-D8YVcw7i.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=$("Grid3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]),B=[{id:"auth",title:"Регистрация и вход",icon:G,content:`
**Регистрация**
1. Нажмите «Регистрация» на главной странице
2. Введите e-mail и придумайте пароль
3. Подтверждение по e-mail не требуется — вы сразу получите доступ

**Вход**
- Используйте e-mail и пароль, указанные при регистрации
- Если забыли пароль — нажмите «Восстановить пароль»

**Безопасность**
- Не передавайте свой пароль третьим лицам
- Выходите из аккаунта на чужих устройствах
    `},{id:"dashboard",title:"Личный кабинет",icon:E,content:`
**Главная панель**
- Обзор вашей подписки и доступных функций
- Быстрый доступ к инструментам

**База знаний**
- Раздел «База знаний» содержит обучающие материалы
- Доступны статьи, видео и тесты
- Контент открывается в зависимости от вашего тарифа

**Профиль**
- Ваши персональные данные
- Привязка Telegram для уведомлений

**История заказов**
- Список всех ваших покупок
- Статусы оплаты и чеки
    `},{id:"subscriptions",title:"Подписки",icon:z,content:`
**Уровни подписки (Клуб «Буква Закона»)**
- **Free** — базовый бесплатный доступ
- **Старт** — начальный тариф клуба
- **Практик** — расширенный доступ
- **Эксперт** — полный доступ ко всем материалам

**Срок действия**
- Подписка активна 1 календарный месяц (например, 27.01 → 27.02)
- За 3 дня до окончания вы получите напоминание в Telegram
- Продлить подписку можно в любой момент
- Доступ сохраняется до конца последнего дня подписки
    `},{id:"payments",title:"Платежи",icon:w,content:`
**Способы оплаты**
- **Банковская карта** — Visa, Mastercard, Белкарт
- **ЕРИП** — через интернет-банк или инфокиоск

**Процесс оплаты**
1. Выберите тариф
2. Нажмите «Оплатить»
3. Следуйте инструкциям платёжной системы
4. После оплаты подписка активируется автоматически

**Проблемы с оплатой**
- Если платёж не прошёл — попробуйте другой способ
- Свяжитесь с поддержкой, если проблема повторяется
    `},{id:"documents",title:"Документы",icon:y,content:`
**Генератор ответов МНС**
- Загрузите запрос от налоговой
- Система автоматически сформирует ответ
- Скачайте готовый документ в Word

**История документов**
- Все созданные документы сохраняются
- Вы можете скачать их повторно
    `},{id:"telegram",title:"Telegram-интеграция",icon:Q,content:`
**Привязка аккаунта**
1. Нажмите «Привязать Telegram» в личном кабинете
2. Перейдите к боту и нажмите Start
3. Введите код привязки

**Уведомления**
- Напоминания об окончании подписки
- Важные системные сообщения

**Telegram-клубы**
- Приватные чаты для подписчиков
- Доступ выдаётся автоматически при оплате
- При окончании подписки доступ отзывается
    `},{id:"tools",title:"Инструменты",icon:ae,content:`
**Колесо баланса**
- Оцените удовлетворённость 8 сферами жизни
- Визуализация покажет зоны для развития
- Ставьте цели и задачи по каждой сфере

**Матрица Эйзенхауэра**
- Распределяйте задачи по важности и срочности
- 4 квадранта: делать, планировать, делегировать, удалить
- Интеграция с задачами из Колеса баланса
    `}],H=[{id:"admin",title:"Общие сведения",icon:b,requiredPermission:null,content:`
**Доступ к админ-панели**
- Требуется роль администратора
- Вход через /admin

**Разделы админки**
- Клиенты — управление пользователями
- Заказы — просмотр и управление платежами
- Продукты — тарифы и подписки
- Интеграции — внешние сервисы
- Роли — управление правами доступа
    `},{id:"admin-impersonate",title:"Вход как пользователь",icon:S,requiredPermission:"users.impersonate",content:`
**Зачем нужно**
- Диагностика проблем пользователя
- Проверка отображения данных

**Как использовать**
1. Найдите пользователя в разделе «Клиенты»
2. Нажмите ⋮ → «Войти как пользователь»
3. Вы увидите систему глазами клиента
4. Для выхода нажмите «Вернуться к админке»

**Важно**: все действия логируются
    `},{id:"orders",title:"Управление заказами",icon:w,requiredPermission:"orders.view",content:`
**Статусы заказов**
- **pending** — ожидает оплаты
- **paid** — оплачен успешно
- **failed** — ошибка оплаты
- **refunded** — возврат средств

**Фильтрация**
- По статусу, дате, способу оплаты
- Поиск по e-mail клиента

**Дубликаты**
- Система отмечает возможные повторные оплаты
- Проверяйте перед обработкой
    `},{id:"duplicates",title:"Дубликаты клиентов",icon:J,requiredPermission:"users.view",content:`
**Как появляются**
- Клиент регистрируется с разных e-mail
- Но использует один телефон

**Что делать**
1. Откройте раздел «Дубликаты»
2. Просмотрите кейс — группу похожих профилей
3. Выберите основной профиль
4. Нажмите «Объединить»

**Результат**
- Все заказы и подписки переносятся на основной профиль
- Дубликаты архивируются
    `},{id:"integrations",title:"Интеграции",icon:p,requiredPermission:"integrations.view",content:`
**Доступные интеграции**
- **amoCRM** — синхронизация клиентов
- **GetCourse** — вебхуки заказов
- **bePaid** — приём платежей
- **Email** — отправка писем
- **Telegram** — боты и клубы

**Статусы**
- ✓ connected — работает
- ✗ disconnected — отключена
- ⚠ error — требует внимания
    `},{id:"integrations-sync",title:"Синхронизация данных",icon:ee,requiredPermission:"integrations.view",content:`
**Направления**
- **Import** — данные приходят из внешней системы
- **Export** — данные уходят во внешнюю систему
- **Bidirectional** — двусторонний обмен

**Настройки**
- Фильтры — какие данные синхронизировать
- Стратегия конфликтов — что делать при расхождениях
- Расписание — автоматическая или ручная синхронизация
    `},{id:"integrations-mapping",title:"Соответствие полей",icon:be,requiredPermission:"integrations.view",content:`
**Зачем нужно**
- Связывает поля в CRM с полями в платформе
- Например: «Телефон» в amoCRM → «phone» в профиле

**Настройка**
1. Откройте интеграцию
2. Перейдите в «Настройки синхронизации»
3. Укажите соответствия полей

**Ключевые поля**
- Обязательны для идентификации записей
- Обычно это e-mail или телефон
    `},{id:"telegram-bots",title:"Telegram-боты",icon:Q,requiredPermission:"telegram.manage",content:`
**Добавление бота**
1. Создайте бота у @BotFather
2. Скопируйте токен
3. Добавьте в раздел «Telegram → Боты»

**Настройка webhook**
- Нажмите «Установить webhook»
- Бот начнёт получать сообщения

**Проверка связи**
- Нажмите «Проверить» для теста подключения
    `},{id:"telegram-clubs",title:"Telegram-клубы",icon:S,requiredPermission:"telegram.manage",content:`
**Создание клуба**
1. Добавьте бота в чат/канал как администратора
2. Создайте клуб в админке
3. Укажите ID чата и настройки

**Режимы доступа**
- **AUTO** — автоматическая выдача при оплате
- **MANUAL** — только ручная выдача

**Режимы отзыва**
- **KICK** — удаление из чата
- **BAN** — бан пользователя
    `},{id:"telegram-notifications",title:"Уведомления",icon:v,requiredPermission:"telegram.manage",content:`
**Автоматические**
- Напоминание за 3 дня до окончания подписки
- Отправляются ежедневно в 10:00

**Ручные**
- Отправка конкретному пользователю из карточки клиента
- Массовая рассылка всем с активной подпиской

**Типы сообщений**
- Напоминание о подписке
- Приветствие
- Произвольный текст
    `},{id:"roles",title:"Роли и права",icon:b,requiredPermission:"roles.manage",content:`
**Системные роли**
- **user** — обычный пользователь
- **admin** — администратор
- **superadmin** — полный доступ

**Права (permissions)**
- users.view — просмотр клиентов
- users.update — редактирование
- orders.view — просмотр заказов
- entitlements.manage — управление подписками

**Назначение ролей**
- Через раздел «Роли» в админке
- Или при приглашении пользователя
    `},{id:"amocrm",title:"amoCRM",icon:p,requiredPermission:"integrations.manage",content:`
**Подключение**
1. Укажите поддомен (часть до .amocrm.ru)
2. Авторизуйтесь через OAuth
3. Выберите воронку для синхронизации

**Что синхронизируется**
- Контакты и сделки
- Статусы и поля

**Webhook**
- Скопируйте URL из настроек интеграции
- Вставьте в amoCRM → Настройки → API → Webhooks
    `},{id:"getcourse",title:"GetCourse",icon:p,requiredPermission:"integrations.manage",content:`
**Подключение**
1. Укажите название аккаунта GetCourse
2. Введите секретный ключ API

**Webhook для заказов**
- Скопируйте URL из настроек
- Добавьте в GetCourse при создании процесса

**Что приходит**
- Информация о заказах и оплатах
- Данные клиентов
    `},{id:"bepaid",title:"bePaid",icon:z,requiredPermission:"integrations.manage",content:`
**Настройка**
- ID магазина и секретный ключ — в настройках bePaid
- URL для webhook — укажите в личном кабинете bePaid

**Способы оплаты**
- Банковские карты
- ЕРИП (QR-код и номер плательщика)

**Статусы**
- Обрабатываются автоматически через webhook
    `},{id:"email",title:"Email-рассылки",icon:v,requiredPermission:"email.manage",content:`
**Настройка SMTP**
- Укажите сервер, порт, логин и пароль
- Проверьте подключение

**Шаблоны писем**
- Создавайте HTML-шаблоны с переменными
- {{name}}, {{email}}, {{amount}} — подставляются автоматически

**Отправка**
- Автоматическая по триггерам
- Ручная из карточки клиента
    `},{id:"closing-documents",title:"Закрывающие документы",icon:y,requiredPermission:"roles.manage",content:`
**Система закрывающих документов**
Автоматическая генерация счёт-актов для клиентов после оплаты.

**Исполнители (Админка → Исполнители)**
- Управление реквизитами компаний/ИП, от имени которых выставляются документы
- Добавление, редактирование, удаление исполнителей
- Установка исполнителя по умолчанию (используется автоматически)

**Реквизиты клиентов (ЛК → Настройки → Реквизиты)**
Клиенты заполняют свои данные для получения закрывающих документов:
- **Физлицо** — ФИО, паспортные данные, банковские реквизиты
- **ИП** — название, УНП, адрес, свидетельство о регистрации
- **Юрлицо** — название, ОПФ, УНП, должность и ФИО руководителя

**Генерация документов**
1. Клиент оплачивает заказ
2. Система проверяет, заполнены ли реквизиты
3. Если да — генерируется счёт-акт, отправляется на e-mail
4. Документ доступен в разделе «Мои покупки»

**Типы документов**
- **Счёт** — для предоплаты
- **Акт выполненных работ** — после оказания услуги
- **Счёт-акт** — комбинированный документ

**Ручная генерация**
В разделе «Мои покупки» клиент может:
- Скачать счёт (до оплаты)
- Скачать акт (после оплаты)
- Получить чек bePaid
    `},{id:"trainings",title:"Управление тренингами",icon:D,requiredPermission:"products.manage",content:`
**Общая структура**
Система тренингов состоит из:
- **Модули** — папки для группировки уроков (например «База знаний»)
- **Уроки** — отдельные единицы контента (статьи, видео, тесты)
- **Блоки** — элементы внутри урока (текст, видео, тесты и др.)

**Навигация**
- Панель управления → Тренинги → Список модулей
- Внутри модуля → Список уроков
- Внутри урока → Редактор блоков

**Два типа контента**
1. **Модуль + уроки** — классическая структура курса
2. **Standalone-уроки** — отдельные карточки без видимого модуля (для выпусков, ответов на вопросы)

**Разделы контента**
- **База знаний** — справочные материалы, доступные по подписке
- **Продукты** — отдельные курсы и программы
- **Обучение** — дополнительные обучающие материалы
    `},{id:"trainings-wizard",title:"Мастер создания контента",icon:pe,requiredPermission:"products.manage",content:`
**Быстрый старт**
Нажмите «+ Мастер» на странице тренингов для запуска 5-шагового помощника.

**Шаг 1: Выбор раздела**
Где будет отображаться контент в меню пользователя:
- База знаний
- Продукты
- Обучение

**Шаг 2: Тип контента**
- **Модуль** — создаёт папку для нескольких уроков
- **Урок** — создаёт standalone-урок (карточка сразу в разделе)

**Шаг 3: Заполнение данных**
- Название и URL-адрес (slug) генерируются автоматически
- Описание и обложка (можно загрузить или сгенерировать AI)
- Цвет градиента фона

**Шаг 4: Настройка доступа**
- Выбор продуктов и тарифов, которым доступен контент
- Пустой выбор = доступно всем авторизованным

**Шаг 5: Готово**
- Переход к редактору контента
- Добавление ещё уроков
    `},{id:"lesson-editor",title:"Редактор уроков",icon:ge,requiredPermission:"products.manage",content:`
**Блочный редактор**
Контент урока состоит из блоков, которые можно добавлять, редактировать и переставлять.

**Добавление блока**
1. Нажмите «+ Добавить блок»
2. Выберите категорию (Текст, Медиа, Интерактив, Тесты)
3. Выберите тип блока
4. Заполните содержимое

**Перетаскивание**
- Хватайте за иконку ≡ слева от блока
- Перетащите в нужную позицию
- Порядок сохраняется автоматически

**Предпросмотр**
- Кнопка «Просмотр» показывает урок глазами ученика
- «Редактирование» возвращает в режим правки
- «На сайте» открывает урок в новой вкладке

**Удаление блока**
- Красная иконка корзины справа от блока
- Подтверждение удаления обязательно
    `},{id:"blocks-text",title:"Блоки: Текст и структура",icon:je,requiredPermission:"products.manage",content:`
**Заголовок** (Heading)
- Уровни H1–H6
- Для структурирования урока

**Текст** (Text)
- Поддержка HTML: <b>, <i>, <ul>, <li>, <a href="...">
- Для абзацев и форматированного текста

**Аккордеон** (Accordion)
- Сворачиваемые секции
- Для FAQ или скрытия деталей

**Вкладки** (Tabs)
- Несколько вкладок с контентом
- Для альтернативных вариантов

**Спойлер** (Spoiler)
- Скрытый текст с кнопкой «Показать»
- Для ответов на задания

**Выноска** (Callout)
- Цветные блоки с иконками
- Типы: Информация, Успех, Внимание, Важно, Совет, Цитата, Итог

**Цитата** (Quote)
- Оформленная цитата с автором
    `},{id:"blocks-media",title:"Блоки: Медиа-контент",icon:se,requiredPermission:"products.manage",content:`
**Видео** (Video)
- Поддержка YouTube, Vimeo, Kinescope
- Автоопределение провайдера по ссылке
- Вставляйте ссылку — встраивание автоматическое

**Аудио** (Audio)
- Прямая ссылка на MP3/WAV файл
- Встроенный плеер браузера

**Изображение** (Image)
- Drag & Drop загрузка (до 10 МБ)
- Или вставка URL изображения
- Настройка ширины (25–100%)

**Галерея** (Gallery)
- Несколько изображений в сетке
- Настройка колонок (2–4)
- Lightbox при клике на изображение

**Файл** (File)
- Ссылка на скачивание любого файла
- Название и описание файла
    `},{id:"blocks-interactive",title:"Блоки: Интерактив",icon:te,requiredPermission:"products.manage",content:`
**Кнопки** (Buttons)
- Одна или несколько кнопок
- Настройка текста и ссылки
- Стили: Primary, Outline

**Встраивание** (Embed)
- Google Docs, Slides, Forms
- Любые iframe-совместимые сервисы
- Настройка высоты виджета

**Разделитель** (Divider)
- Горизонтальная линия
- Для визуального разделения блоков

**Хронология** (Timeline)
- Временная шкала событий
- Для пошаговых историй и процессов

**Шаги** (Steps)
- Нумерованные этапы
- Вертикальный или горизонтальный вид
- Для инструкций и руководств
    `},{id:"blocks-quiz",title:"Блоки: Тесты и проверки",icon:fe,requiredPermission:"products.manage",content:`
**Один ответ** (Quiz Single)
- Радио-кнопки
- Один правильный вариант
- Пояснение после ответа

**Несколько ответов** (Quiz Multiple)
- Чек-боксы
- Несколько правильных вариантов

**Да/Нет** (Quiz True/False)
- Утверждение верно или ложно
- Быстрая проверка знаний

**Заполнить пропуск** (Fill Blank)
- Текст с пропущенными словами
- Ввод ответа учеником

**Соответствие** (Matching)
- Соединить пары перетаскиванием
- Для связывания понятий

**Последовательность** (Sequence)
- Расставить в правильном порядке
- Для проверки понимания процессов

**Точка на изображении** (Hotspot)
- Клик по области картинки
- Для схем и диаграмм

**Общие настройки тестов**
- Баллы за правильный ответ
- Пояснение после проверки
- Кнопка «Попробовать снова»
    `},{id:"trainings-access",title:"Доступ к контенту",icon:ie,requiredPermission:"products.manage",content:`
**Принцип работы**
- Доступ привязан к продуктам и тарифам
- Если модуль доступен тарифу → все уроки внутри доступны

**Настройка доступа**
1. Откройте модуль на редактирование
2. В блоке «Доступ» выберите продукты
3. Отметьте нужные тарифы

**Публичный контент**
- Не выбирайте ни один тариф
- Контент будет виден всем авторизованным пользователям

**Для администраторов**
- Админы, суперадмины и владельцы видят ВСЁ
- Независимо от настроек доступа
- Это для удобства проверки и редактирования контента
    `},{id:"trainings-ai",title:"AI-генерация обложек",icon:re,requiredPermission:"products.manage",content:`
**Как использовать**
1. Введите название модуля/урока
2. Нажмите кнопку ✨ AI рядом с полем обложки
3. Подождите 10–15 секунд

**Что генерируется**
- Уникальное изображение на основе названия и описания
- Загружается автоматически в хранилище
- URL вставляется в поле обложки

**Альтернатива**
- Кнопка 📤 для загрузки своего файла
- Или вставка URL внешнего изображения
    `},{id:"trainings-modules",title:"Работа с модулями",icon:Ne,requiredPermission:"products.manage",content:`
**Создание модуля**
1. Откройте раздел «Тренинги»
2. Нажмите «+ Модуль» или используйте Мастер
3. Заполните название, описание, обложку
4. Настройте доступ по тарифам

**Типы модулей**
- **Обычный модуль** — видимая папка с уроками
- **Контейнер** — невидимая папка для standalone-уроков

**Настройки модуля**
- Название и описание
- Обложка (загрузка или AI-генерация)
- Градиент фона для карточки
- Порядок сортировки
- Статус публикации (опубликован/черновик)

**Удаление модуля**
- Нельзя удалить модуль с уроками
- Сначала удалите или перенесите уроки
    `}],N=[{question:"Как сменить e-mail аккаунта?",answer:"Напишите в поддержку с текущего и нового e-mail. После проверки мы изменим адрес."},{question:"Подписка не активировалась после оплаты",answer:"Обычно активация занимает до 5 минут. Если подписка не появилась — проверьте статус заказа в истории или напишите в поддержку."},{question:"Как отвязать Telegram?",answer:"Напишите в поддержку. Самостоятельно отвязать нельзя из соображений безопасности."},{question:"Можно ли вернуть деньги?",answer:"Возврат возможен в течение 14 дней, если услуга не была использована. Напишите в поддержку."},{question:"Забыл пароль, что делать?",answer:"Нажмите «Восстановить пароль» на странице входа. Ссылка придёт на ваш e-mail."},{question:"Как связаться с поддержкой?",answer:"Напишите на support@example.com или через форму обратной связи на странице контактов."},{question:"Как получить закрывающие документы?",answer:"Заполните реквизиты в Настройках → Реквизиты для документов. После этого при каждой оплате счёт-акт автоматически отправляется на ваш e-mail и доступен в разделе «Мои покупки»."},{question:"Какие реквизиты нужно заполнить?",answer:"Для физлиц — паспортные данные и банковские реквизиты. Для ИП — название, УНП, адрес. Для юрлиц — полное название, УНП, данные руководителя."}];function Se(){const q=Y(),C=X(),{user:O}=Z(),{hasAdminAccess:m,hasPermission:P,isSuperAdmin:k,loading:ve}=_(),[r,L]=n.useState("");n.useEffect(()=>{const s=C.hash;s&&setTimeout(()=>{const t=document.getElementById(s.slice(1));t&&t.scrollIntoView({behavior:"smooth",block:"start"})},100)},[C.hash]);const u=n.useMemo(()=>m()?k()?H:H.filter(s=>s.requiredPermission===null?!0:P(s.requiredPermission)):[],[m,k,P]),V=n.useMemo(()=>{const s=[{icon:G,title:"Регистрация и вход",description:"Создайте аккаунт и войдите в систему",anchor:"#auth"},{icon:w,title:"Оплата и подписка",description:"Оплатите доступ к платным функциям",anchor:"#payments"},{icon:E,title:"Личный кабинет",description:"Ваш профиль и настройки",anchor:"#dashboard"},{icon:y,title:"Документы",description:"Работа с документами и генераторами",anchor:"#documents"}];return m()&&s.push({icon:D,title:"Тренинги",description:"Управление модулями и уроками",anchor:"#trainings"},{icon:p,title:"Интеграции",description:"Подключение внешних сервисов",anchor:"#integrations"},{icon:b,title:"Админ-панель",description:"Управление системой",anchor:"#admin"}),s},[m]),A=n.useMemo(()=>[...B.map(s=>({...s,category:"user"})),...u.map(s=>({...s,category:"admin"}))],[u]),a=n.useMemo(()=>{if(!r.trim())return null;const s=r.toLowerCase();return A.filter(t=>t.title.toLowerCase().includes(s)||t.content.toLowerCase().includes(s))},[r,A]),h=n.useMemo(()=>{if(!r.trim())return N;const s=r.toLowerCase();return N.filter(t=>t.question.toLowerCase().includes(s)||t.answer.toLowerCase().includes(s))},[r]),g=()=>L(""),T=r.trim().length>0,K=()=>{q(O?"/dashboard":"/")};return e.jsxs("div",{className:"min-h-screen bg-background",children:[e.jsx(ne,{}),e.jsxs("div",{className:"pt-20",children:[e.jsx("div",{className:"border-b bg-muted/30",children:e.jsxs("div",{className:"container py-12 md:py-16",children:[e.jsxs("nav",{className:"flex items-center gap-2 text-sm text-muted-foreground mb-6",children:[e.jsxs(x,{variant:"ghost",size:"sm",onClick:K,className:"gap-1 -ml-2 h-auto py-1 px-2",children:[e.jsx(oe,{className:"h-4 w-4"}),"Назад"]}),e.jsx("span",{className:"text-muted-foreground/50",children:"|"}),e.jsxs(M,{to:"/",className:"hover:text-foreground transition-colors flex items-center gap-1",children:[e.jsx(le,{className:"h-3.5 w-3.5"}),"Главная"]}),e.jsx(ce,{className:"h-3.5 w-3.5 text-muted-foreground/50"}),e.jsx("span",{className:"text-foreground",children:"Помощь"})]}),e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"p-2 rounded-lg bg-primary/10",children:e.jsx(de,{className:"h-6 w-6 text-primary"})}),e.jsx("h1",{className:"text-3xl md:text-4xl font-bold",children:"Как пользоваться платформой"})]}),e.jsx("p",{className:"text-muted-foreground text-lg max-w-2xl mb-6",children:"Руководство по всем функциям системы. Выберите раздел или найдите ответ в FAQ."}),e.jsxs("div",{className:"relative max-w-md",children:[e.jsx(me,{className:"absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"}),e.jsx(ue,{placeholder:"Поиск по разделам и FAQ...",value:r,onChange:s=>L(s.target.value),className:"pl-9 pr-9 bg-background"}),T&&e.jsx(x,{variant:"ghost",size:"icon",className:"absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7",onClick:g,children:e.jsx(he,{className:"h-4 w-4"})})]})]})}),e.jsx("div",{className:"container py-8 md:py-12",children:T?e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs(j,{variant:"secondary",children:["Найдено разделов: ",(a==null?void 0:a.length)||0]}),e.jsxs(j,{variant:"secondary",children:["Найдено FAQ: ",h.length]}),e.jsx(x,{variant:"ghost",size:"sm",onClick:g,children:"Сбросить поиск"})]}),a&&a.length>0&&e.jsxs("section",{children:[e.jsx("h2",{className:"text-xl font-semibold mb-4",children:"Разделы"}),e.jsx("div",{className:"space-y-4",children:a.map(s=>e.jsxs(o,{id:s.id,className:"scroll-mt-20",children:[e.jsx(c,{className:"pb-2",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 rounded-lg bg-muted",children:e.jsx(s.icon,{className:"h-5 w-5 text-muted-foreground"})}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(d,{className:"text-lg",children:s.title}),e.jsx(j,{variant:"outline",className:"text-xs",children:s.category==="admin"?"Админ":"Пользователь"})]})]})}),e.jsx(l,{children:e.jsx("div",{className:"prose prose-sm dark:prose-invert max-w-none",children:s.content.split(`
`).slice(0,8).map((t,i)=>t.startsWith("**")&&t.endsWith("**")?e.jsx("h4",{className:"font-semibold mt-4 mb-2 first:mt-0",children:t.replace(/\*\*/g,"")},i):t.startsWith("- ")?e.jsx("li",{className:"text-muted-foreground ml-4",children:t.slice(2)},i):t.trim()?e.jsx("p",{className:"text-muted-foreground",children:t},i):null)})})]},s.id))})]}),h.length>0&&e.jsxs("section",{children:[e.jsx("h2",{className:"text-xl font-semibold mb-4",children:"Частые вопросы"}),e.jsx(o,{children:e.jsx(l,{className:"pt-6",children:e.jsx(W,{type:"single",collapsible:!0,className:"w-full",children:h.map((s,t)=>e.jsxs(I,{value:`faq-search-${t}`,children:[e.jsx(R,{className:"text-left",children:s.question}),e.jsx(F,{className:"text-muted-foreground",children:s.answer})]},t))})})})]}),(!a||a.length===0)&&h.length===0&&e.jsxs("div",{className:"text-center py-12",children:[e.jsxs("p",{className:"text-muted-foreground",children:["Ничего не найдено по запросу «",r,"»"]}),e.jsx(x,{variant:"link",onClick:g,children:"Сбросить поиск"})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"mb-12",children:[e.jsx("h2",{className:"text-xl font-semibold mb-6",children:"Быстрый старт"}),e.jsx("div",{className:"grid gap-4 md:grid-cols-2 lg:grid-cols-3",children:V.map(s=>e.jsx("a",{href:s.anchor,children:e.jsxs(o,{className:"h-full hover:bg-muted/50 transition-colors cursor-pointer group",children:[e.jsx(c,{className:"pb-2",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors",children:e.jsx(s.icon,{className:"h-5 w-5 text-primary"})}),e.jsx(d,{className:"text-base",children:s.title})]})}),e.jsx(l,{children:e.jsx(U,{children:s.description})})]})},s.anchor))})]}),e.jsx(f,{className:"my-8"}),e.jsxs("section",{className:"mb-12",children:[e.jsx("h2",{className:"text-xl font-semibold mb-6",children:"Для пользователей"}),e.jsx("div",{className:"space-y-4",children:B.map(s=>e.jsxs(o,{id:s.id,className:"scroll-mt-20",children:[e.jsx(c,{className:"pb-2",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 rounded-lg bg-muted",children:e.jsx(s.icon,{className:"h-5 w-5 text-muted-foreground"})}),e.jsx(d,{className:"text-lg",children:s.title})]})}),e.jsx(l,{children:e.jsx("div",{className:"prose prose-sm dark:prose-invert max-w-none",children:s.content.split(`
`).map((t,i)=>t.startsWith("**")&&t.endsWith("**")?e.jsx("h4",{className:"font-semibold mt-4 mb-2 first:mt-0",children:t.replace(/\*\*/g,"")},i):t.startsWith("- ")?e.jsx("li",{className:"text-muted-foreground ml-4",children:t.slice(2)},i):t.match(/^\d+\./)?e.jsx("li",{className:"text-muted-foreground ml-4 list-decimal",children:t.slice(3)},i):t.trim()?e.jsx("p",{className:"text-muted-foreground",children:t},i):null)})})]},s.id))})]}),u.length>0&&e.jsxs(e.Fragment,{children:[e.jsx(f,{className:"my-8"}),e.jsxs("section",{className:"mb-12",children:[e.jsx("h2",{className:"text-xl font-semibold mb-6",children:"Для администраторов"}),e.jsx("div",{className:"space-y-4",children:u.map(s=>e.jsxs(o,{id:s.id,className:"scroll-mt-20",children:[e.jsx(c,{className:"pb-2",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 rounded-lg bg-muted",children:e.jsx(s.icon,{className:"h-5 w-5 text-muted-foreground"})}),e.jsx(d,{className:"text-lg",children:s.title})]})}),e.jsx(l,{children:e.jsx("div",{className:"prose prose-sm dark:prose-invert max-w-none",children:s.content.split(`
`).map((t,i)=>t.startsWith("**")&&t.endsWith("**")?e.jsx("h4",{className:"font-semibold mt-4 mb-2 first:mt-0",children:t.replace(/\*\*/g,"")},i):t.startsWith("- ")?e.jsx("li",{className:"text-muted-foreground ml-4",children:t.slice(2)},i):t.match(/^\d+\./)?e.jsx("li",{className:"text-muted-foreground ml-4 list-decimal",children:t.slice(3)},i):t.trim()?e.jsx("p",{className:"text-muted-foreground",children:t},i):null)})})]},s.id))})]})]}),e.jsx(f,{className:"my-8"}),e.jsxs("section",{className:"mb-12",id:"faq",children:[e.jsxs("h2",{className:"text-xl font-semibold mb-6 flex items-center gap-2",children:[e.jsx(xe,{className:"h-5 w-5"}),"Частые вопросы"]}),e.jsx(o,{children:e.jsx(l,{className:"pt-6",children:e.jsx(W,{type:"single",collapsible:!0,className:"w-full",children:N.map((s,t)=>e.jsxs(I,{value:`faq-${t}`,children:[e.jsx(R,{className:"text-left",children:s.question}),e.jsx(F,{className:"text-muted-foreground",children:s.answer})]},t))})})})]}),e.jsx("section",{id:"contacts",children:e.jsxs(o,{className:"bg-muted/30",children:[e.jsxs(c,{children:[e.jsx(d,{children:"Нужна помощь?"}),e.jsx(U,{children:"Если не нашли ответ на свой вопрос — свяжитесь с поддержкой"})]}),e.jsx(l,{className:"flex flex-wrap gap-4",children:e.jsxs(M,{to:"/contacts",className:"inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors",children:[e.jsx(v,{className:"h-4 w-4"}),"Написать в поддержку"]})})]})})]})})]})]})}export{Se as default};
