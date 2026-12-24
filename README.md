# Практическая работа 4.2. PWA и WebAssembly
Кросс-платформенная разработка  
Лихачева Анна Анатольевна, ТРПО23-2  
Вариант 5. Быстрое обновление Service Worker.

Из каталога проекта запустите python3 -m http.server 3001 --bind 127.0.0.1 и откройте http://localhost:3001/ в Chrome. Для проверки обновления замените v2 на v3 в service-worker.js и нажмите «Проверить обновления». Для проверки без сети выберите Offline в DevTools и перезагрузите страницу. При изменении function.wat пересоберите модуль командой npx -p wabt wat2wasm function.wat -o function.wasm.
