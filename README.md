# TwenBlock AI 2026 · RU/EN 4.4

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

<a id="ru"></a>

## Русский

**Tianwen Block AI 2026 (TwenBlock AI)** — среда разработки для программирования микроконтроллеров и плат. В ней можно собрать программу из визуальных блоков, просмотреть код, подключить расширения для датчиков и дисплеев, собрать проект и загрузить его на плату.

Программа поддерживает ASRPRO, APM32F103, TW32F003, ESP32C3, C51, STC12, STC15, STC8, STC32G12K, STC32G144K, CH32V003, CH32V103, Tianwen Vision и другие аппаратные платформы. В планах развития — поддержка дополнительных типов микросхем, автономное программирование и инструменты на основе искусственного интеллекта для ускорения разработки проектов.

**Системные требования программы** — Windows 7 и новее, 32- или 64-разрядная система. Совместимость пакета перевода со всеми этими конфигурациями отдельно не проверялась.

### Скачать программу

- [Скачать Tianwen Block AI 2026 с Google Диска](https://drive.google.com/file/d/1j9sc1b6IW1iR2B7MuSE9mij4BpVSJQJD/view?usp=sharing)
- [Скачать ZIP с сайта twen51.com](http://twen51.com/video/new/zipfiles/aisoftware_download/twenBlock_AI_2026_1207.zip)

### Двуязычный интерфейс RU/EN

**RU/EN 4.4** — неофициальное обновление интерфейса для установленной программы. Если вы устанавливаете TwenBlock впервые, сначала скачайте программу по одной из ссылок выше. Для перевода используйте отдельный архив из таблицы.

| Параметр | Значение |
| --- | --- |
| Требуемая версия TwenBlock AI | 0.2.12 от 7 декабря 2026 года |
| Полный пакет перевода | `TwenBlock_AI_0.2.12_RU_EN_4.4_FULL.zip` |
| Файл запуска | `twenblock_RU_EN.exe` |
| Язык при первом запуске | Русский |

### История изменений

| Версия | Изменения |
| --- | --- |
| **4.4** | При закрытии в обоих языковых режимах отображается «Завершение работы… / Closing…». |
| **4.3** | Переведены блоки, списки и подсказки 11 вариантов ST7789, включая ASRPRO и сенсорные экраны. Уточнены описания драйверов. |
| **4.2** | В меню «Проект» команда сохранения меняется в зависимости от режима редактора. Теперь отображается «Сохранить (блоки)» или «Сохранить (код)». |
| **4.1** | Переведён 141 тип блоков в 12 расширениях ASRPRO, включая WS2812, DHTxx, ST7735, TM1650, TM1637, ModbusMaster, ESP-WIFI, cJSON и MiBox. |
| **4.0** | Добавлены английский интерфейс, переключатель языка и сохранение выбора. Включены исправления русификации 3.2. |

### Что переведено

- **Интерфейс.** Переведены верхнее и боковое меню, настройки, подсказки, сочетания клавиш и контекстные меню. Выбранный язык сохраняется в локальном профиле.
- **Редактор.** Переведены категории и подписи блоков, а также комментарии в окне кода. Команда «Показать оригинал» позволяет свериться с исходным текстом.
- **Диалоги.** Уточнены предупреждения при смене режима, сохранении файла, удалении фона и импорте модели из примера.
- **Примеры.** Переведены названия штатных проектов и реплики в примере «Голосовой диалог». Имена файлов на диске и исходные значения речевых команд сохранены.
- **Расширения.** Переведены фильтры, кнопки, названия и описания библиотек. Добавлен поиск по переведённым названиям. Проверено отображение 549 карточек каталога.
- **ASRPRO.** В комплект включены редактор русских фраз, пример списка команд и инструменты Windows для подготовки голосовых ответов.

### Установка

**Полная установка.** Полный пакет 4.4 включает все предыдущие исправления. Его можно установить поверх оригинальной версии 0.2.12 или предыдущего перевода.

1. Сохраните проект и закройте TwenBlock. В файле `version.json` рядом с `twenblock.exe` проверьте версию программы. Совместимость с другими версиями не проверялась.
2. Создайте резервную копию папки программы, проектов, моделей и списков фраз. Все варианты запуска используют общую папку `app`.
3. Распакуйте полный пакет перевода в отдельную папку. Откройте в ней **`RU_EN`**.
4. Скопируйте **`app`** и **`twenblock_RU_EN.exe`** в каталог с исходным `twenblock.exe`, например `C:\twenblock\`. Объедините папки и подтвердите замену совпадающих файлов. Сохраните папку `_internal` и остальные файлы установленной программы.
5. Запустите **`twenblock_RU_EN.exe`**. В заголовке окна по-прежнему указано **RU/EN 4.0**. Для проверки версии 4.4 закройте программу и убедитесь, что появилось сообщение «Завершение работы… / Closing…».

**Обновление с 4.3 до 4.4.** Если версия 4.3 уже установлена, достаточно архива `TwenBlock_RU_EN_4.4_Exit.zip`. Сохраните проект, закройте программу и дождитесь исчезновения окна завершения. Сделайте копию `twenblock_RU_EN.exe` и замените только этот файл его новой версией из папки `RU_EN`. Оригинальный `twenblock.exe` оставьте без изменений.

### Как сменить язык

| Куда переключиться | Путь в текущем интерфейсе | Быстрый доступ |
| --- | --- | --- |
| На английский | Ещё → Настройки → Язык интерфейса → English | Ещё → Язык / EN |
| На русский | More → Settings → Interface language → Русский | More → Language / RU |

Дождитесь сообщения о сохранении выбора, сохраните проект и **перезапустите программу** через `twenblock_RU_EN.exe`. Смена языка сохраняет содержимое проекта и введённые фразы. Очистка данных встроенного браузера может сбросить настройку.

### Работа с примерами и речью ASRPRO

> **Важно.** При открытии примера выберите **«Оставить текущие»**, чтобы сохранить файлы своей модели. Кнопка **«Заменить файлы»** перезапишет их файлами примера. Пример откроется в обоих случаях.

1. В стандартном режиме ASRPRO откройте копию проекта. Добавьте блок **Распознавание речи → Самообучение речи**.
2. Щёлкните блок правой кнопкой мыши и выберите **«Русская речь…»** или нажмите **Ctrl+Alt+R**. Если редактор не открылся, откройте `app/dist/asrpro/speech-ru.html` из папки установленной программы в Microsoft Edge.
3. Введите фразу активации, команды и ответы. Сохраните отдельный файл `phrases.json` для каждого проекта. Локальный черновик может быть общим для нескольких проектов.
4. Назначьте действия соответствующим ID в TwenBlock. Для обучения платы и подготовки звуковых файлов используйте инструкцию `Speech/README_RU.txt` из архива. Для генерации WAV через `MakeVoice.cmd` нужен русский голос Windows, доступный через `System.Speech`.

Язык интерфейса не меняет прошивку или язык речевой модели. Редактор помогает подготовить отдельные фразы. Для их распознавания требуется голосовое обучение на совместимой плате. Русские образцы остаются на русском и в английском интерфейсе.

### Если что-то пошло не так

| Проблема | Что проверить |
| --- | --- |
| Нет переключателя языка | Проверьте заголовок окна и путь запуска. Файл `twenblock_RU_EN.exe` должен находиться рядом с исходным `twenblock.exe`, а обновлённые файлы — в `app`, без вложенной папки `app/app`. |
| Язык не сохранился | Полностью закройте программу и запустите её снова. Если появилось сообщение об ошибке сохранения, проверьте доступность локального хранилища встроенного браузера. |
| Остались китайские или русские надписи | Системные диалоги, отдельные окна EXE, внешние сервисы, новые расширения и пользовательские проекты могут сохранять исходный язык. Часть английского перевода выполнена автоматически. |

### Восстановление

Закройте TwenBlock. Для точного возврата к прежнему состоянию восстановите резервную копию папки программы. Для возврата к заводскому интерфейсу 0.2.12 скопируйте папку `app` из `ORIGINAL` поверх установленной `app` с заменой файлов и запустите `twenblock.exe`. Дополнительные файлы обновления останутся на диске.

**Восстановление интерфейса не возвращает перезаписанные модели.** Для них используйте отдельную резервную копию.

### Статус проверки

В Chromium проверены переключение и сохранение языка, два примера Blockly и карточки расширений. Проверены синтаксис английских файлов JavaScript и структура изменённого EXE. Полный запуск в Windows, сборка проектов, синтез речи и работа с физической платой не проверялись. Для ST7789 проверены 203 блока в 11 вариантах библиотеки, включая 109 уникальных типов. Для версии 4.4 проверена неизменность байткода модуля завершения работы.

[К началу](#ru) · [English](#en) · [Контрольная сумма](#sha-256)

---

<a id="en"></a>

## English

**Tianwen Block AI 2026 (TwenBlock AI)** is a development environment for microcontrollers and boards. You can build programs with visual blocks, inspect the generated code, add sensor and display extensions, compile projects and upload them to a board.

Supported platforms include ASRPRO, APM32F103, TW32F003, ESP32C3, C51, STC12, STC15, STC8, STC32G12K, STC32G144K, CH32V003, CH32V103, Tianwen Vision and others. Planned improvements include support for more chip families, offline programming and AI-assisted tools to speed up project development.

**Application requirements** — Windows 7 or later, 32-bit or 64-bit. The language pack has not been tested on every supported Windows configuration.

### Download the application

- [Download Tianwen Block AI 2026 from Google Drive](https://drive.google.com/file/d/1j9sc1b6IW1iR2B7MuSE9mij4BpVSJQJD/view?usp=sharing)
- [Download the ZIP from twen51.com](http://twen51.com/video/new/zipfiles/aisoftware_download/twenBlock_AI_2026_1207.zip)

### Bilingual RU/EN interface

**RU/EN 4.4** is an unofficial interface update for an existing installation. If you are new to TwenBlock, first install the application from either link above. Then use the separate language pack listed below.

| Item | Value |
| --- | --- |
| Required TwenBlock AI version | 0.2.12, December 7, 2026 |
| Full language pack | `TwenBlock_AI_0.2.12_RU_EN_4.4_FULL.zip` |
| Launcher | `twenblock_RU_EN.exe` |
| First launch | Russian |

### Release history

| Version | Changes |
| --- | --- |
| **4.4** | The closing screen displays “Завершение работы… / Closing…” in both language modes. |
| **4.3** | Translated blocks, dropdowns and tooltips for 11 ST7789 variants, including ASRPRO and touch panels. Updated driver descriptions. |
| **4.2** | The Project menu now shows “Save (blocks)” or “Save (code)” depending on the active editor. |
| **4.1** | Translated 141 block types across 12 ASRPRO extensions, including WS2812, DHTxx, ST7735, TM1650, TM1637, ModbusMaster, ESP-WIFI, cJSON and MiBox. |
| **4.0** | Added English, a language selector and a saved language preference. Included fixes from the Russian 3.2 release. |

### Translation coverage

- **Interface.** The top and side menus, settings, tooltips, keyboard shortcuts and context menus have been translated. The local profile stores your language preference.
- **Editor.** Translations cover block categories, labels and comments in the code view. Choose **Show original** to compare the displayed text with the source.
- **Dialogs.** Updated prompts explain what happens when you switch modes, save a file, remove the background or import an example model.
- **Examples.** Built-in project titles and the **Voice dialogue** phrases have translated display labels. File names and original voice command values stay intact.
- **Extensions.** Filters, buttons, library names and descriptions have been translated. You can search by translated name. Display checks covered 549 catalog entries.
- **ASRPRO.** The package includes a Russian phrase editor, a sample command list and Windows tools for preparing spoken replies.

### Installation

**Full installation.** The full 4.4 package includes all earlier fixes. Install it over the original 0.2.12 application or an earlier translation.

1. Save your project and close TwenBlock. Check `version.json` next to `twenblock.exe` for the installed version. Compatibility with other versions has not been tested.
2. Back up the application folder, projects, models and phrase lists. All launchers share the same `app` folder.
3. Extract the full language pack to a separate directory and open **`RU_EN`**.
4. Copy **`app`** and **`twenblock_RU_EN.exe`** into the directory containing the original `twenblock.exe`, such as `C:\twenblock\`. Merge the folders and replace matching files. Keep `_internal` and all other installed files.
5. Start **`twenblock_RU_EN.exe`**. The title still shows **RU/EN 4.0**. To verify the 4.4 update, close the application and look for “Завершение работы… / Closing…”.

**Updating from 4.3 to 4.4.** If you already have 4.3, use `TwenBlock_RU_EN_4.4_Exit.zip`. Save your project, close TwenBlock and wait for the closing window to disappear. Back up `twenblock_RU_EN.exe` and replace only that file with the copy from `RU_EN`. Keep the original `twenblock.exe` unchanged.

### Switching languages

| Target language | Menu path in the current interface | Shortcut |
| --- | --- | --- |
| English | Ещё → Настройки → Язык интерфейса → English | Ещё → Язык / EN |
| Russian | More → Settings → Interface language → Русский | More → Language / RU |

Wait for the confirmation, save your project and **restart the application** using `twenblock_RU_EN.exe`. Switching languages leaves project content and user-entered phrases intact. Clearing the embedded browser’s profile data may reset your preference.

### ASRPRO examples and Russian speech

> **Important.** Choose **Keep current files** to preserve your model files. **Replace files** overwrites them with the example’s files. The example opens either way.

1. Open a copy of your project in standard ASRPRO mode. Find the speech self-learning block under **Speech recognition**.
2. Right-click the block and select **Russian speech…** or press **Ctrl+Alt+R**. If the editor does not open, open `app/dist/asrpro/speech-ru.html` from the installation directory in Microsoft Edge.
3. Enter the wake phrase, commands and replies. Save a separate `phrases.json` for each project. Several projects may share the same local draft.
4. Assign actions to the corresponding IDs in TwenBlock. The archive includes a Russian guide to board training and audio preparation in `Speech/README_RU.txt`. Generating WAV files with `MakeVoice.cmd` requires a Russian Windows voice available through `System.Speech`.

The interface language does not change the firmware or speech model. The editor helps you prepare individual phrases. Recognition requires voice training on a compatible board. Russian sample phrases remain in Russian when you use the English interface.

### Troubleshooting

| Problem | What to check |
| --- | --- |
| The language selector is missing | Check the window title and launcher path. Place `twenblock_RU_EN.exe` next to the original `twenblock.exe`. Updated files belong in `app`. Check for an accidental `app/app` directory. |
| The language did not change | Close the application completely and reopen it. If you saw a save error, check whether the embedded browser can use local storage. |
| Some labels are still in Chinese or Russian | System dialogs, some native windows, external services, new extensions and user projects may retain their original language. Some English text was machine translated. |

### Restoring a previous installation

Close TwenBlock. Restore the application folder from your backup to recover the exact previous installation. To restore the original 0.2.12 interface, merge `ORIGINAL/app` into the installed `app` folder, replace matching files and launch `twenblock.exe`. Additional update files will remain on disk.

**Restoring the interface does not recover overwritten models.** Restore those from a separate backup.

### Test coverage

Chromium checks covered language switching and persistence, two Blockly examples and the extension catalog. The English JavaScript files passed syntax checks, and the modified EXE structure was verified. Full Windows operation, project builds, speech synthesis and physical board operation remain untested. ST7789 checks covered 203 blocks across 11 variants, including 109 distinct block types. The shutdown module’s bytecode was verified to be unchanged in 4.4.

[Back to English](#en) · [Русский](#ru) · [Checksum](#sha-256)

---

## SHA-256

Контрольные суммы относятся только к двум архивам перевода 4.4. Для проверки выполните в PowerShell команду для скачанного файла и сравните результат с таблицей.

These checksums apply only to the two 4.4 language pack archives. Run the command for your download in PowerShell and compare the result with the table.

```powershell
Get-FileHash -Algorithm SHA256 .\TwenBlock_AI_0.2.12_RU_EN_4.4_FULL.zip
Get-FileHash -Algorithm SHA256 .\TwenBlock_RU_EN_4.4_Exit.zip
```

| Архив / Archive | SHA-256 |
| --- | --- |
| `TwenBlock_AI_0.2.12_RU_EN_4.4_FULL.zip` | `d3d3f14da97a3a438191a9ae34b0306aac9784d66f0607adf380c48fc32d343a` |
| `TwenBlock_RU_EN_4.4_Exit.zip` | `f2cc54bec9c4fbdbd2bf39f075f007b021d5047de2dba05692eb67dbc237459d` |

Контрольные суммы отдельных файлов находятся в `SHA256SUMS.txt` внутри архива.

The archive includes per-file checksums in `SHA256SUMS.txt`.
