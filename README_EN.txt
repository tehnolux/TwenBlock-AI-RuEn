For board training and Russian audio replies, see Speech/README_EN.txt.

TwenBlock AI 0.2.12 • RU/EN 4.6
Расширения → Создать с ИИ. Переведены выбор ядра МК, пустая панель блоков, роли файлов, сообщения чата, проверки формы и сообщения об ошибках. Исправлено отображение Tianwen Vision. Язык ответов ИИ и данные пользователя не меняются. В заголовке программы остаётся RU/EN 4.0.
Проверено в Chromium с имитацией связи с приложением. Работа с сервером ИИ и запуск в Windows не проверялись.
Extensions → Create with AI. Updated the MCU selector, empty toolbox, file roles, chat labels, validation and error messages. Fixed the Tianwen Vision label. AI replies and user data remain unchanged. The title still shows RU/EN 4.0. Tested in Chromium with a simulated application bridge. Windows and live AI service operation remain untested.

TwenBlock AI 0.2.12 • RU/EN 4.5
Removed the exposed Google key, the obsolete link shortening request and its response handler. Direct links are still built locally. The fix covers 34 RU_EN scripts and 17 ORIGINAL copies. ORIGINAL restores the original interface with this fix. The EXE title remains RU/EN 4.0.

Upgrading from 4.4. Save your project and close TwenBlock. Extract to a new folder. Merge RU_EN/app into the installed app directory next to twenblock_RU_EN.exe and replace matching files. Keep ORIGINAL separate from the localized installation. For a distribution tree, update both corresponding folders. Prefer the full 4.5 package for publication.

Older archives and commits may still contain the key. This update does not revoke the key or rewrite Git history. Keep older backups out of new releases.

TwenBlock AI 0.2.12 • RU/EN 4.4
При выходе в обоих языковых режимах отображается «Завершение работы… / Closing…». Заголовок главного окна остаётся RU/EN 4.0. Изменена только одна строка в twenblock_RU_EN.exe. Проверены структура файла и неизменность байткода. Запуск приложения в Windows не проверялся.
The closing screen shows “Завершение работы… / Closing…” in both modes. The main window title remains RU/EN 4.0. Only one text string in twenblock_RU_EN.exe changed. The archive structure and unchanged bytecode were verified. Windows operation remains untested.

TwenBlock AI 0.2.12 • RU/EN 4.3 • ST7789
Переведены блоки, списки и подсказки для 11 вариантов ST7789, включая ASRPRO и сенсорные панели. Уточнены описания в каталоге. В заголовке программы остаётся RU/EN 4.0.
Проверка в Chromium с Blockly охватила 203 блока с учётом повторяющихся вариантов (109 уникальных типов). Запуск в Windows и на оборудовании не проверен.
ST7789 blocks, dropdowns, tooltips and catalog descriptions for 11 variants. The window title still shows RU/EN 4.0. Tested in Chromium with Blockly across 203 blocks (109 distinct types). Windows and hardware operation remain untested.

TwenBlock AI 0.2.12 • RU/EN 4.2
Меню «Проект» показывает «Сохранить (блоки)» или «Сохранить (код)» в зависимости от режима. Изменены только подписи команды. В заголовке программы по-прежнему указано RU/EN 4.0.
The Project menu now shows Save (blocks) or Save (code) depending on the active editor. Only the labels changed. The title still shows RU/EN 4.0.

TwenBlock AI 0.2.12 • RU/EN 4.2
Исправлены надписи внутри блоков 12 расширений ASRPRO. Проверены 141 тип блоков, подписи и значения в тестовой среде Chromium с Blockly. Работа приложения в Windows и на плате не проверена.
WS2812, WS2812__A, DHTxx, радиоуправление Dooya/1527/2262, ST7735, TM1650, TM1637, ModbusMaster, ESP-WIFI, cJSON, MiBox, воспроизведение по ID.
Заголовок остаётся RU/EN 4.0. Для проверки откройте «Расширения» → WS2812. Первый блок должен начинаться со слов «Настроить RGB». Сторонние и изменённые библиотеки могут содержать другие подписи.

This update translates block labels for the 12 ASRPRO extensions listed above. The window title still shows RU/EN 4.0. Check Extensions → WS2812 for “Initialize RGB”. Tested with 141 block types in Chromium with Blockly. Windows and hardware operation remain unverified.

TwenBlock AI 2026 · RU/EN 4.2
Unofficial language update for TwenBlock AI 0.2.12 for Windows, December 7, 2026. Requires the installed application.

Save your project and close TwenBlock. Back up the application folder, projects, models and phrases. Extract the archive separately. Copy the app folder and twenblock_RU_EN.exe from RU_EN into the directory containing twenblock.exe. Merge folders and replace matching files. Keep _internal and all other application files. Start twenblock_RU_EN.exe.

The default language is Russian. Choose Ещё → Язык / EN → English. Save your project, close TwenBlock and restart twenblock_RU_EN.exe. To switch back, choose More → Settings → Interface language → Русский and restart. The embedded browser saves your preference locally. Clearing its profile may reset the selection.

The language setting affects the interface. It leaves project data, firmware and speech recognition unchanged. The Russian speech helper retains Russian sample phrases. Choose Keep current files when opening an ASRPRO example to preserve existing model files.

Some English text is machine translated. Native dialogs, external services and custom extensions may use other languages. Selected interface components were tested in Chromium. Windows and device operation have not been verified. To roll back, close the application and restore your backup.
