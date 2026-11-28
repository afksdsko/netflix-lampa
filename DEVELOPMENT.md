# DEVELOPMENT.md — Архитектура и журнал разработки

## 1. Подтверждённые факты о Lampa (этап исследования)

- Исходный код клиента: [yumata/lampa-source](https://github.com/yumata/lampa-source) (SPA на JavaScript + jQuery, без React/Angular).
- Среды выполнения: Android System WebView (Android 4.1+), LG webOS (Chromium 38–132), Samsung Tizen (WebKit/Chromium), десктопные браузеры ([lampa.help — Архитектура Lampa TV](https://lampa.help/posts/lampa-architecture-guide/)).
- Механизм загрузки расширений: одиночный JS-файл через `<script>`, доступ к глобальным `window.Lampa` и `window.$` ([lampa.help — Каталог плагинов](https://lampa.help/posts/lampa-plugins-catalog/)).

## 2. Ключевые архитектурные решения

1. **Неразрушающее расширение вместо форка ядра**:
   - Все стили изолированы под селектором `body.nf-enabled`. Отключение тумблера в «Настройки → Netflix UI» мгновенно возвращает стандартный интерфейс Lampa.
   - Ни один внутренний метод `Lampa.Player`, `Lampa.Activity` или сетевых источников не переопределяется.
2. **Строгая ES5-совместимость**:
   - В `build.js` встроен статический валидатор, запрещающий `=>`, `let`, `const`, `class`, template literals, `?.`, `??`. Это гарантирует запуск без `SyntaxError` на старых ТВ-приставках и телевизорах 2016–2019 гг.
3. **Навигация Android TV (D-Pad)**:
   - Все интерактивные элементы (пункты верхней панели, кнопки Hero-баннера) используют стандартный класс `.selector` и события `hover:enter` / `hover:focus` системы навигации Lampa.
   - Состояние бокового меню синхронизируется через `Lampa.Controller.listener.follow('toggle', ...)`, поэтому кнопка `BACK` и переход влево/вправо работают предсказуемо.
4. **Производительность и память**:
   - Анимации используют только `transform` и `opacity` (без `backdrop-filter: blur()`).
   - `MutationObserver` ограничен контейнером `.wrap__content`, дебаунсится (180 мс) и обрабатывает не более 40 новых карточек за цикл.
   - Предзагрузка фонов Hero-баннера использует ограниченный LRU-кэш (`max = 120` URL).
   - Все глобальные слушатели (`keydown`, `wheel`, `MutationObserver`, `heroTimer`) регистрируются через `NF.registerCleanup()` для чистой выгрузки.

## 3. Проверенные тесты

Запуск `npm test` (`node build.js && node tests/run-tests.js`) проверяет:
- сборку `plugin.js` и отсутствие ES6+ синтаксиса;
- защиту от повторной инициализации (`window.plugin_netflix_experience_ready`);
- регистрацию `Lampa.Manifest`, 8 параметров в `Lampa.SettingsApi` и локализации RU/UK/EN;
- регистрацию ряда «Продолжить просмотр» через `Lampa.ContentRows` с реальными данными `Lampa.Favorite`;
- работу 6 маршрутов верхней навигации и переключение `Lampa.Controller`;
- улучшение карточек (`loading="lazy"`, красную полосу прогресса из `Lampa.Timeline`, метаданные);
- монтирование Hero-баннера, переключение слайдов и открытие карточки через `Lampa.Activity.push`;
- обработку события `full` (`complite`), улучшение поиска и мгновенное переключение Lite Mode / отключение плагина.
