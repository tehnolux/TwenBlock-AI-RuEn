"use strict";

goog.provide("Blockly.Msg.zh.hans");
goog.require("Blockly.Msg");

// Blockly.Msg.类别名_块名_TOOLTIP
// Blockly.Msg.类别名_块名_HELPURL
// Blockly.Msg.__TOOLTIP="";
// Blockly.Msg.__HELPURL="";
// --------------------------------------------【开始】----------------------------------------------------------
// GPIO
// Blockly.Msg.GPIO__TOOLTIP="";
// Blockly.Msg.GPIO__HELPURL="";

Blockly.Msg.GPIO_Initialization_TOOLTIP = "Настройка вывод GPIO, режим, драйвер";
Blockly.Msg.GPIO_Initialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#FZJP8";

Blockly.Msg.GPIO_set_digital_MESSAGE0 = "Настроить вывод %2 Номерное значение %1";
Blockly.Msg.GPIO_set_digital_TOOLTIP = "задать уровень вывода";
Blockly.Msg.GPIO_set_digital_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#tIeMP";

Blockly.Msg.GPIO_read_digital_MESSAGE0 = "Прочитать вывод %1 Численные значения";
Blockly.Msg.GPIO_read_digital_TOOLTIP = "GPIO PIN логический уровень";
Blockly.Msg.GPIO_read_digital_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#OAe4P";

Blockly.Msg.GPIO_toggle_MESSAGE0 = "Настроить вывод %1 Инверсия уровня";
Blockly.Msg.GPIO_toggle_TOOLTIP = "Настройка вывод GPIO logic level flip";
Blockly.Msg.GPIO_toggle_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#Xo2ns";

Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_FALLING = "прерывание по спаду";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_RISING = "прерывание по фронту";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_ON_CHANGE = "Прерывание по обоим перепадам";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_LOW_LEVEL = "прерывание по низкому уровню";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_HIGH_LEVEL = "прерывание по высокому уровню";

Blockly.Msg.wulinkpython_Interrupt_pin_init_MESSAGE0 = "Инициировать вывод GPIO %1 %2";
Blockly.Msg.wulinkpython_Interrupt_pin_init_TOOLTIP =
    "Фронт — переход с низкого уровня на высокий.\nСпад — переход с высокого уровня на низкий.\nДвусторонний триггер: от высокого уровня журнала до низкого уровня журнала или низкого уровня до высокого уровня\nНизкий логический уровень триггера: GPS-пин-триг при низком уровне\nТриггер высокого уровня входа в систему: GPS-пин-триг при высоком логическом уровне\n";
Blockly.Msg.wulinkpython_Interrupt_pin_init_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#imSz9";

Blockly.Msg.wulinkpython_Interrupt_pin_MESSAGE0 = "Определение вывод GPIO %1 %2";
Blockly.Msg.wulinkpython_Interrupt_pin_TOOLTIP =
    "Фронт — переход с низкого уровня на высокий.\nСпад — переход с высокого уровня на низкий.\nДвусторонний триггер: от высокого уровня журнала до низкого уровня журнала или низкого уровня до высокого уровня\nНизкий логический уровень триггера: GPS-пин-триг при низком уровне\nТриггер высокого уровня входа в систему: GPS-пин-триг при высоком логическом уровне\n";
Blockly.Msg.wulinkpython_Interrupt_pin_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#xWsEw";

Blockly.Msg.time_pulse_us_MESSAGE0 = "Измерение вывод GPIO %1 Топ %2 Продолжительность пульса, Время ожидания истекло %3 мкс";
Blockly.Msg.time_pulse_us_TOOLTIP = "Измеряет длительность импульса (в микросекундах) на данном выводе GPIO.";
Blockly.Msg.time_pulse_us_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#iZJq3";

Blockly.Msg.GPIO_Setpinsinputmodeupanddownpull_TOOLTIP = "Настройка вывод GPIO, режим ввода, вытягивание"; // 弃用
Blockly.Msg.GPIO_Setpinsinputmodeupanddownpull_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#zCa7w"; // 弃用

// ADC
// Blockly.Msg.ADC__TOOLTIP="";
// Blockly.Msg.ADC__HELPURL="";

Blockly.Msg.ESP32_SETS_PIN_MODE_ADC_MESSAGE0 = "Настроить вывод %1 Функция ADC Режим";
Blockly.Msg.GPIO_Setpinsinputmodeadc_TOOLTIP = "Установите GPS-пин в режиме ADC";
Blockly.Msg.GPIO_Setpinsinputmodeadc_HELPURL = "https://www.yuque.com/twen51/esp32c3/rrmtipv9kt01wv1v#SI6PR";

Blockly.Msg.ADC_Readpinanalogvalues_TOOLTIP = "См. значения GPIO PIN-симуляции";
Blockly.Msg.ADC_Readpinanalogvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/rrmtipv9kt01wv1v#V9vGw";

Blockly.Msg.ADC_Readpinvoltagevalues_TOOLTIP = "Прочитайте напряжение GPS-пин (uV)";
Blockly.Msg.ADC_Readpinvoltagevalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/rrmtipv9kt01wv1v#GOOTO";

// 串口,Serialport
// Blockly.Msg.Serialport__TOOLTIP="";
// Blockly.Msg.Serialport__HELPURL="";

Blockly.Msg.Serialport_Printstring_TOOLTIP = "Печать струн (авто-броу)";
Blockly.Msg.Serialport_Printstring_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#a0D4O";

Blockly.Msg.Serialport_Printstring_INLINE_TOOLTIP = "Печать Строка";
Blockly.Msg.Serialport_Printstring_INLINE_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#R9zPS";

Blockly.Msg.Serialport_Serialportinitialization_TOOLTIP = "Инициализация UART";
Blockly.Msg.Serialport_Serialportinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#CqoHF";

Blockly.Msg.Serialport_uart_init_TOOLTIP = "Настраивает порт UART, биты данных, чётность и стоп-биты.";
Blockly.Msg.Serialport_uart_init_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#CqoHF";

Blockly.Msg.Serialport_Serialportwritingtext_TOOLTIP = "УСТРАНСТВО ПИСАНИЕ СМС";
Blockly.Msg.Serialport_Serialportwritingtext_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#I6AmA";

Blockly.Msg.Serialport_Serialportwritingtextwithreturnvalue_TOOLTIP = "UART Writing Text (возврат стоимости)";
Blockly.Msg.Serialport_Serialportwritingtextwithreturnvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#Iv48C";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.uart_init_MESSAGE0 = "Инициализация UART %1 Скорость, бод %2 Биты данных %3 бит чётности %4 Стоп-биты %5"; // 弃用
Blockly.Msg.uart_init_TOOLTIP = "Настраивает порт UART, биты данных, чётность и стоп-биты."; // 弃用
Blockly.Msg.uart_init_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#D2ITw"; // 弃用

Blockly.Msg.Serialport_Serialportwritingsinglebyte_TOOLTIP = "UART Write Bites (написать байты)";
Blockly.Msg.Serialport_Serialportwritingsinglebyte_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#hP2x4";

Blockly.Msg.Serialport_Serialportwritingsinglebytewithreturnvalue_TOOLTIP = "UART Write Bytes (возвращенное значение)";
Blockly.Msg.Serialport_Serialportwritingsinglebytewithreturnvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#woqmR";

Blockly.Msg.Serialport_Serialportwritingbytearray_TOOLTIP = "UART — передать массив байтов";
Blockly.Msg.Serialport_Serialportwritingbytearray_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#n27qK";

Blockly.Msg.Serialport_Serialportwritingbytearraywithreturnvalue_TOOLTIP = "UART Write Bytes (возвращенное значение)";
Blockly.Msg.Serialport_Serialportwritingbytearraywithreturnvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#GBNHo";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.ESP32_UART_WRITE_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#Pw56P";
Blockly.Msg.ESP32_UART_WRITE_MESSAGE0 = "UART %1 Записать %2";
Blockly.Msg.ESP32_UART_WRITE_TOOLTIP = "Записывает данные в автобус.\nВозвращает значение: байты, написанные или не тайм-аут.";

Blockly.Msg.Serialport_Determineifthereisreadabledataontheserialport_TOOLTIP = "Определяет, имеет ли UART доступную для чтения информацию";
Blockly.Msg.Serialport_Determineifthereisreadabledataontheserialport_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#VHmR0";

Blockly.Msg.Serialport_Serialportreadsonelineofdata_TOOLTIP = "UART читает данные строки";
Blockly.Msg.Serialport_Serialportreadsonelineofdata_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#K9lWl";

Blockly.Msg.Serialport_Serialportreadingdata_TOOLTIP = "ART Read Data (недоступная ссылка)";
Blockly.Msg.Serialport_Serialportreadingdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#aE1u4";

Blockly.Msg.Serialport_Serialportreadingdatalength_TOOLTIP = "UART — число прочитанных байтов";
Blockly.Msg.Serialport_Serialportreadingdatalength_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#aE1u4";

Blockly.Msg.Serialport_Closeport_TOOLTIP = "Закрыть порт";
Blockly.Msg.Serialport_Closeport_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#UDQJF";

// 定时器,Timer
// Blockly.Msg.Timer__TOOLTIP="";
// Blockly.Msg.Timer__HELPURL="";

// Blockly.Msg.wulinkpython_Timer_MESSAGE0 ='定时器 %1 周期 %2 毫秒 模式 %3 回调函数 %4';
Blockly.Msg.wulinkpython_Timer_MESSAGE0 = "Запустить таймер %1 %2 период %3 мс";
Blockly.Msg.wulinkpython_Timer_TOOLTIP =
    "Создайте таймер n, n=1-14.\nМакс, создай одновременно 4 Таймер, Если есть конфликт,, Попробуйте новый номер..\n3 Для внутренних процедур,\n5/6 для серверной системы и ADC,\n11 Для обнаружения качания,\n12 для обнаружения сенсорных ключей,\n13 для временных (общих) значений радио и DHT11/DHT22.\n14 для обнаружения OneNET и наклона (совместно),\nОстальная часть порта делится с пользовательскими событиями.";
Blockly.Msg.Timer_Settimer_TOOLTIP = "Настроить таймер";
Blockly.Msg.Timer_Settimer_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#PGR4N";

Blockly.Msg.wulinkpython_Timer_callback_MESSAGE0 = "Определить таймер %1 ";
Blockly.Msg.Timer_Settimer_TOOLTIP = "Определить таймер Callback";
Blockly.Msg.Timer_Settimer_callback_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#FyBTw";

Blockly.Msg.Timer_ClearTimerEvent_TOOLTIP = "Сбросить таймер";
Blockly.Msg.Timer_ClearTimerEvent_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#Hjoma";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Timer_Thecountvalueofthetimer_TOOLTIP = "График таймера";
Blockly.Msg.Timer_Thecountvalueofthetimer_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#s43cv";

Blockly.Msg.Timer_EventExecution_TOOLTIP = "Исполнение";
Blockly.Msg.Timer_EventExecution_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#ZLC2P";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

// PWM
// Blockly.Msg.PWM__TOOLTIP="";
// Blockly.Msg.PWM__HELPURL="";

Blockly.Msg.ESP32_SETS_PIN_MODE_PWM_MESSAGE0 = "Настроить вывод %2 Функция PWM Режим частота %1 заполнение %3";
Blockly.Msg.GPIO_Setpinsinputmodepwm_TOOLTIP = "Установите GPIO-пин в режиме PWM";
Blockly.Msg.GPIO_Setpinsinputmodepwm_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#k3w8L";

Blockly.Msg.wulinkpython_set_freq_MESSAGE0 = "Настроить вывод %2 частота %1";
Blockly.Msg.PWM_Setpinfreq_TOOLTIP = "Установить частоту GPIO";
Blockly.Msg.PWM_Setpinfreq_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#OAe4P";

Blockly.Msg.PWM_Setpinsimulationvalues_TOOLTIP = "Настройка вывод GPIO довольно большой размер диапазона 0-1023";
Blockly.Msg.PWM_Setpinsimulationvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#AV5sV";

Blockly.Msg.PWM_PWMinitialization_TOOLTIP = "Настроить ШИМ";
Blockly.Msg.PWM_PWMinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#oO0Af";

Blockly.Msg.PWM_DEINIT_MESSAGE0 = "Настроить вывод %1 PWM удалить объект";
Blockly.Msg.PWM_DEINIT_TOOLTIP = "PWM удалить объект";
Blockly.Msg.PWM_DEINIT_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#Hn3UZ";

// 板载OLED
// Blockly.Msg.OLED__TOOLTIP="";
// Blockly.Msg.OLED__HELPURL="";

Blockly.Msg.OLED_OLEDinitialization_TOOLTIP = "Настроить OLED";
Blockly.Msg.OLED_OLEDinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#aczWp";

Blockly.Msg.OLED_ROTATION_TOOLTIP = "OLED ориентация экрана";
Blockly.Msg.OLED_ROTATION_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#aczWp";

Blockly.Msg.OLED_OLEDdisplaysettings_TOOLTIP = "OLED Показать настройки";
Blockly.Msg.OLED_OLEDdisplaysettings_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#fuZBO";

Blockly.Msg.OLED_OLEDdisplaytakeseffect_TOOLTIP = "OLED Показать эффект";
Blockly.Msg.OLED_OLEDdisplaytakeseffect_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#OAe4P";

Blockly.Msg.OLED_OnwhichlinedoesOLEDdisplaythestring_TOOLTIP = "OLED Показать строки в строках";
Blockly.Msg.OLED_OnwhichlinedoesOLEDdisplaythestring_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#bD0sM";

Blockly.Msg.OLED_WhatlineshouldOLEDclear_TOOLTIP = "OLED Четкие линии";
Blockly.Msg.OLED_WhatlineshouldOLEDclear_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#EHrVp";

Blockly.Msg.OLED_OLEDdisplaysstringsincoordinates_TOOLTIP = "OLED в вывести строку";
Blockly.Msg.OLED_OLEDdisplaysstringsincoordinates_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#b3NWD";

Blockly.Msg.OLED_OLEDincoordinatetracingpoints_TOOLTIP = "OLED В координатах";
Blockly.Msg.OLED_OLEDincoordinatetracingpoints_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#gZU8y";

Blockly.Msg.OLED_OLEDSettingsProgressBar_TOOLTIP = "OLED Установить прогресс-бар";
Blockly.Msg.OLED_OLEDSettingsProgressBar_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#zNC10";

Blockly.Msg.OLED_OLEDsettingcolumnarbar_TOOLTIP = "OLED Колонны ставить";
Blockly.Msg.OLED_OLEDsettingcolumnarbar_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#t1bLZ";

Blockly.Msg.OLED_OLEDdrawinganderasinglines_TOOLTIP = "OLED Рисовать, Стирать линии";
Blockly.Msg.OLED_OLEDdrawinganderasinglines_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#Dg7Vh";

Blockly.Msg.OLED_OLEDdrawinganderasinglinesbetweentwocoordinatepoints_TOOLTIP = "OLED рисует, стирает линии между двумя координатами.";
Blockly.Msg.OLED_OLEDdrawinganderasinglinesbetweentwocoordinatepoints_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#h9gGk";

Blockly.Msg.OLED_OLEDdrawinganderasingrectangles_TOOLTIP = "OLED Draw, Erase Rectangle (снятие прямоугольника)";
Blockly.Msg.OLED_OLEDdrawinganderasingrectangles_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#z4INJ";

Blockly.Msg.OLED_OLEDdrawingerasingarccornerborders_TOOLTIP = "OLED рисует, стирает границу угла дуги";
Blockly.Msg.OLED_OLEDdrawingerasingarccornerborders_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#STI9x";

Blockly.Msg.OLED_OLEDdrawinganderasingcircles_TOOLTIP = "OLED рисует, стирает круги";
Blockly.Msg.OLED_OLEDdrawinganderasingcircles_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#zOTen";

Blockly.Msg.OLED_OLEDdrawinganderasingtriangles_TOOLTIP = "OLED рисует, стирает треугольники";
Blockly.Msg.OLED_OLEDdrawinganderasingtriangles_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#x5UeO";

Blockly.Msg.OLED_OLEDdrawinganderasingimages_TOOLTIP = "OLED Draw, стирание изображения";
Blockly.Msg.OLED_OLEDdrawinganderasingimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#emKKs";

Blockly.Msg.OLED_Getbuiltinimages_TOOLTIP =
    "Получает внутреннее изображение. Поддерживает монохромный файл изображения в формате *.pbm или *,bmp, получает данные файла изображения для указанного пути и возвращает объект метагруппы.";
Blockly.Msg.OLED_Getbuiltinimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#Xz8CJ";

Blockly.Msg.OLED_Getcustomimages_TOOLTIP =
    "Получает пользовательское изображение. Поддерживает монохромный файл изображения в формате *.pbm или *,bmp, получает данные файла изображения для указанного пути и возвращает объект метагруппы.";
Blockly.Msg.OLED_Getcustomimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#Xz8CJ";

Blockly.Msg.OLED_Displayimageincoordinates_TOOLTIP = "Отображает изображение по координатам. Поддерживает монохромный файл изображения в формате *.pbm или *.bmp.";
Blockly.Msg.OLED_Displayimageincoordinates_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#J3Oqk";

Blockly.Msg.OLED_Displaybuiltinimages_TOOLTIP = "Показать встроенное изображение";
Blockly.Msg.OLED_Displaybuiltinimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#wXMHK";

Blockly.Msg.OLED_Imitationdigitaldisplaytime_TOOLTIP = "Имитировать время отображения LED";
Blockly.Msg.OLED_Imitationdigitaldisplaytime_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#fY1ll";

Blockly.Msg.OLED_Displaytimeinfont_TOOLTIP = "Время показа в шрифте";
Blockly.Msg.OLED_Displaytimeinfont_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#fY1ll";

Blockly.Msg.OLED_OLEDdrawingQRcode_TOOLTIP = "OLED — нарисовать QR-код";
Blockly.Msg.OLED_OLEDdrawingQRcode_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#exKdG";

Blockly.Msg.wulinkpython_def_clock_MESSAGE0 = "настроить часы %1 x %2 y %3 радиус %4";
Blockly.Msg.wulinkpython_def_clock_TOOLTIP = "настроить часы";
Blockly.Msg.wulinkpython_def_clock_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#GdNmy";

Blockly.Msg.wulinkpython_settime_clock_MESSAGE0 = "Тактирование %1 Время читать";
Blockly.Msg.wulinkpython_settime_clock_TOOLTIP = "Время чтения часов";
Blockly.Msg.wulinkpython_settime_clock_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#i6hec";

Blockly.Msg.wulinkpython_draw_clear_clock_MESSAGE0 = "%1 Тактирование %2";
Blockly.Msg.wulinkpython_draw_clear_clock_TOOLTIP = "Нарисуйте, четкие часы";
Blockly.Msg.wulinkpython_draw_clear_clock_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#NDNSr";

// Wi-Fi,WiFi
// Blockly.Msg.WiFi__TOOLTIP="";
// Blockly.Msg.WiFi__HELPURL="";

Blockly.Msg.WiFi_SetthenameandpasswordforconnectingtoWiFi_TOOLTIP = "Установите имя и пароль для подключения Wi-Fi";
Blockly.Msg.WiFi_SetthenameandpasswordforconnectingtoWiFi_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#OHKYQ";

Blockly.Msg.WiFi_DisconnectWiFiconnection_TOOLTIP = "Отключить Wi-Fi Подключить";
Blockly.Msg.WiFi_DisconnectWiFiconnection_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#B50LV";

Blockly.Msg.WiFi_ConnectedtoWiFi_TOOLTIP = "Подключенный к Wi-Fi";
Blockly.Msg.WiFi_ConnectedtoWiFi_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#GBiwG";

Blockly.Msg.WiFi_WiFiconfigurationinformation_TOOLTIP = "Информация о конфигурации Wi-Fi";
Blockly.Msg.WiFi_WiFiconfigurationinformation_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#zRVFY";

Blockly.Msg.WiFi_WiFiconfigurationinformationIPnetmaskgatewayDNS_TOOLTIP =
    "Настройки Wi-Fi (IP, netmask, gateway, DNS)";
Blockly.Msg.WiFi_WiFiconfigurationinformationIPnetmaskgatewayDNS_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#zRVFY";

Blockly.Msg.WiFi_EnableAPmodeandsetnamepasswordandchannel_TOOLTIP = "Включите режим AP и установите имя, пароль, канал";
Blockly.Msg.WiFi_EnableAPmodeandsetnamepasswordandchannel_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#kajzj";

// Blockly.Msg.WiFi_WiFAPiconfigurationinformation_TOOLTIP = "AP模式 配置信息";
Blockly.Msg.WiFi_WiFAPiconfigurationinformation_TOOLTIP =
    "Получает или устанавливает параметры сетевого интерфейса IP-уровня: IP-адрес, маска подсети, шлюз и DNS-сервер.";
Blockly.Msg.WiFi_WiFAPiconfigurationinformation_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#sBkNy";

Blockly.Msg.WiFi_WiFiAPconfigurationinformation_TOOLTIP = "Вернуть информацию о конфигурации AP Mode";
Blockly.Msg.WiFi_WiFiAPconfigurationinformation_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#QTIDp";

Blockly.Msg.WiFi_WiFiAPconfigurationinformationIPnetmaskgatewayDNS_TOOLTIP =
    "AP Режим настройки (IP、netmask、gateway、DNS)";
Blockly.Msg.WiFi_WiFiAPconfigurationinformationIPnetmaskgatewayDNS_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#QTIDp";

Blockly.Msg.WiFi_TurnoffAPmode_TOOLTIP = "Закрыть AP Режим";
Blockly.Msg.WiFi_TurnoffAPmode_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#b4OX7";

Blockly.Msg.WiFi_MACAddress_TOOLTIP = "MAC-адрес";
Blockly.Msg.WiFi_MACAddress_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#Qh2v7";

// // 自定义代码,Customcode
// Blockly.Msg.Customcode__TOOLTIP="";
// Blockly.Msg.Customcode__HELPURL="";

Blockly.Msg.Customcode_Writeregister_TOOLTIP = "Модуль гранта";
Blockly.Msg.Customcode_Writeregister_HELPURL = "https://www.yuque.com/twen51/esp32c3/hu5iqua227pgaagy#FIj6d";

Blockly.Msg.Customcode_ReadRegister_TOOLTIP = "Возьмем ценностный модуль";
Blockly.Msg.Customcode_ReadRegister_HELPURL = "https://www.yuque.com/twen51/esp32c3/hu5iqua227pgaagy#jydQC";

Blockly.Msg.Customcode_CODE_TOOLTIP = "Модуль пользовательского кода";
Blockly.Msg.Customcode_CODE_HELPURL = "https://www.yuque.com/twen51/esp32c3/hu5iqua227pgaagy#ItT4H";

// 控制,Control
// Blockly.Msg.Control__TOOLTIP="";
// Blockly.Msg.Control__HELPURL="";

Blockly.Msg.Control_Delayinstruction_TOOLTIP = "Командование задержки";
Blockly.Msg.Control_Delayinstruction_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Sb6ai";

Blockly.Msg.Control_Repeatexecution_TOOLTIP = "Повторять";
Blockly.Msg.Control_Repeatexecution_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Ufvfw";

Blockly.Msg.Control_Repeatafixednumberoftimes_TOOLTIP = "Повторение фиксированного времени";
Blockly.Msg.Control_Repeatafixednumberoftimes_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Y3tAR";

Blockly.Msg.Control_Repeatwhenrepeatuntilexecuted_TOOLTIP = "Повторяйте до исполнения";
Blockly.Msg.Control_Repeatwhenrepeatuntilexecuted_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#NTUBv";

Blockly.Msg.Control_Repeatloopstatement_TOOLTIP = "Повторить часовой пояс"; //弃用
Blockly.Msg.Control_Repeatloopstatement_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#oJmqB"; //弃用

Blockly.Msg.CONTROLS_FOR_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#oJmqB";
Blockly.Msg.CONTROLS_FOR_TITLE = "цикл по %1 от %2 до %3 с шагом %4";
Blockly.Msg.CONTROLS_FOR_TOOLTIP = "Присваивает переменной '%1' значения от начального до конечного с заданным шагом и выполняет указанные команды.";

Blockly.Msg.Control_Executeeachprojectinthelist_TOOLTIP = "Выполняем для каждого пункта в списке"; //弃用
Blockly.Msg.Control_Executeeachprojectinthelist_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#zZqTb"; //弃用

Blockly.Msg.CONTROLS_FOREACH_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#zZqTb";
Blockly.Msg.CONTROLS_FOREACH_TITLE = "для каждого элемента %1 в списке %2";
Blockly.Msg.CONTROLS_FOREACH_TOOLTIP = "Для каждого элемента в списке, присваивает переменной '%1' значение элемента  и выполняет указанные  команды.";

Blockly.Msg.Control_breakloop_TOOLTIP = "Прервать цикл"; //弃用
Blockly.Msg.Control_breakloop_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Gg7pv"; //弃用

Blockly.Msg.CONTROLS_FLOW_STATEMENTS_TOOLTIP = "Прервать цикл";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Gg7pv";

// Blockly.Msg.Control_Startthread_TOOLTIP = "启动线程";
Blockly.Msg.Control_Startthread_TOOLTIP = "Запустите новый поток для запуска определенной функции.";
Blockly.Msg.Control_Startthread_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#OqgsW";

// Blockly.Msg.Control_Definethreads_TOOLTIP = "定义线程";
// Blockly.Msg.Control_Definethreads_TOOLTIP = "定义一个将在新线程中运行的函数。";
Blockly.Msg.Control_Definethreads_TOOLTIP = "Определите, как весело";
Blockly.Msg.Control_Definethreads_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#zmy9a";

Blockly.Msg.Control_runtime_TOOLTIP = "Время выполнения системы";
Blockly.Msg.Control_runtime_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#wbIQF";

Blockly.Msg.Control_Returnthedifferenceinrunningtime_TOOLTIP = "Разница во времени";
Blockly.Msg.Control_Returnthedifferenceinrunningtime_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#w44dr";

Blockly.Msg.Control_reset_TOOLTIP = "Сброс";
Blockly.Msg.Control_reset_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#hXxxw";

Blockly.Msg.run_garbage_collection_MESSAGE0 = "Утилизация отходов";
Blockly.Msg.run_garbage_collection_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#k7HLv";
Blockly.Msg.run_garbage_collection_TOOLTIP = "Запускает сборщик мусора Python, чтобы выпустить неиспользованную память.";

Blockly.Msg.get_used_memory_MESSAGE0 = "Используем емкость памяти (Bytes)";
Blockly.Msg.get_used_memory_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#hyQtv";
Blockly.Msg.get_used_memory_TOOLTIP = "(c) Получить назначенный внутренний запас (байт).";

Blockly.Msg.get_free_memory_MESSAGE0 = "Получить неиспользованную память (байт)";
Blockly.Msg.get_free_memory_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#kfT9y";
Blockly.Msg.get_free_memory_TOOLTIP = "(c) Получить неиспользованный инвентарь (байт).";

Blockly.Msg.bytes_to_hex_MESSAGE0 = "Байты преобразуются в 16 Прогрессивный характер %1 ";
Blockly.Msg.bytes_to_hex_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#abjoQ";
Blockly.Msg.bytes_to_hex_TOOLTIP = "Преобразует байты в 16-значный символ.";

Blockly.Msg.get_device_id_MESSAGE0 = "Приобретение оборудования ID";
Blockly.Msg.get_device_id_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#abjoQ";
Blockly.Msg.get_device_id_TOOLTIP = "Единственное, что получает оборудование. ID.";

Blockly.Msg.Control_Copytheterminaltothespecifiedstreamobject_TOOLTIP =
    "Копирование вывода терминала на указанный объект потока будет отключено при входе в Нуньес.";
Blockly.Msg.Control_Copytheterminaltothespecifiedstreamobject_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#NWsub";

// 逻辑,Logic
// Blockly.Msg.Logic__TOOLTIP="";
// Blockly.Msg.Logic__HELPURL="";

// 如果执行
Blockly.Msg.CONTROLS_IF_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#F9rQl";

// 数字比较
Blockly.Msg.LOGIC_COMPARE_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#bfcdy";

// 逻辑比较
Blockly.Msg.LOGIC_OPERATION_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#ALAF4";

// 逻辑非
Blockly.Msg.LOGIC_NEGATE_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#ahUCQ";

// 逻辑真假
Blockly.Msg.LOGIC_BOOLEAN_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#K9pvH";

// 逻辑空
Blockly.Msg.LOGIC_NULL_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#TWb0V";

// 测试如果为真、如果为假
Blockly.Msg.LOGIC_TERNARY_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#SJggt";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Logic_Ifexecuted_TOOLTIP = "Если — выполнить"; //弃用
Blockly.Msg.Logic_Ifexecuted_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#F9rQl"; //弃用

Blockly.Msg.Logic_Ifexecutedotherwise_TOOLTIP = "Если — выполнить, иначе";
Blockly.Msg.Logic_Ifexecutedotherwise_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#pmq38";

Blockly.Msg.Logic_DigitalCompare_TOOLTIP = "Сравнение чисел";
Blockly.Msg.Logic_DigitalCompare_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#bfcdy";

Blockly.Msg.Logic_logiccomparison_TOOLTIP = "Логическое сравнение";
Blockly.Msg.Logic_logiccomparison_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#ALAF4";

Blockly.Msg.Logic_Logicisnot_TOOLTIP = "Логическое НЕ";
Blockly.Msg.Logic_Logicisnot_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#ahUCQ";

Blockly.Msg.Logic_Logicaltruthandfalsehood_TOOLTIP = "Это не логично";
Blockly.Msg.Logic_Logicaltruthandfalsehood_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#K9pvH";

Blockly.Msg.Logic_Logicalemptiness_TOOLTIP = "Логическая пустота";
Blockly.Msg.Logic_Logicalemptiness_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#TWb0V";

Blockly.Msg.Logic_Ifthetestistrueifitisfalse_TOOLTIP = "Проверить условие и выбрать результат для истины или лжи";
Blockly.Msg.Logic_Ifthetestistrueifitisfalse_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#SJggt";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.Logic_return_TOOLTIP = "Назад";
Blockly.Msg.Logic_return_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#wrdgD";

Blockly.Msg.Logic_tryexcept_TOOLTIP = "try except";
Blockly.Msg.Logic_tryexcept_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#fKrTa";

Blockly.Msg.Logic_tryexceptfinally_TOOLTIP = "try except finally";
Blockly.Msg.Logic_tryexceptfinally_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#SOk7H";

Blockly.Msg.Logic_tryexceptexceptionas_TOOLTIP = "try except Exception as";
Blockly.Msg.Logic_tryexceptexceptionas_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#mfbTD";

Blockly.Msg.Logic_tryexceptexceptionasfinally_TOOLTIP = "try except Exception as finally";
Blockly.Msg.Logic_tryexceptexceptionasfinally_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#ivYx7";

// Blockly.Msg.Logic_tryexceptexceptionasfinally_TOOLTIP = "抛出异常错误信息";
Blockly.Msg.Logic_throwinganexceptionerrormessage_TOOLTIP = "Выбрасывайте определенную аномалию.";
Blockly.Msg.Logic_throwinganexceptionerrormessage_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#lTCy0";

Blockly.Msg.Logic_TypeofValue_TOOLTIP = "Тип стоимости";
Blockly.Msg.Logic_TypeofValue_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#KtpPw";

Blockly.Msg.Logic_Typeconversionofvalues_TOOLTIP = "Тип преобразования значений";
Blockly.Msg.Logic_Typeconversionofvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#y8Cxj";

Blockly.Msg.Logic_Calculatetheresultoftheexpression_TOOLTIP = "Вычисляет результат выражения";
Blockly.Msg.Logic_Calculatetheresultoftheexpression_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#hLBTd";

// 数学,Maths
// Blockly.Msg.Maths__TOOLTIP="";
// Blockly.Msg.Maths__HELPURL="";

// Blockly.Msg.Maths_digit_TOOLTIP = "数字";
Blockly.Msg.Maths_digit_TOOLTIP = "Номер";
Blockly.Msg.Maths_digit_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#AwV7D";

// 常用数学运算
Blockly.Msg.MATH_ARITHMETIC_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#gdI4H";

// 复杂数学运算
Blockly.Msg.MATH_SINGLE_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#tqTxf";

// 三角函数运算
Blockly.Msg.MATH_TRIG_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#f4Oms";

// 数学常数
Blockly.Msg.MATH_CONSTANT_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#zcwl9";

// 数字类型判断
Blockly.Msg.math_number_property_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#kGZYX";

// 取舍取整函数
Blockly.Msg.MATH_ROUND_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#lplOc";

// 列表取值
Blockly.Msg.MATH_ONLIST_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#HPXfc";

// 取余数
Blockly.Msg.MATH_MODULO_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#y723N";

Blockly.Msg.Maths_Keepafewdecimalplaces_TOOLTIP = "Сохранить несколько десятичных знаков";
Blockly.Msg.Maths_Keepafewdecimalplaces_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#bfvqI";

Blockly.Msg.Maths_Taketheintegerpartofthequotient_TOOLTIP = "Целая часть коммерческой";
Blockly.Msg.Maths_Taketheintegerpartofthequotient_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#T2tq4";

// 限制数字介于两个数之间
Blockly.Msg.MATH_CONSTRAIN_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#O09um";

Blockly.Msg.Maths_mapping_TOOLTIP = "отображение";
Blockly.Msg.Maths_mapping_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#swX7B";

// 获取指定区间内的随机整数
Blockly.Msg.MATH_RANDOM_INT_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#jdkhi";

Blockly.Msg.Maths_Randomnumbersgrowstepbystepfromanincreasinginterval_TOOLTIP = "Случайное число увеличивается шаг за шагом от инкрементной зоны.";
Blockly.Msg.Maths_Randomnumbersgrowstepbystepfromanincreasinginterval_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#m8BON";

// 随机小数
Blockly.Msg.MATH_RANDOM_FLOAT_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#RvKFb";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Maths_Commonmathematicaloperations_TOOLTIP = "Общие математические операции";
Blockly.Msg.Maths_Commonmathematicaloperations_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#gdI4H";

Blockly.Msg.Maths_Complexmathematicaloperations_TOOLTIP = "Сложные математические операции";
Blockly.Msg.Maths_Complexmathematicaloperations_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#tqTxf";

Blockly.Msg.Maths_Trigonometricfunctionoperation_TOOLTIP = "Треугольное смешение";
Blockly.Msg.Maths_Trigonometricfunctionoperation_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#f4Oms";

Blockly.Msg.Maths_Mathematicalconstant_TOOLTIP = "Математическая константа";
Blockly.Msg.Maths_Mathematicalconstant_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#zcwl9";

Blockly.Msg.Maths_Numbertypejudgment_TOOLTIP = "Типовое решение";
Blockly.Msg.Maths_Numbertypejudgment_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#kGZYX";

Blockly.Msg.Maths_Choosetheroundingfunction_TOOLTIP = "Выберите целое";
Blockly.Msg.Maths_Choosetheroundingfunction_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#lplOc";

Blockly.Msg.Maths_Listvalue_TOOLTIP = "Список, чтобы принять ценности";
Blockly.Msg.Maths_Listvalue_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#HPXfc";

Blockly.Msg.Maths_Takeremainder_TOOLTIP = "Соотношение чертежей";
Blockly.Msg.Maths_Takeremainder_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#y723N";

Blockly.Msg.Maths_Limitthenumberbetweentwodigits_TOOLTIP = "Ограничить числа между двумя цифрами";
Blockly.Msg.Maths_Limitthenumberbetweentwodigits_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#O09um";

Blockly.Msg.Maths_Getrandomintegerswithinthespecifiedinterval_TOOLTIP = "Приведите случайные целые числа в указанном отсеке";
Blockly.Msg.Maths_Getrandomintegerswithinthespecifiedinterval_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#jdkhi";

Blockly.Msg.Maths_Randomdecimals_TOOLTIP = "Случайный десятичный";
Blockly.Msg.Maths_Randomdecimals_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#RvKFb";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.Maths_Convertnumberstointegersfloatingpointnumbers_TOOLTIP = "Количество цифровых сдвигов, плавающих точек";
Blockly.Msg.Maths_Convertnumberstointegersfloatingpointnumbers_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#xg51G";

Blockly.Msg.Maths_Bitoperation_TOOLTIP = "Битовые операции";
Blockly.Msg.Maths_Bitoperation_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#w0yGm";

Blockly.Msg.Maths_Binaryinversion_TOOLTIP = "Бинарные контрафакты";
Blockly.Msg.Maths_Binaryinversion_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#NGSGh";

Blockly.Msg.Maths_Convertdecimalintegerstobinaryoctalorhexadecimalstrings_TOOLTIP =
    "10-значная двоичная, окта-десятичная и шестидесятничная строка";
Blockly.Msg.Maths_Convertdecimalintegerstobinaryoctalorhexadecimalstrings_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#CPAH0";

Blockly.Msg.Maths_Convertbinaryoctalandhexadecimalstringstodecimalintegers_TOOLTIP =
    "Двоичный, восьмеричный, Шестидесятая ротация струн 10 целое по основанию";
Blockly.Msg.Maths_Convertbinaryoctalandhexadecimalstringstodecimalintegers_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#cugo8";

Blockly.Msg.Maths_Convertdecimalintegersto2or4bytes_TOOLTIP = "10-десятичные целые числа 2 и 4 байта";
Blockly.Msg.Maths_Convertdecimalintegersto2or4bytes_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#kuNPO";

Blockly.Msg.Maths_ConvertintegertoASCIIsinglecharacter_TOOLTIP = "Интегрированные транслитерированные ASCII одиночные символы";
Blockly.Msg.Maths_ConvertintegertoASCIIsinglecharacter_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#dU6fZ";

Blockly.Msg.Maths_ASCIIsinglecharactertointegerconversion_TOOLTIP = "ASCII - трансформация одного персонажа";
Blockly.Msg.Maths_ASCIIsinglecharactertointegerconversion_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#GV3bN";

Blockly.Msg.Maths_Convertstringtohexadecimalbyte_TOOLTIP = "Строка с шестидесятым байтом";
Blockly.Msg.Maths_Convertstringtohexadecimalbyte_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#EUlDL";

Blockly.Msg.Maths_Hexadecimalstringtobinarybyteconversion_TOOLTIP = "Шестнадцатеричная струнная бинарная байта";
Blockly.Msg.Maths_Hexadecimalstringtobinarybyteconversion_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#fKMsH";

Blockly.Msg.Maths_Encodethestringinbase64formattoreturnabyteobject_TOOLTIP = "Строка, закодированная в Base64 для возврата байтовых объектов";
Blockly.Msg.Maths_Encodethestringinbase64formattoreturnabyteobject_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#aKDKz";

Blockly.Msg.Maths_Decodingbase64datastringandreturningbyteobject_TOOLTIP = "Декодирование строки данных base64 возвращает объекты байтами";
Blockly.Msg.Maths_Decodingbase64datastringandreturningbyteobject_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#A4Jv4";

Blockly.Msg.Maths_Initializechartcolumnheadings_TOOLTIP = "Преобразование списка входных данных в байтовый массив";
Blockly.Msg.Maths_Initializechartcolumnheadings_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#XvIsv";

Blockly.Msg.byte_array_length_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#m7hjz";

Blockly.Msg.byte_array_append_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#H89q3";

Blockly.Msg.byte_array_extend_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#tFGpu";

// Blockly.Msg.Maths_Initializechartcolumnheadings_TOOLTIP = "初始化图表列标题";
// Blockly.Msg.Maths_Initializechartcolumnheadings_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#wPnYF";

// Blockly.Msg.Maths_Printdatatoiconwithrandomdecimals_TOOLTIP = "打印数据到图标随机小数";
// Blockly.Msg.Maths_Printdatatoiconwithrandomdecimals_HELPURL =
//     "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#RGPTK";

// 文本,Text
// Blockly.Msg.Text__TOOLTIP="";
// Blockly.Msg.Text__HELPURL="";

// 字符串
Blockly.Msg.TEXT_TEXT_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HhuwV";

// 字符串（换行、回车）
Blockly.Msg.Text_characterstringnr_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#ykJKw";

// 转文本、连接文本或转文本
Blockly.Msg.TEXT_JOIN_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#CiE1G";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Text_characterstring_TOOLTIP = "Строка";
Blockly.Msg.Text_characterstring_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HhuwV";

Blockly.Msg.Text_ConvertText_TOOLTIP = "В текст";
Blockly.Msg.Text_ConvertText_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#CiE1G";

Blockly.Msg.Text_Connecttextorconverttext_TOOLTIP = "Подключайте текст или транстекст";
Blockly.Msg.Text_Connecttextorconverttext_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#f8mJ7";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.Text_Formatstring_TOOLTIP = "Форматирование строк %";
Blockly.Msg.Text_Formatstring_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#dBb2V";

Blockly.Msg.Text_Formatstringformat_TOOLTIP = "Форматированный струнный формат";
Blockly.Msg.Text_Formatstringformat_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#hy3k4";

Blockly.Msg.Text_AppendText_TOOLTIP = "добавить текст";
Blockly.Msg.Text_AppendText_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#lWz3N";

Blockly.Msg.Text_Stringisjudgedbynumbersandletters_TOOLTIP = "Проверить, состоит ли строка из цифр или букв";
Blockly.Msg.Text_Stringisjudgedbynumbersandletters_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#cbAtP";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Text_Getthelengthofthestring_TOOLTIP = "Получить длину строки";
Blockly.Msg.Text_Getthelengthofthestring_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#WT6tc";

Blockly.Msg.Text_Thestringisempty_TOOLTIP = "Строка пуста";
Blockly.Msg.Text_Thestringisempty_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Vlr6E";

Blockly.Msg.Text_Retrieveacertaincharacterfromtext_TOOLTIP = "Получить абзац из текста";
Blockly.Msg.Text_Retrieveacertaincharacterfromtext_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mO5Vr";

Blockly.Msg.Text_Convertbytes_TOOLTIP = "Байты";
Blockly.Msg.Text_Convertbytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#mlZLQ";

Blockly.Msg.Text_Capitalizationconversionofletters_TOOLTIP = "Дело о переписке писем";
Blockly.Msg.Text_Capitalizationconversionofletters_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mByf7";

Blockly.Msg.Text_Eliminatespaces_TOOLTIP = "Удалить пространство";
Blockly.Msg.Text_Eliminatespaces_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HMqrY";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

// 获取字符串的长度
Blockly.Msg.TEXT_LENGTH_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#WT6tc";

// 字符串是空的
Blockly.Msg.TEXT_ISEMPTY_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Vlr6E";

Blockly.Msg.Text_Findthefirstandlastpositionsofastringinthetext_TOOLTIP = "Найдена первая и последняя строка в тексте";
Blockly.Msg.Text_Findthefirstandlastpositionsofastringinthetext_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#UkqgB";

Blockly.Msg.Text_Obtainacertainitemfromthetext_TOOLTIP = "Получить конкретную информацию из текста";
Blockly.Msg.Text_Obtainacertainitemfromthetext_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Hub62";
Blockly.Msg.Text_get_index_TOOLTIP = "Получает пункт текста, который определяет индекс.";
Blockly.Msg.Text_get_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Hub62";

// 从文本获得某段字符
Blockly.Msg.TEXT_GET_SUBSTRING_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mO5Vr";
Blockly.Msg.Text_get_slice_TOOLTIP = "Возвращает подтекст определенного диапазона индексов в тексте.";
Blockly.Msg.Text_get_slice_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#zNhnz";

Blockly.Msg.text_replace_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#axWb7";

Blockly.Msg.text_split_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mO5Vr";

// 字母大小写转换
Blockly.Msg.TEXT_CHANGECASE_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mByf7";

// 消除空格
Blockly.Msg.TEXT_TRIM_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HMqrY";

Blockly.Msg.Text_Bytetostringconversion_TOOLTIP = "Байт-турн-строка";
Blockly.Msg.Text_Bytetostringconversion_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#i6rmp";

Blockly.Msg.Text_InitializedictionarytoJSONstring_TOOLTIP = "Оригинальное название: Transferjson String";
Blockly.Msg.Text_InitializedictionarytoJSONstring_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#PkIwe";

Blockly.Msg.Text_ParseJSONstringandreturnobject_TOOLTIP = "Строка Парсинга Джонсона возвращает объект";
Blockly.Msg.Text_ParseJSONstringandreturnobject_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#puiyJ";

// // 变量,Variable
// Blockly.Msg.Variable__TOOLTIP="";
// Blockly.Msg.Variable__HELPURL="";

// 将变量设定为
Blockly.Msg.VARIABLES_SET_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#k8ptp";

// 将变量的值增加
Blockly.Msg.MATH_CHANGE_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#wN0De";

// 变量
Blockly.Msg.VARIABLES_GET_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#QvWzo";

// 局部变量
Blockly.Msg.LOCAL_VARIABLES_SET = "Местные переменные %1 задать %2";
Blockly.Msg.LOCAL_VARIABLES_SET_TOOLTIP = "Устанавливает эту локальную переменную, чтобы выровнять ее с входным значением.";
Blockly.Msg.LOCAL_VARIABLES_SET_HELPURL = "";

Blockly.Msg.LOCAL_VARIABLES = "Местные переменные";
Blockly.Msg.LOCAL_VARIABLES_GET_TOOLTIP = "Возвращает значение этой локальной переменной.";
Blockly.Msg.LOCAL_VARIABLES_GET_HELPURL = "";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Variable_CreateVariables_TOOLTIP = "Создать переменную";
Blockly.Msg.Variable_CreateVariables_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#AJz75";

Blockly.Msg.Variable_Setthevariableto_TOOLTIP = "Переменная для";
Blockly.Msg.Variable_Setthevariableto_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#k8ptp";

Blockly.Msg.Variable_Increasethevalueofthevariable_TOOLTIP = "Добавить значение переменной";
Blockly.Msg.Variable_Increasethevalueofthevariable_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#wN0De";

Blockly.Msg.Variable_variable_TOOLTIP = "Переменные";
Blockly.Msg.Variable_variable_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#QvWzo";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

// 高级-函数,AdvancedFunctions
// Blockly.Msg.AdvancedFunctions__TOOLTIP="";
// Blockly.Msg.AdvancedFunctions__HELPURL="";

Blockly.Msg.AdvancedFunctions_Createafunctionwithoutanoutputvalue_TOOLTIP = "Создать невыпускной забавный";
Blockly.Msg.AdvancedFunctions_Createafunctionwithoutanoutputvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#TrLE9";

Blockly.Msg.AdvancedFunctions_Createafunctionwithanoutputvalue_TOOLTIP = "Создать шунтирование выходной стоимости";
Blockly.Msg.AdvancedFunctions_Createafunctionwithanoutputvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#dO9Fz";

Blockly.Msg.AdvancedFunctions_return_TOOLTIP = "Назад";
Blockly.Msg.AdvancedFunctions_return_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#wsSbV";

Blockly.Msg.AdvancedFunctions_ifreturn_TOOLTIP = "Если вернуться";
Blockly.Msg.AdvancedFunctions_ifreturn_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#iMDtA";

// 高级-列表,AdvancedList
// Blockly.Msg.AdvancedList__TOOLTIP="";
// Blockly.Msg.AdvancedList__HELPURL="";

// 创建空列表
Blockly.Msg.LISTS_CREATE_WITH_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#JkJtz";

// 初始化列表，建立一个具有任意数量项目的列表

// 初始化列表
Blockly.Msg.AdvancedList_Initializethelist_TOOLTIP = "создать список";
Blockly.Msg.AdvancedList_Initializethelist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#FBgs6";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.AdvancedList_Createanemptylist_TOOLTIP = "Создайте пустой список";
Blockly.Msg.AdvancedList_Createanemptylist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#JkJtz";

Blockly.Msg.AdvancedList_Initializethelistandcreatealistwithanynumberofitems_TOOLTIP =
    "Инициализируйте список, создайте список предметов с любым количеством элементов.";
Blockly.Msg.AdvancedList_Initializethelistandcreatealistwithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dQa2m";

Blockly.Msg.AdvancedList_definitionlist_TOOLTIP = "Определить список";
Blockly.Msg.AdvancedList_definitionlist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#FIKSc";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.AdvancedList_Whatistheiteminthelist_TOOLTIP = "Номер списка";
Blockly.Msg.AdvancedList_Whatistheiteminthelist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dpFpB";

Blockly.Msg.AdvancedList_Additemsattheendofthelist_TOOLTIP = "Добавить запись в конце списка";
Blockly.Msg.AdvancedList_Additemsattheendofthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#z0QQ4";

Blockly.Msg.AdvancedList_Listcontainsitems_TOOLTIP = "Список содержит элементы";
Blockly.Msg.AdvancedList_Listcontainsitems_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#VV1x1";

Blockly.Msg.AdvancedList_ListAddList_TOOLTIP = "Добавить список";
Blockly.Msg.AdvancedList_ListAddList_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#X5iws";

Blockly.Msg.AdvancedList_ClearList_TOOLTIP = "Чистый список";
Blockly.Msg.AdvancedList_ClearList_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#xtsih";

Blockly.Msg.AdvancedList_Createalistofvaluescontainingthespecifiednumberofrepetitions_TOOLTIP =
    "Создать список значений, содержащих указанное количество повторений";
Blockly.Msg.AdvancedList_Createalistofvaluescontainingthespecifiednumberofrepetitions_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#AtFvc";

Blockly.Msg.AdvancedList_Returnthelengthofthelist_TOOLTIP = "Возвращает длину списка";
Blockly.Msg.AdvancedList_Returnthelengthofthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dWrNc";

Blockly.Msg.AdvancedList_Ifthelistisemptyreturntrue_TOOLTIP = "Если список возвращается истинным";
Blockly.Msg.AdvancedList_Ifthelistisemptyreturntrue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#Tax86";

Blockly.Msg.AdvancedList_Thefirstandlastappearanceoftheiteminthelist_TOOLTIP = "Пункт в первом и последнем месте в списке";
Blockly.Msg.AdvancedList_Thefirstandlastappearanceoftheiteminthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#DamjC";

Blockly.Msg.AdvancedList_Setlistitemvalues_TOOLTIP = "Установить значения элементов перечня";
Blockly.Msg.AdvancedList_Setlistitemvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#LQ3sW";

Blockly.Msg.AdvancedList_Insertlistitemvalue_TOOLTIP = "Включить значение пункта перечня";
Blockly.Msg.AdvancedList_Insertlistitemvalue_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#Phclw";

Blockly.Msg.AdvancedList_Incrementalorderitemretrieval_TOOLTIP = "в порядке возрастания";
Blockly.Msg.AdvancedList_Incrementalorderitemretrieval_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#o7PXq";

Blockly.Msg.AdvancedList_Removeitemsfromthespecifiedpositioninthelist_TOOLTIP = "Удалить пункт из списка в указанной позиции";
Blockly.Msg.AdvancedList_Removeitemsfromthespecifiedpositioninthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rB6oZ";

Blockly.Msg.AdvancedList_Removeandreturntheitematthespecifiedpositioninthelist_TOOLTIP =
    "Удалить и вернуть пункт данного местоположения в списке";
Blockly.Msg.AdvancedList_Removeandreturntheitematthespecifiedpositioninthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#SZznd";

Blockly.Msg.AdvancedList_Splittextintoatextlistsplittingbyeachdelimiter_TOOLTIP =
    "Разделить текст на список текстов, разделить его на разделитель";
Blockly.Msg.AdvancedList_Splittextintoatextlistsplittingbyeachdelimiter_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#P9qSg";

Blockly.Msg.AdvancedList_Sortacopyofalist_TOOLTIP = "Сделать копию списка";
Blockly.Msg.AdvancedList_Sortacopyofalist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rwcOW";

// 高级-字节串,Bytestring
// Blockly.Msg.Bytestring__TOOLTIP="";
// Blockly.Msg.Bytestring__HELPURL="";

Blockly.Msg.Bytestring_bytes_create_empty_TOOLTIP = "Создает пустые байты.";
Blockly.Msg.Bytestring_bytes_create_empty_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#qCCoy";

Blockly.Msg.Bytestring_bytes_create_length_TOOLTIP = "Создать байтовую строку определенной длины, Инициировать все элементы в 0.";
Blockly.Msg.Bytestring_bytes_create_length_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#ZGb0L";

Blockly.Msg.Bytestring_create_bytes_TOOLTIP = "Постройте игровое действие для создания байтов с использованием байта().";
Blockly.Msg.Bytestring_create_bytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#g0TQK";

Blockly.Msg.Bytestring_create_bytes_with_encoding_TOOLTIP = "Создает байты с использованием байтов() для построения шунтирования и уточнения кодирования.";
Blockly.Msg.Bytestring_create_bytes_with_encoding_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#JeOj9";

// Blockly.Msg.Bytestring__TOOLTIP="字节串字符串";
// Blockly.Msg.Bytestring__HELPURL="https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#CE2hU";

// Blockly.Msg.Bytestring__TOOLTIP="字节串列表";
// Blockly.Msg.Bytestring__HELPURL="https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#pLUPM";

// Blockly.Msg.Bytestring__TOOLTIP="字节串元组";
// Blockly.Msg.Bytestring__HELPURL="https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#gJLge";

Blockly.Msg.Bytestring_create_bytes_literal_TOOLTIP = "Создает байты с использованием байтового тома (приставленного к b).";
Blockly.Msg.Bytestring_create_bytes_literal_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#Znh0d";

Blockly.Msg.Bytestring_encode_string_TOOLTIP = "Кодировать строку в байты с помощью метода encode().";
Blockly.Msg.Bytestring_encode_string_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#Dbaow";

Blockly.Msg.Bytestring_decode_bytes_TOOLTIP = "Используйте decode() для декодирования байтов или байт в строки.";
Blockly.Msg.Bytestring_decode_bytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#ogsA9";

Blockly.Msg.Bytestring_bytes_get_index_TOOLTIP = "Получает указанный индекс в байтах.";
Blockly.Msg.Bytestring_bytes_get_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#vvXYe";

Blockly.Msg.Bytestring_bytes_get_slice_to_end_TOOLTIP = "Возвращает подбайт в байты, которые начинаются от указанного индекса до конца.";
Blockly.Msg.Bytestring_bytes_get_slice_to_end_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#MpK41";

Blockly.Msg.Bytestring_bytes_get_slice_TOOLTIP = "Возвращает подбайты определенного диапазона индексов в байтах.";
Blockly.Msg.Bytestring_bytes_get_slice_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#oxAYy";

Blockly.Msg.Bytestring_bytes_to_int_TOOLTIP = "Преобразует байты в целые числа, определяя байт и наличие символов.";
Blockly.Msg.Bytestring_bytes_to_int_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#bmOSl";

// 高级-字节数组,ByteArray
// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

Blockly.Msg.ByteArray_byte_array_create_empty_TOOLTIP = "Создает пустой байтовый массив.";
Blockly.Msg.ByteArray_byte_array_create_empty_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#qCCoy";

Blockly.Msg.ByteArray_byte_array_create_length_TOOLTIP = "Создайте байтовый массив конкретных длин, Инициировать все элементы в 0.";
Blockly.Msg.ByteArray_byte_array_create_length_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#ZGb0L";

Blockly.Msg.ByteArray_byte_array_TOOLTIP = "Создает байты с помощью Bytearray() строит байт.";
Blockly.Msg.ByteArray_byte_array_HELPURL = "";

Blockly.Msg.ByteArray_byte_array_create_HELPURL="https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#pLUPM";

Blockly.Msg.ByteArray_byte_array_with_encoding_TOOLTIP = "Создает байты bytearray() со строительством байтармакции и заданным кодом.";
Blockly.Msg.ByteArray_byte_array_with_encoding_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#JeOj9";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

Blockly.Msg.Bytearraydecode_bytes_TOOLTIP = "Используйте decode() для декодирования байтов или байт в строки.";
Blockly.Msg.Bytearray_decode_bytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#M8xDH";

Blockly.Msg.ByteArray_byte_array_get_index_TOOLTIP = "Возвращает значение байта данного индекса в байтовый массив.";
Blockly.Msg.ByteArray_byte_array_get_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#vvXYe";

Blockly.Msg.ByteArray_byte_array_get_slice_to_end_TOOLTIP = "Возвращает подмассив байтового массива от указанного индекса к концу.";
Blockly.Msg.ByteArray_byte_array_get_slice_to_end_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#MpK41";

Blockly.Msg.ByteArray_byte_array_get_slice_TOOLTIP = "Возвращает подмассив заданного диапазона индексов в байтовом массиве.";
Blockly.Msg.ByteArray_byte_array_get_slice_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#oxAYy";

Blockly.Msg.ByteArray_byte_array_set_index_TOOLTIP = "Устанавливает значение конкретного индекса в байтовом массиве.";
Blockly.Msg.ByteArray_byte_array_set_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#bmOSl";

// 高级-元组,AdvancedTuple
// Blockly.Msg.AdvancedTuple__TOOLTIP="";
// Blockly.Msg.AdvancedTuple__HELPURL="";

Blockly.Msg.AdvancedTuple_Initializeatupleandcreateatuplewithanynumberofitems_TOOLTIP =
    "Инициализация ячеек для создания группы элементов с любым количеством элементов";
Blockly.Msg.AdvancedTuple_Initializeatupleandcreateatuplewithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#O8SyM";

Blockly.Msg.AdvancedTuple_Initializeatuple_TOOLTIP = "создать кортеж";
Blockly.Msg.AdvancedTuple_Initializeatuple_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#B4r0m";

Blockly.Msg.AdvancedTuple_Definetuples_TOOLTIP = "Определить группу баров";
Blockly.Msg.AdvancedTuple_Definetuples_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#zMW7q";

Blockly.Msg.AdvancedTuple_Returnthetuplesitemnumber_TOOLTIP = "Вернуться к первому элементу клетки";
Blockly.Msg.AdvancedTuple_Returnthetuplesitemnumber_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#QTyDW";

Blockly.Msg.AdvancedTuple_Returntheminimummaximumandlengthofatuple_TOOLTIP = "Возвращает минимум, максимум, длину группы";
Blockly.Msg.AdvancedTuple_Returntheminimummaximumandlengthofatuple_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#dS4gq";

Blockly.Msg.AdvancedTuple_Tuplescontain_TOOLTIP = "Организация";
Blockly.Msg.AdvancedTuple_Tuplescontain_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#AWIJf";

Blockly.Msg.AdvancedTuple_Returnthetupleandselectthefirsttolastitem_TOOLTIP = "Вернуться в группу, чтобы выбрать первый до конца";
Blockly.Msg.AdvancedTuple_Returnthetupleandselectthefirsttolastitem_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#yxcRy";

Blockly.Msg.AdvancedTuple_Returnthetupleandselectfromwhichitemtowhichitem_TOOLTIP = "Вернуться к первому элементу";
Blockly.Msg.AdvancedTuple_Returnthetupleandselectfromwhichitemtowhichitem_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#g5IGI";

Blockly.Msg.AdvancedTuple_Listtotupleconversion_TOOLTIP = "Список конвертируемой группы";
Blockly.Msg.AdvancedTuple_Listtotupleconversion_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#jaLfQ";

// 高级-集合,AdvancedSet
// Blockly.Msg.AdvancedSet__TOOLTIP="";
// Blockly.Msg.AdvancedSet__HELPURL="";

Blockly.Msg.AdvancedSet_Initializethesetandcreateasetwithanynumberofitems_TOOLTIP =
    "Инициализация пула проектов с любым количеством проектов";
Blockly.Msg.AdvancedSet_Initializethesetandcreateasetwithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#O8SyM";

Blockly.Msg.AdvancedSet_Initializetheset_TOOLTIP = "создать множество";
Blockly.Msg.AdvancedSet_Initializetheset_HELPURL = "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#B4r0m";

Blockly.Msg.AdvancedSet_Definitioncollection_TOOLTIP = "Определить набор";
Blockly.Msg.AdvancedSet_Definitioncollection_HELPURL = "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#zMW7q";

Blockly.Msg.AdvancedSet_Updatethesettoitsintersectionunionanddifferencewiththeset_TOOLTIP =
    "* Соберитесь, чтобы обновиться как поперечные сечения, кластерная часть, наборы зазоров*";
Blockly.Msg.AdvancedSet_Updatethesettoitsintersectionunionanddifferencewiththeset_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#QTyDW";

Blockly.Msg.AdvancedSet_CollectionAdd_TOOLTIP = "Группа Добавить";
Blockly.Msg.AdvancedSet_CollectionAdd_HELPURL = "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#dS4gq";

Blockly.Msg.AdvancedSet_Asetisasubsetorsupersetofaset_TOOLTIP = "Сбор в коллекцию подмножеств, супермножественностей.";
Blockly.Msg.AdvancedSet_Asetisasubsetorsupersetofaset_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#AWIJf";

Blockly.Msg.AdvancedSet_Taketheintersectionunionanddifferenceoftwosets_TOOLTIP = "Возьмите два набора пересечений, один набор, одну коллекцию, один сегмент.";
Blockly.Msg.AdvancedSet_Taketheintersectionunionanddifferenceoftwosets_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#yxcRy";

Blockly.Msg.AdvancedSet_Returnthelengthofthecollection_TOOLTIP = "Возвращает длину коллекции";
Blockly.Msg.AdvancedSet_Returnthelengthofthecollection_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#g5IGI";

Blockly.Msg.AdvancedSet_Returnrandomitemsandremovethemfromtheset_TOOLTIP = "Верните случайные предметы и удалите их из коллекции";
Blockly.Msg.AdvancedSet_Returnrandomitemsandremovethemfromtheset_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#jaLfQ";

// 高级-字典,AdvancedDictionary
// Blockly.Msg.AdvancedDictionary__TOOLTIP="";
// Blockly.Msg.AdvancedDictionary__HELPURL="";

Blockly.Msg.AdvancedDictionary_Initializethedictionaryandcreateadictionarywithanynumberofitems_TOOLTIP =
    "Инициализируйте словарь, чтобы создать словарь с любым количеством предметов.";
Blockly.Msg.AdvancedDictionary_Initializethedictionaryandcreateadictionarywithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#O8SyM";

Blockly.Msg.AdvancedDictionary_Initializethedictionary_TOOLTIP = "создать словарь";
Blockly.Msg.AdvancedDictionary_Initializethedictionary_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#B4r0m";

Blockly.Msg.AdvancedDictionary_DefinitionDictionary_TOOLTIP = "Определить словарь";
Blockly.Msg.AdvancedDictionary_DefinitionDictionary_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#zMW7q";

Blockly.Msg.AdvancedDictionary_Addkeyvaluestodictionary_TOOLTIP = "Добавление ключевых значений в словарь";
Blockly.Msg.AdvancedDictionary_Addkeyvaluestodictionary_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#QTyDW";

Blockly.Msg.AdvancedDictionary_Returnthevalueofthedictionarykey_TOOLTIP = "Возвращает значение словарного ключа";
Blockly.Msg.AdvancedDictionary_Returnthevalueofthedictionarykey_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#dS4gq";

Blockly.Msg.AdvancedDictionary_Returndictionarylength_TOOLTIP = "Возврат словаря длины";
Blockly.Msg.AdvancedDictionary_Returndictionarylength_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#AWIJf";

Blockly.Msg.AdvancedDictionary_Dictionarycontainskeys_TOOLTIP = "Словарь содержит ключи";
Blockly.Msg.AdvancedDictionary_Dictionarycontainskeys_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#yxcRy";

Blockly.Msg.AdvancedDictionary_Listofdictionarykeysandvalues_TOOLTIP = "Список словарных ключей, значений";
Blockly.Msg.AdvancedDictionary_Listofdictionarykeysandvalues_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#g5IGI";

// I2C
// Blockly.Msg.I2C__TOOLTIP="";
// Blockly.Msg.I2C__HELPURL="";

Blockly.Msg.I2C_HardwareI2Cinitialization_TOOLTIP = "Настроить аппаратный I²C";
Blockly.Msg.I2C_HardwareI2Cinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#kc9sm";

Blockly.Msg.I2C_HardwareI2Cdatawriting_TOOLTIP = "Аппаратный I2C Запись данных";
Blockly.Msg.I2C_HardwareI2Cdatawriting_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#J01g1";

Blockly.Msg.I2C_HardwareI2Cdatareading_TOOLTIP = "Аппаратный I2C Читать данные";
Blockly.Msg.I2C_HardwareI2Cdatareading_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#glp5e";

Blockly.Msg.I2C_HardwareI2Cscanresults_TOOLTIP = "Аппаратный I2C результат поиска";
Blockly.Msg.I2C_HardwareI2Cscanresults_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#ZgzyN";

Blockly.Msg.I2C_SoftwareI2Cinitialization_TOOLTIP = "Настроить программный I²C";
Blockly.Msg.I2C_SoftwareI2Cinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#cDtFc";

Blockly.Msg.I2C_SoftwareI2CWritingData_TOOLTIP = "Программный I2C Запись данных";
Blockly.Msg.I2C_SoftwareI2CWritingData_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#RpL2L";

Blockly.Msg.I2C_SoftwareI2Cdatareading_TOOLTIP = "Программный I2C Читать данные";
Blockly.Msg.I2C_SoftwareI2Cdatareading_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#A2z3f";

Blockly.Msg.I2C_SoftwareI2Cscanresults_TOOLTIP = "Программный I2C результат поиска";
Blockly.Msg.I2C_SoftwareI2Cscanresults_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#YmMh2";

// SPI
// Blockly.Msg.SPI__TOOLTIP="";
// Blockly.Msg.SPI__HELPURL="";

Blockly.Msg.SPI_HardwareSPIinitialization_TOOLTIP = "Настроить аппаратный SPI";
Blockly.Msg.SPI_HardwareSPIinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#A9nCZ";

Blockly.Msg.SPI_HardwareSPIinitializationParams_TOOLTIP = "Аппаратные средства SPI инициализировали параметры ремня";
Blockly.Msg.SPI_HardwareSPIinitializationParams_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#A9nCZ";

// Blockly.Msg.SPI_HardwareSPIreadsdata_TOOLTIP = "硬件SPI读取数据";
Blockly.Msg.SPI_HardwareSPIreadsdata_TOOLTIP = "Читайте указанное количество байтов от аппаратного SPI";
Blockly.Msg.SPI_HardwareSPIreadsdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#sSWjy";

// Blockly.Msg.SPI_HardwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "硬件SPI读取数据同时输出";
Blockly.Msg.SPI_HardwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "Считывать байты заданных величин и выводить заданные значения из аппаратного SPI";
Blockly.Msg.SPI_HardwareSPIreadsdataandoutputsitsimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#sSWjy";

Blockly.Msg.SPI_SPIcreatesbuffer_TOOLTIP = "SPI создать буфер";
Blockly.Msg.SPI_SPIcreatesbuffer_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#OJZC5";

// Blockly.Msg.SPI_HardwareSPIreadstobuffer_TOOLTIP = "硬件SPI读取到缓冲区";
Blockly.Msg.SPI_HardwareSPIreadstobuffer_TOOLTIP = "Прочитайте данные с аппаратного SPI и сохраните их в указанной буферной зоне";
Blockly.Msg.SPI_HardwareSPIreadstobuffer_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#nVug7";

// Blockly.Msg.SPI_HardwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP = "硬件SPI读取到缓冲区同时输出";
Blockly.Msg.SPI_HardwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP =
    "Прочитайте данные из аппаратного SPI и сохраните их в указанной буферной зоне, а также выведите указанное значение";
Blockly.Msg.SPI_HardwareSPIreadsfrombufferandoutputssimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#nVug7";

Blockly.Msg.SPI_HardwareSPIwritesdata_TOOLTIP = "Записывайте данные в HardSPI";
Blockly.Msg.SPI_HardwareSPIwritesdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#uxpM1";

Blockly.Msg.SPI_HardwareSPIwritesdataandreadsittothebufferatthesametime_TOOLTIP =
    "Записывайте данные в аппаратный SPI и храните данные чтения в указанную буферную зону";
Blockly.Msg.SPI_HardwareSPIwritesdataandreadsittothebufferatthesametime_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#h1RyA";

// Blockly.Msg.SPI_SoftwareSPIinitialization_TOOLTIP = "软件SPI初始化";
Blockly.Msg.SPI_SoftwareSPIinitialization_TOOLTIP = "Программное обеспечение инициализации SPI интерфейс";
Blockly.Msg.SPI_SoftwareSPIinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#qZtUm";

// Blockly.Msg.SPI_SoftwareSPIinitializationParams_TOOLTIP = "软件SPI初始化带参数";
Blockly.Msg.SPI_SoftwareSPIinitializationParams_TOOLTIP = "Инициализировать программные интерфейсы SPI с параметрами";
Blockly.Msg.SPI_SoftwareSPIinitializationParams_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#qZtUm";

// Blockly.Msg.SPI_SoftwareSPIreadsdata_TOOLTIP = "软件SPI读取数据";
Blockly.Msg.SPI_SoftwareSPIreadsdata_TOOLTIP = "Читайте указанное количество байтов из программного обеспечения SPI";
Blockly.Msg.SPI_SoftwareSPIreadsdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#V9Fpo";

// Blockly.Msg.SPI_SoftwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "软件SPI读取数据同时输出";
Blockly.Msg.SPI_SoftwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "Считывать байты заданных величин из программного обеспечения SPI и выводить заданные значения";
Blockly.Msg.SPI_SoftwareSPIreadsdataandoutputsitsimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#V9Fpo";

Blockly.Msg.SPI_SPIcreatesbuffer2_TOOLTIP = "SPI создать буфер";
Blockly.Msg.SPI_SPIcreatesbuffer2_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#CcDuS";

// Blockly.Msg.SPI_SoftwareSPIreadsintobuffer_TOOLTIP = "软件SPI读取到缓冲区";
Blockly.Msg.SPI_SoftwareSPIreadsintobuffer_TOOLTIP = "Прочитайте данные из программного обеспечения SPI и сохраните их в указанной буферной зоне.";
Blockly.Msg.SPI_SoftwareSPIreadsintobuffer_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#zPKRe";

// Blockly.Msg.SPI_SoftwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP = "软件SPI读取到缓冲区同时输出";
Blockly.Msg.SPI_SoftwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP =
    "Прочитайте данные из программного обеспечения SPI и сохраните их в указанном буфере, а затем выведите указанное значение.";
Blockly.Msg.SPI_SoftwareSPIreadsfrombufferandoutputssimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#zPKRe";

Blockly.Msg.SPI_SoftwareSPIwritesdata_TOOLTIP = "Записывайте данные в программное обеспечение SPI";
Blockly.Msg.SPI_SoftwareSPIwritesdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#f0xz2";

// Blockly.Msg.SPI_SoftwareSPIwritesdatawhilereadingitintothebuffer_TOOLTIP = "软件SPI写入数据同时读取到缓冲区";
Blockly.Msg.SPI_SoftwareSPIwritesdatawhilereadingitintothebuffer_TOOLTIP =
    "Записывайте данные в программное обеспечение SPI и храните данные чтения в указанный буфер";
Blockly.Msg.SPI_SoftwareSPIwritesdatawhilereadingitintothebuffer_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#k84uJ";

// --------------------------------------------【结束】----------------------------------------------------------

/**
 *原生start
 */
Blockly.Msg.TEXT_IS_NUMBER_HELPURL = "";
Blockly.Msg.TEXT_IS_NUMBER_TOOLTIP = "";
Blockly.Msg.TEXT_IS_NUMBER_MESSAGE0 = "%1 %2";

Blockly.Msg.TEXT_IS_DIGIT = "Это число";
Blockly.Msg.TEXT_IS_ALPHA = "Это письмо";
Blockly.Msg.TEXT_IS_ALNUM = "Это комбинация цифр и букв.";

Blockly.Msg.TEXT_LIST_START = "Инициированный список [Т]";
Blockly.Msg.TEXT_LIST_END = "]";
Blockly.Msg.TEXT_TUPLE_START = "Инициирование байтов ()";
Blockly.Msg.TEXT_TUPLE_END = ")";
Blockly.Msg.TEXT_DICT_START = "Словарь инициализации {";
Blockly.Msg.TEXT_DICT_END = "}";
Blockly.Msg.TEXT_SET_START = "Инициировать сбор {";
Blockly.Msg.TEXT_SET_END = "}";
Blockly.Msg.TEXT_SET_HELPURL = "";
Blockly.Msg.ADD_COMMENT = "Добавить комментарий";
Blockly.Msg.CHANGE_VALUE_TITLE = "Измените значение:";
Blockly.Msg.CLEAN_UP = "Убрать блоки";
Blockly.Msg.COLLAPSE_ALL = "Свернуть блоки";
Blockly.Msg.COLLAPSE_BLOCK = "Свернуть блок";
Blockly.Msg.COLOUR_BLEND_COLOUR1 = "цвет 1";
Blockly.Msg.COLOUR_BLEND_COLOUR2 = "цвет 2";
Blockly.Msg.COLOUR_BLEND_HELPURL = "http://meyerweb.com/eric/tools/color-blend/"; // untranslated
Blockly.Msg.COLOUR_BLEND_RATIO = "доля цвета 1";
Blockly.Msg.COLOUR_BLEND_TITLE = "смешать";
Blockly.Msg.COLOUR_BLEND_TOOLTIP = "Смешивает два цвета в заданном соотношении (0.0 - 1.0).";
Blockly.Msg.COLOUR_PICKER_HELPURL = "";
Blockly.Msg.COLOUR_PICKER_TOOLTIP = "Выберите цвет из палитры.";
Blockly.Msg.COLOUR_RANDOM_HELPURL = "http://randomcolour.com"; // untranslated
Blockly.Msg.COLOUR_RANDOM_TITLE = "случайный цвет";
Blockly.Msg.COLOUR_RANDOM_TOOLTIP = "Выбирает цвет случайным образом.";
Blockly.Msg.COLOUR_RGB_BLUE = "синего";
Blockly.Msg.COLOUR_RGB_GREEN = "зелёного";
Blockly.Msg.COLOUR_RGB_HELPURL = "http://www.december.com/html/spec/colorper.html"; // untranslated
Blockly.Msg.COLOUR_RGB_RED = "красного";
Blockly.Msg.COLOUR_RGB_TITLE = "цвет из";
Blockly.Msg.COLOUR_RGB_TOOLTIP = "Создаёт цвет с указанной пропорцией  красного, зеленого и синего.  Все значения должны быть между 0 и 100.";
// Blockly.Msg.CONTROLS_FLOW_STATEMENTS_HELPURL = "https://github.com/google/blockly/wiki/Loops#loop-termination-blocks"; // untranslated
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_OPERATOR_BREAK = "выйти из цикла";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_OPERATOR_CONTINUE = "перейти к следующему шагу цикла";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_TOOLTIP_BREAK = "Прерывает этот цикл.";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_TOOLTIP_CONTINUE = "Пропускает остаток цикла и переходит к следующему шагу.";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_WARNING = "Предупреждение: этот блок может использоваться только внутри цикла.";
// Blockly.Msg.CONTROLS_FOREACH_HELPURL = "https://github.com/google/blockly/wiki/Loops#for-each"; // untranslated
// Blockly.Msg.CONTROLS_FOREACH_TITLE = "для каждого элемента %1 в списке %2";
// Blockly.Msg.CONTROLS_FOREACH_TOOLTIP = "Для каждого элемента в списке, присваивает переменной '%1' значение элемента  и выполняет указанные  команды.";
// Blockly.Msg.CONTROLS_FOR_HELPURL = "https://github.com/google/blockly/wiki/Loops#count-with"; // untranslated
// Blockly.Msg.CONTROLS_FOR_TITLE = "цикл по %1 от %2 до %3 с шагом %4";
// Blockly.Msg.CONTROLS_FOR_TOOLTIP = "Присваивает переменной '%1' значения от начального до конечного с заданным шагом и выполняет указанные команды.";
Blockly.Msg.CONTROLS_IF_ELSEIF_TOOLTIP = "Добавляет условие к блоку \"если\"";
Blockly.Msg.CONTROLS_IF_ELSE_TOOLTIP = "Добавить заключительный подблок для случая, когда все условия ложны.";
// Blockly.Msg.CONTROLS_IF_HELPURL = "https://github.com/google/blockly/wiki/IfElse"; // untranslated
Blockly.Msg.TRY_EXCEPT_HELPURL = "";
Blockly.Msg.CONTROLS_IF_IF_TOOLTIP = "Добавьте, удалите, переставьте фрагменты для переделки блока \"если\".";
Blockly.Msg.CONTROLS_IF_MSG_ELSE = "иначе";

Blockly.Msg.CONTROLS_IF_MSG_ELSEIF = "иначе если";

Blockly.Msg.TRY_EXCEPT_FINALLY = "finally";
Blockly.Msg.TRY_EXCEPT_FINALLY_TOOLTIP = "";
Blockly.Msg.TRY_EXCEPT_EXCEPT = "except";
Blockly.Msg.TRY_EXCEPT_EXCEPT_TOOLTIP = "";
Blockly.Msg.TRY_EXCEPT_TRY = "try";
Blockly.Msg.TRY_EXCEPT_TRY_TOOLTIP = "";

Blockly.Msg.CONTROLS_IF_MSG_IF = "если";
Blockly.Msg.CONTROLS_IF_TOOLTIP_1 = "Если условие истинно, выполняет команды.";
Blockly.Msg.CONTROLS_IF_TOOLTIP_2 = "Если условие истинно, выполняет первый блок команд. Иначе выполняется второй блок команд.";
Blockly.Msg.CONTROLS_IF_TOOLTIP_3 =
    "Если первое условие истинно, то выполняет первый блок команд. Иначе, если второе условие истинно, выполняет второй блок команд.";
Blockly.Msg.CONTROLS_IF_TOOLTIP_4 =
    "Если первое условие истинно, то выполняет первый блок команд.  В противном случае, если второе условие истинно, выполняет второй блок команд.  Если ни одно из условий не истинно, выполняет последний блок команд.";
Blockly.Msg.CONTROLS_REPEAT_FOREVER = "Повторять";
Blockly.Msg.CONTROLS_REPEAT_FOREVER_TOOLTIP = "Некоторые заявления были выполнены.";
Blockly.Msg.CONTROLS_REPEAT_HELPURL = "";
Blockly.Msg.CONTROLS_REPEAT_INPUT_DO = "выполнить";
Blockly.Msg.CONTROLS_REPEAT_TITLE = "повторить %1 раз";
Blockly.Msg.CONTROLS_REPEAT_TOOLTIP = "Выполняет некоторые команды несколько раз.";
Blockly.Msg.CONTROLS_WHILEUNTIL_HELPURL = "https://github.com/google/blockly/wiki/Loops#repeat"; // untranslated
Blockly.Msg.CONTROLS_WHILEUNTIL_OPERATOR_UNTIL = "повторять, пока не";
Blockly.Msg.CONTROLS_WHILEUNTIL_OPERATOR_WHILE = "повторять, пока";
Blockly.Msg.CONTROLS_WHILEUNTIL_TOOLTIP_UNTIL = "Пока значение ложно, выполняет команды";
Blockly.Msg.CONTROLS_WHILEUNTIL_TOOLTIP_WHILE = "Пока значение истинно, выполняет команды.";
Blockly.Msg.DELETE_ALL_BLOCKS = "Удалить все блоки (%1)?";
Blockly.Msg.DELETE_BLOCK = "Удалить блок";
Blockly.Msg.DELETE_VARIABLE = "Удалить переменную '%1'";
Blockly.Msg.DELETE_VARIABLE_CONFIRMATION = "Удалить %1 использований переменной '%2'?";
Blockly.Msg.DELETE_X_BLOCKS = "Удалить блок"; //"删除 %1 块";
Blockly.Msg.DISABLE_BLOCK = "Отключить блок";
Blockly.Msg.DUPLICATE_BLOCK = "Дублировать";
Blockly.Msg.ENABLE_BLOCK = "Включить блок";
Blockly.Msg.EXPAND_ALL = "Развернуть блоки";
Blockly.Msg.EXPAND_BLOCK = "Развернуть блок";
Blockly.Msg.EXTERNAL_INPUTS = "Вставки снаружи";
Blockly.Msg.HELP = "Справка";
Blockly.Msg.INLINE_INPUTS = "Вставки внутри";
Blockly.Msg.LISTS_CREATE_EMPTY_HELPURL = "https://github.com/google/blockly/wiki/Lists#create-empty-list";
Blockly.Msg.LISTS_CREATE_EMPTY_TITLE = "создать пустой список";
Blockly.Msg.TUPLE_CREATE_EMPTY_TITLE = "Создайте пустую сессию";
Blockly.Msg.DICT_CREATE_EMPTY_TITLE = "Создайте пустой словарь";
Blockly.Msg.SET_CREATE_EMPTY_TITLE = "Создавать пустые коллекции";
Blockly.Msg.LISTS_CREATE_EMPTY_TOOLTIP = "Возвращает список длины 0, не содержащий данных";
Blockly.Msg.LISTS_CREATE_WITH_CONTAINER_TITLE_ADD = "список";
Blockly.Msg.TUPLE_CREATE_WITH_CONTAINER_TITLE_ADD = "Кортежи";
Blockly.Msg.DICT_CREATE_WITH_CONTAINER_TITLE_ADD = "Словари";
Blockly.Msg.SET_CREATE_WITH_CONTAINER_TITLE_ADD = "Множества";
Blockly.Msg.LISTS_CREATE_WITH_CONTAINER_TOOLTIP = "Добавьте, удалите, переставьте элементы для переделки блока списка.";
Blockly.Msg.TUPLE_CREATE_WITH_CONTAINER_TOOLTIP = "Добавить, удалить или переставить разделы, чтобы перенастроить блок.";
Blockly.Msg.DICT_CREATE_WITH_CONTAINER_TOOLTIP = "Добавить, удалить или переставить разделы, чтобы перенастроить словарь.";
Blockly.Msg.SET_CREATE_WITH_CONTAINER_TOOLTIP = "Добавить, удалить или переставить секции, чтобы перенастроить этот блок сборки.";
// Blockly.Msg.LISTS_CREATE_WITH_HELPURL = "https://github.com/google/blockly/wiki/Lists#create-list-with";
/* Blockly.Msg.LISTS_CREATE_WITH_INPUT_WITH = "создать список из"; */
Blockly.Msg.LISTS_CREATE_WITH_INPUT_WITH = "создать список из";
Blockly.Msg.TUPLE_CREATE_WITH_INPUT_WITH = "создать кортеж";
Blockly.Msg.DICT_CREATE_WITH_INPUT_WITH = "создать словарь";
Blockly.Msg.SET_CREATE_WITH_INPUT_WITH = "создать множество";
Blockly.Msg.LISTS_CREATE_WITH_ITEM_TOOLTIP = "Добавляет элемент к списку.";
Blockly.Msg.TUPLE_CREATE_WITH_ITEM_TOOLTIP = "Добавляет элемент в группу блоков.";
Blockly.Msg.DICT_CREATE_WITH_ITEM_TOOLTIP = "Добавляет в словарь пункт.";
Blockly.Msg.SET_CREATE_WITH_ITEM_TOOLTIP = "Добавляет в бассейне предмет.";
Blockly.Msg.LISTS_CREATE_WITH_TOOLTIP = "Создаёт список с любым числом элементов.";
Blockly.Msg.LISTS_GET_INDEX_FIRST = "первый";
// Blockly.Msg.LISTS_GET_INDEX_FROM_END = "№ с конца";
Blockly.Msg.LISTS_GET_INDEX_FROM_END = "№ с конца";
// Blockly.Msg.LISTS_GET_INDEX_FROM_START = "#";
Blockly.Msg.LISTS_GET_INDEX_FROM_START = "№";
Blockly.Msg.LISTS_GET_INDEX_GET = "взять";
Blockly.Msg.LISTS_GET_INDEX_GET_REMOVE = "взять и удалить";
Blockly.Msg.LISTS_GET_INDEX_LAST = "последний";
Blockly.Msg.LISTS_GET_INDEX_RANDOM = "произвольный";
Blockly.Msg.LISTS_GET_INDEX_REMOVE = "удалить";

Blockly.Msg.LISTS_POP_HELPURL = "";
Blockly.Msg.LISTS_POP_TOOLTIP = "";
Blockly.Msg.LISTS_POP_MESSAGE0 = "В списке %1 Удалить %2 элемент";

Blockly.Msg.LISTS_GET_INDEX_TAIL = "";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_FIRST = "Возвращает первый элемент списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_FROM = "Возвращает элемент в указанной позиции списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_LAST = "Возвращает последний элемент списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_RANDOM = "Возвращает случайный элемент списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_FIRST = "Удаляет и возвращает первый элемент списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_FROM = "Удаляет и возвращает элемент в указанной позиции списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_LAST = "Удаляет и возвращает последний элемент списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_RANDOM = "Удаляет и возвращает случайный элемент списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_FIRST = "Удаляет первый элемент списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_FROM = "Удаляет элемент в указанной позиции списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_LAST = "Удаляет последний элемент списка.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_RANDOM = "Удаляет случайный элемент списка.";
Blockly.Msg.LISTS_GET_SUBLIST_END_FROM_END = "по № с конца";
Blockly.Msg.LISTS_GET_SUBLIST_END_FROM_START = "по №";
Blockly.Msg.LISTS_GET_SUBLIST_END_LAST = "по последний";
Blockly.Msg.LISTS_GET_SUBLIST_HELPURL = "https://github.com/google/blockly/wiki/Lists#getting-a-sublist"; // untranslated
Blockly.Msg.LISTS_GET_SUBLIST_START_FIRST = "взять подсписок с первого";
Blockly.Msg.LISTS_GET_SUBLIST_START_FROM_END = "взять подсписок с № с конца";
Blockly.Msg.LISTS_GET_SUBLIST_START_FROM_START = "взять подсписок с №";
Blockly.Msg.LISTS_GET_SUBLIST_TAIL = "";
Blockly.Msg.LISTS_GET_SUBLIST_TOOLTIP = "Создаёт копию указанной части списка.";
Blockly.Msg.LISTS_INDEX_FROM_END_TOOLTIP = "%1 - последний элемент.";
Blockly.Msg.LISTS_INDEX_FROM_START_TOOLTIP = "%1 - первый элемент.";
Blockly.Msg.LISTS_INDEX_OF_FIRST = "найти первое вхождение элемента";
Blockly.Msg.LISTS_INDEX_OF_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rB6oZ"; // untranslated
Blockly.Msg.LISTS_INDEX_OF_LAST = "найти последнее вхождение элемента";
/* Blockly.Msg.LISTS_INDEX_OF_TOOLTIP = "Возвращает номер позиции первого/последнего вхождения элемента в списке. Возвращает %1, если элемент не найден."; */
Blockly.Msg.LISTS_INDEX_OF_TOOLTIP = "Возвращает значение индекса первого/последнего пункта в списке. Если элемент не найден, возвращает 0";
Blockly.Msg.LISTS_INLIST = "в списке";
Blockly.Msg.LISTS_ISEMPTY_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#Tax86"; // untranslated
Blockly.Msg.LISTS_ISEMPTY_TITLE = "%1 пуст";
Blockly.Msg.LISTS_ISEMPTY_TOOLTIP = "Возвращает значение истина, если список пуст.";
Blockly.Msg.LISTS_LENGTH_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dWrNc"; // untranslated
Blockly.Msg.LISTS_LENGTH_TITLE = "длина %1";
Blockly.Msg.LISTS_LENGTH_TOOLTIP = "Возвращает длину списка.";
Blockly.Msg.LISTS_REPEAT_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#AtFvc"; // untranslated
/* Blockly.Msg.LISTS_REPEAT_TITLE = "создать список из элемента %1, повторяющегося %2 раз"; */
Blockly.Msg.LISTS_REPEAT_TITLE = "создать список из элемента %1, повторяющегося %2 раз";
Blockly.Msg.LISTS_REPEAT_TOOLTIP = "Создаёт список, состоящий из заданного числа копий элемента.";
Blockly.Msg.LISTS_SET_INDEX_HELPURL = "https://github.com/google/blockly/wiki/Lists#in-list--set"; // untranslated
Blockly.Msg.LISTS_SET_INDEX_INPUT_TO = "=";
Blockly.Msg.LISTS_SET_INDEX_INSERT = "вставить в";
Blockly.Msg.LISTS_SET_INDEX_SET = "присвоить";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_FIRST = "Вставляет элемент в начало списка.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_FROM = "Вставляет элемент в указанной позиции списка.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_LAST = "Добавляет элемент в конец списка.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_RANDOM = "Вставляет элемент в случайное место в списке.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_FIRST = "Присваивает значение первому элементу списка.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_FROM = "Присваивает значение элементу в указанной позиции списка.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_LAST = "Присваивает значение последнему элементу списка.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_RANDOM = "Присваивает значение случайному элементу списка.";
Blockly.Msg.LISTS_SORT_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rwcOW";
Blockly.Msg.LISTS_SORT_ORDER_ASCENDING = "по возрастанию";
Blockly.Msg.LISTS_SORT_ORDER_DESCENDING = "по убыванию";
Blockly.Msg.LISTS_SORT_TITLE = "сортировать %1 %2 %3";
Blockly.Msg.LISTS_SORT_TOOLTIP = "Сортировать копию списка.";
Blockly.Msg.LISTS_SORT_TYPE_IGNORECASE = "по алфавиту, без учёта регистра";
Blockly.Msg.LISTS_SORT_TYPE_NUMERIC = "числовая";
Blockly.Msg.LISTS_SORT_TYPE_TEXT = "по алфавиту";
Blockly.Msg.LISTS_SPLIT_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#P9qSg";
Blockly.Msg.LISTS_SPLIT_LIST_FROM_TEXT = "сделать список из текста";
Blockly.Msg.LISTS_SPLIT_TEXT_FROM_LIST = "собрать текст из списка";
Blockly.Msg.LISTS_SPLIT_TOOLTIP_JOIN = "Соединяет список текстов в один текст с разделителями.";
Blockly.Msg.LISTS_SPLIT_TOOLTIP_SPLIT = "Разбивает текст в список текстов, по разделителям.";
Blockly.Msg.LISTS_SPLIT_WITH_DELIMITER = "с разделителем";
Blockly.Msg.LOGIC_BOOLEAN_FALSE = "ложь";
// Blockly.Msg.LOGIC_BOOLEAN_HELPURL = "https://github.com/google/blockly/wiki/Logic#values"; // untranslated
Blockly.Msg.LOGIC_BOOLEAN_TOOLTIP = "Возвращает значение истина или ложь.";
Blockly.Msg.LOGIC_BOOLEAN_TRUE = "истина";
// Blockly.Msg.LOGIC_COMPARE_HELPURL = "";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_EQ = "Возвращает положительное значение, если вводы равны.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_GT = "Возвращает значение истина, если первая вставка больше второй.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_GTE = "Возвращает значение истина, если первая вставка больше или равна  второй.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_LT = "Возвращает положительное значение, если первый ввод меньше второго.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_LTE = "Возвращает значение истина, если первая вставка меньше или равна  второй.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_NEQ = "Возвращает положительное значение, если вводы не равны.";
// Blockly.Msg.LOGIC_NEGATE_HELPURL = "https://github.com/google/blockly/wiki/Logic#not";
Blockly.Msg.LOGIC_NEGATE_TITLE = "не %1";
Blockly.Msg.LOGIC_NEGATE_TOOLTIP = "Возвращает значение истина, если вставка ложна. Возвращает значение ложь, если вставка истинна.";
Blockly.Msg.LOGIC_NULL = "ничто";
// Blockly.Msg.LOGIC_NULL_HELPURL = "https://en.wikipedia.org/wiki/Nullable_type"; // untranslated
Blockly.Msg.LOGIC_NULL_TOOLTIP = "Возвращает ничто.";
Blockly.Msg.LOGIC_OPERATION_AND = "и";
// Blockly.Msg.LOGIC_OPERATION_HELPURL = "https://github.com/google/blockly/wiki/Logic#logical-operations"; // untranslated
Blockly.Msg.LOGIC_OPERATION_OR = "или";
Blockly.Msg.LOGIC_OPERATION_TOOLTIP_AND = "Возвращает значение истина, если обе вставки истинны.";
Blockly.Msg.LOGIC_OPERATION_TOOLTIP_OR = "Возвращает значение истина, если хотя бы одна из вставок истинна.";
Blockly.Msg.LOGIC_TERNARY_CONDITION = "выбрать по";
// Blockly.Msg.LOGIC_TERNARY_HELPURL = "";
Blockly.Msg.LOGIC_TERNARY_IF_FALSE = "если ложь";
Blockly.Msg.LOGIC_TERNARY_IF_TRUE = "если истина";
Blockly.Msg.LOGIC_TERNARY_TOOLTIP =
    "Проверяет условие выбора. Если условие истинно, возвращает первое значение, в противном случае возвращает второе значение.";
Blockly.Msg.MATH_ADDITION_SYMBOL = "+"; // untranslated
// Blockly.Msg.MATH_ARITHMETIC_HELPURL = "";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_ADD = "Возвращает сумму двух чисел.";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_DIVIDE = "Возвращает частное от деления первого числа на второе.";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_MINUS = "Возвращает разность двух чисел.";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_MULTIPLY = "Возвращает произведение двух чисел.";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_POWER = "Возвращает первое число, возведённое в степень второго числа.";
// Blockly.Msg.MATH_CHANGE_HELPURL = "";
Blockly.Msg.MATH_CHANGE_TITLE = "увеличить %1 на %2";
Blockly.Msg.MATH_CHANGE_TOOLTIP = "Добавляет число к переменной '%1'.";
// Blockly.Msg.MATH_CONSTANT_HELPURL = "";
Blockly.Msg.MATH_CONSTANT_TOOLTIP =
    "Возвращает одну из распространённых  констант: π (3.141...), e (2.718...), φ (1.618...), sqrt(2) (1.414...), sqrt(½) (0.707...) или ∞ (бесконечность).";
// Blockly.Msg.MATH_CONSTRAIN_HELPURL = "https://en.wikipedia.org/wiki/Clamping_%28graphics%29"; // untranslated
Blockly.Msg.MATH_CONSTRAIN_TITLE = "ограничить %1 снизу %2 сверху %3";
Blockly.Msg.MATH_CONSTRAIN_TOOLTIP = "Ограничивает число нижней и верхней границами (включительно).";
Blockly.Msg.MATH_CONVERT_HELPURL = "";
Blockly.Msg.MATH_CONVERT_MESSAGE0 = "%1 %2";
Blockly.Msg.MATH_CONVERT_TOOLTIP = "Силовая конверсия типа данных";
Blockly.Msg.MATH_DIVISION_CONSULT_HELPURL = "";
Blockly.Msg.MATH_DIVISION_CONSULT_TITLE = "%1 ÷ %2 Целая часть бизнеса";
Blockly.Msg.MATH_DIVISION_CONSULT_TOOLTIP = "";
Blockly.Msg.MATH_DIVISION_SYMBOL = "÷"; // untranslated
Blockly.Msg.MATH_IS_DIVISIBLE_BY = "делится на";
Blockly.Msg.MATH_IS_EVEN = "чётное";
Blockly.Msg.MATH_IS_NEGATIVE = "отрицательное";
Blockly.Msg.MATH_IS_ODD = "нечётное";
Blockly.Msg.MATH_IS_POSITIVE = "положительное";
Blockly.Msg.MATH_IS_PRIME = "простое";
Blockly.Msg.MATH_IS_TOOLTIP = "Проверяет, является ли число чётным, нечётным, простым, целым, положительным, отрицательным или оно кратно определённому числу.  Возвращает значение истина или ложь.";
Blockly.Msg.MATH_IS_WHOLE = "целое";
// Blockly.Msg.MATH_MODULO_HELPURL = "";
Blockly.Msg.MATH_MODULO_TITLE = "остаток от %1 : %2";
Blockly.Msg.MATH_MODULO_TOOLTIP = "Возвращает остаток от деления двух чисел.";
Blockly.Msg.MATH_MULTIPLICATION_SYMBOL = "×"; // untranslated
Blockly.Msg.MATH_NUMBER_BITS_OPS_HELPURL = "";
Blockly.Msg.MATH_NUMBER_BITS_OPS_MESSAGE0 = "%1 %2 %3";
Blockly.Msg.MATH_NUMBER_BITS_OPS_TOOLTIP = "Укусить числами";
Blockly.Msg.MATH_NUMBER_HELPURL = "";
Blockly.Msg.MATH_NUMBER_TOOLTIP = "Число.";
// Blockly.Msg.MATH_ONLIST_HELPURL = ""; // untranslated
Blockly.Msg.MATH_ONLIST_OPERATOR_AVERAGE = "среднее арифметическое списка";
Blockly.Msg.MATH_ONLIST_OPERATOR_MAX = "наибольшее в списке";
Blockly.Msg.MATH_ONLIST_OPERATOR_MEDIAN = "медиана списка";
Blockly.Msg.MATH_ONLIST_OPERATOR_MIN = "наименьшее в списке";
Blockly.Msg.MATH_ONLIST_OPERATOR_MODE = "моды списка";
Blockly.Msg.MATH_ONLIST_OPERATOR_RANDOM = "случайный элемент списка";
Blockly.Msg.MATH_ONLIST_OPERATOR_STD_DEV = "стандартное отклонение списка";
Blockly.Msg.MATH_ONLIST_OPERATOR_SUM = "сумма списка";
Blockly.Msg.MATH_ONLIST_TOOLTIP_AVERAGE = "Возвращает среднее арифметическое списка.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MAX = "Возвращает наибольшее число списка.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MEDIAN = "Возвращает медиану списка.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MIN = "Возвращает наименьшее число списка.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MODE = "Возвращает список наиболее часто встречающихся элементов списка.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_RANDOM = "Возвращает случайный элемент списка.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_STD_DEV = "Возвращает стандартное отклонение списка.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_SUM = "Возвращает сумму всех чисел в списке.";
Blockly.Msg.MATH_POWER_SYMBOL = "**"; // untranslated
Blockly.Msg.MATH_RANDOM_SEED_HELPURL = "";
Blockly.Msg.MATH_RANDOM_SEED_TITLE = "Инициализация генератора случайных чисел %1 ";
Blockly.Msg.MATH_RANDOM_SEED_TOOLTIP = "Инициирует случайное количество семян.";
// Blockly.Msg.MATH_RANDOM_FLOAT_HELPURL = "";
Blockly.Msg.MATH_RANDOM_FLOAT_TITLE_RANDOM = "случайное число от 0 (включительно) до 1";
Blockly.Msg.MATH_RANDOM_FLOAT_TOOLTIP = "Возвращает случайное число от 0.0 (включительно) до 1.0.";
// Blockly.Msg.MATH_RANDOM_INT_HELPURL = "";
Blockly.Msg.MATH_RANDOM_INT_TITLE = "случайное целое число от %1 для %2";
Blockly.Msg.MATH_RANDOM_INT_TOOLTIP = "Возвращает случайное число между двумя заданными пределами (включая и их).";
// Blockly.Msg.MATH_ROUND_HELPURL = "";
Blockly.Msg.MATH_ROUND_OPERATOR_ROUND = "округлить";
Blockly.Msg.MATH_ROUND_OPERATOR_ROUNDDOWN = "округлить к меньшему";
Blockly.Msg.MATH_ROUND_OPERATOR_ROUNDUP = "округлить к большему";
Blockly.Msg.MATH_ROUND_TOOLTIP = "Округляет число до большего или меньшего.";
// Blockly.Msg.MATH_SINGLE_HELPURL = "";
Blockly.Msg.MATH_SINGLE_OP_ABSOLUTE = "модуль";
Blockly.Msg.MATH_SINGLE_OP_ROOT = "квадратный корень";
Blockly.Msg.MATH_SINGLE_TOOLTIP_ABS = "Возвращает модуль числа";
Blockly.Msg.MATH_SINGLE_TOOLTIP_EXP = "Возвращает е в указанной степени.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_LN = "Возвращает натуральный логарифм числа.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_LOG10 = "Возвращает десятичный логарифм числа.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_NEG = "Возвращает противоположное число.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_POW10 = "Возвращает 10 в указанной степени.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_ROOT = "Возвращает квадратный корень числа.";
Blockly.Msg.MATH_SUBTRACTION_SYMBOL = "-"; // untranslated
Blockly.Msg.MATH_TRIG_ACOS = "acos"; // untranslated
Blockly.Msg.MATH_TRIG_ASIN = "asin"; // untranslated
Blockly.Msg.MATH_TRIG_ATAN = "atan"; // untranslated
Blockly.Msg.MATH_TRIG_COS = "cos"; // untranslated
// Blockly.Msg.MATH_TRIG_HELPURL = "";
Blockly.Msg.MATH_TRIG_SIN = "sin"; // untranslated
Blockly.Msg.MATH_TRIG_TAN = "tan"; // untranslated
Blockly.Msg.MATH_TRIG_TOOLTIP_ACOS = "Возвращает арккосинус (в градусах).";
Blockly.Msg.MATH_TRIG_TOOLTIP_ASIN = "Возвращает арксинус (в градусах).";
Blockly.Msg.MATH_TRIG_TOOLTIP_ATAN = "Возвращает арктангенс (в градусах)";
Blockly.Msg.MATH_TRIG_TOOLTIP_COS = "Возвращает косинус угла в градусах.";
Blockly.Msg.MATH_TRIG_TOOLTIP_SIN = "Возвращает синус угла в градусах.";
Blockly.Msg.MATH_TRIG_TOOLTIP_TAN = "Возвращает тангенс угла в градусах.";
Blockly.Msg.NEW_VARIABLE = "Создать переменную…";
Blockly.Msg.NEW_VARIABLE_TITLE = "Имя новой переменной:";
Blockly.Msg.ORDINAL_NUMBER_SUFFIX = "";
Blockly.Msg.PROCEDURES_ALLOW_STATEMENTS = "разрешить операторы";
Blockly.Msg.PROCEDURES_BEFORE_PARAMS = "с:";
Blockly.Msg.PROCEDURES_CALLNORETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_CALLNORETURN_TOOLTIP = "Исполняет определённую пользователем процедуру '%1'.";
Blockly.Msg.PROCEDURES_CALLRETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_CALLRETURN_TOOLTIP = "Исполняет определённую пользователем процедуру '%1' и возвращает вычисленное  значение.";
Blockly.Msg.PROCEDURES_CALL_BEFORE_PARAMS = "с:";
Blockly.Msg.PROCEDURES_CREATE_DO = "Создать вызов '%1'";
Blockly.Msg.PROCEDURES_DEFNORETURN_COMMENT = ""; //"描述该功能...";
Blockly.Msg.PROCEDURES_DEFNORETURN_DO = "";
// Blockly.Msg.PROCEDURES_DEFNORETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_DEFNORETURN_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#TrLE9";
Blockly.Msg.PROCEDURES_DEFNORETURN_PROCEDURE = "my_func";
Blockly.Msg.PROCEDURES_DEFNORETURN_TITLE = "чтобы";
Blockly.Msg.PROCEDURES_DEFNORETURN_TOOLTIP = "Создаёт процедуру, не возвращающую значение.";
// Blockly.Msg.PROCEDURES_DEFRETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_DEFRETURN_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#dO9Fz";
Blockly.Msg.PROCEDURES_DEFRETURN_RETURN = "вернуть";
Blockly.Msg.PROCEDURES_DEFRETURN_TOOLTIP = "Создаёт процедуру, возвращающую значение.";
Blockly.Msg.PROCEDURES_DEF_DUPLICATE_WARNING = "Предупреждение: эта функция имеет повторяющиеся параметры.";
Blockly.Msg.PROCEDURES_HIGHLIGHT_DEF = "Выделить определение процедуры";
Blockly.Msg.PROCEDURES_IFRETURN_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#iMDtA";
Blockly.Msg.PROCEDURES_IFRETURN_TOOLTIP = "Если первое значение истинно, возвращает второе значение.";
Blockly.Msg.PROCEDURES_IFRETURN_WARNING = "Предупреждение: Этот блок может использоваться только внутри определения функции.";
Blockly.Msg.PROCEDURES_MUTATORARG_TITLE = "имя параметра:";
Blockly.Msg.PROCEDURES_MUTATORARG_TOOLTIP = "Добавить входной параметр в функцию.";
Blockly.Msg.PROCEDURES_MUTATORCONTAINER_TITLE = "параметры";
Blockly.Msg.PROCEDURES_MUTATORCONTAINER_TOOLTIP = "Добавить, удалить или изменить порядок входных параметров для этой функции.";
Blockly.Msg.REDO = "Повторить";

Blockly.Msg.CONTROLS_REPEAT_TITLE1 = "Повторять";
Blockly.Msg.setup_title = "Инициализация";
Blockly.Msg.creat_function_title = "Функции";

Blockly.Msg.REMOVE_COMMENT = "Удалить комментарий";
Blockly.Msg.RENAME_VARIABLE = "Переименовать переменную…";
Blockly.Msg.RENAME_VARIABLE_TITLE = "Переименовать все переменные '%1' в:";
Blockly.Msg.TEXT_APPEND_APPENDTEXT = "добавить текст";
Blockly.Msg.TEXT_APPEND_HELPURL = "https://github.com/google/blockly/wiki/Text#text-modification"; // untranslated
/* Blockly.Msg.TEXT_APPEND_TO = "在"; */
Blockly.Msg.TEXT_APPEND_TO = "";
Blockly.Msg.TEXT_APPEND_TOOLTIP = "Добавить текст к переменной «%1».";
// Blockly.Msg.TEXT_CHANGECASE_HELPURL = "https://github.com/google/blockly/wiki/Text#adjusting-text-case"; // untranslated
Blockly.Msg.TEXT_CHANGECASE_OPERATOR_LOWERCASE = "в строчные буквы";
Blockly.Msg.TEXT_CHANGECASE_OPERATOR_TITLECASE = "в Заглавные Начальные Буквы";
Blockly.Msg.TEXT_CHANGECASE_OPERATOR_UPPERCASE = "в ЗАГЛАВНЫЕ БУКВЫ";
Blockly.Msg.TEXT_CHANGECASE_TOOLTIP = "Возвращает копию текста с ЗАГЛАВНЫМИ или строчными буквами.";
Blockly.Msg.TEXT_CHARAT_FIRST = "взять первую букву";
Blockly.Msg.TEXT_CHARAT_FROM_END = "взять букву № с конца";
Blockly.Msg.TEXT_CHARAT_FROM_START = "взять букву №";
Blockly.Msg.TEXT_CHARAT_HELPURL = "https://github.com/google/blockly/wiki/Text#extracting-text"; // untranslated
/* Blockly.Msg.TEXT_CHARAT_INPUT_INTEXT = "于文本中"; */
Blockly.Msg.TEXT_CHARAT_INPUT_INTEXT = "из текста";
Blockly.Msg.TEXT_CHARAT_LAST = "взять последнюю букву";
Blockly.Msg.TEXT_CHARAT_RANDOM = "взять случайную букву";
Blockly.Msg.TEXT_CHARAT_TAIL = "элемент";
Blockly.Msg.TEXT_CHARAT_TOOLTIP = "Возвращает букву в указанной позиции.";
Blockly.Msg.TEXT_CREATE_JOIN_ITEM_TOOLTIP = "Добавить элемент к тексту.";
Blockly.Msg.TEXT_CREATE_JOIN_TITLE_JOIN = "соединить";
Blockly.Msg.TEXT_CREATE_JOIN_TOOLTIP = "Добавьте, удалите, переставьте фрагменты для переделки текстового блока.";
Blockly.Msg.TEXT_GET_SUBSTRING_END_FROM_END = "по букву № с конца";
Blockly.Msg.TEXT_GET_SUBSTRING_END_FROM_START = "по букву №";
Blockly.Msg.TEXT_GET_SUBSTRING_END_LAST = "по последнюю букву";
// Blockly.Msg.TEXT_GET_SUBSTRING_HELPURL = "https://github.com/google/blockly/wiki/Text#extracting-a-region-of-text"; // untranslated
/* Blockly.Msg.TEXT_GET_SUBSTRING_INPUT_IN_TEXT = "в тексте"; */
Blockly.Msg.TEXT_GET_SUBSTRING_INPUT_IN_TEXT = "в тексте";
Blockly.Msg.TEXT_GET_SUBSTRING_START_FIRST = "взять подстроку с первой буквы";
Blockly.Msg.TEXT_GET_SUBSTRING_START_FROM_END = "взять подстроку с буквы № с конца";
Blockly.Msg.TEXT_GET_SUBSTRING_START_FROM_START = "взять подстроку с буквы №";
Blockly.Msg.TEXT_GET_SUBSTRING_TAIL = "";
Blockly.Msg.TEXT_GET_SUBSTRING_TOOLTIP = "Возвращает указанную часть текста.";
Blockly.Msg.TEXT_INDEXOF_HELPURL = "https://github.com/google/blockly/wiki/Text#finding-text"; // untranslated
/* Blockly.Msg.TEXT_INDEXOF_INPUT_INTEXT = "自文本"; */
Blockly.Msg.TEXT_INDEXOF_INPUT_INTEXT = "В тексте";
Blockly.Msg.TEXT_INDEXOF_OPERATOR_FIRST = "найти первое вхождение текста";
Blockly.Msg.TEXT_INDEXOF_OPERATOR_LAST = "найти последнее вхождение текста";
Blockly.Msg.TEXT_INDEXOF_TAIL = "Местоположение";
Blockly.Msg.TEXT_INDEXOF_TOOLTIP = "Возвращает номер позиции первого/последнего вхождения первого текста во  втором.  Возвращает %1, если текст не найден.";
// Blockly.Msg.TEXT_ISEMPTY_HELPURL = "https://github.com/google/blockly/wiki/Text#checking-for-empty-text"; // untranslated
Blockly.Msg.TEXT_ISEMPTY_TITLE = "%1 пуст";
Blockly.Msg.TEXT_ISEMPTY_TOOLTIP = "Возвращает значение истина, если предоставленный текст пуст.";
// Blockly.Msg.TEXT_JOIN_HELPURL = "https://github.com/google/blockly/wiki/Text#text-creation"; // untranslated
/* Blockly.Msg.TEXT_JOIN_TITLE_CREATEWITH = "создать текст из"; */
Blockly.Msg.TEXT_JOIN_TITLE_CREATEWITH = "создать текст из";
Blockly.Msg.TEXT_JOIN_TOOLTIP = "Создаёт фрагмент текста, объединяя любое число элементов";
// Blockly.Msg.TEXT_LENGTH_HELPURL = "https://github.com/google/blockly/wiki/Text#text-modification"; // untranslated
Blockly.Msg.TEXT_LENGTH_TITLE = "длина %1";
Blockly.Msg.TEXT_LENGTH_TOOLTIP = "Возвращает число символов (включая пробелы) в заданном тексте.";
Blockly.Msg.TEXT_PRINT_HELPURL = "https://github.com/google/blockly/wiki/Text#printing-text"; // untranslated
Blockly.Msg.TEXT_PRINT_TITLE = "напечатать %1";
Blockly.Msg.TEXT_PRINT_INLINE_TITLE = "Вывод %1";
Blockly.Msg.ESP32_INPUT_MESSAGE0 = "Вход %1";
Blockly.Msg.TEXT_PRINT_TOOLTIP = "Печатает текст, число или другой объект.";
Blockly.Msg.TEXT_PROMPT_HELPURL = "https://github.com/google/blockly/wiki/Text#getting-input-from-the-user"; // untranslated
Blockly.Msg.TEXT_PROMPT_TOOLTIP_NUMBER = "Запросить у пользователя число.";
Blockly.Msg.TEXT_PROMPT_TOOLTIP_TEXT = "Запросить у пользователя текст.";
Blockly.Msg.TEXT_PROMPT_TYPE_NUMBER = "запросить число с подсказкой";
Blockly.Msg.TEXT_PROMPT_TYPE_TEXT = "запросить текст с подсказкой";
// Blockly.Msg.TEXT_TEXT_HELPURL = "";
Blockly.Msg.TEXT_TEXT_TOOLTIP = "Буква, слово или строка текста.";
// Blockly.Msg.TEXT_TRIM_HELPURL = "https://github.com/google/blockly/wiki/Text#trimming-removing-spaces"; // untranslated
Blockly.Msg.TEXT_TRIM_OPERATOR_BOTH = "обрезать пробелы с двух сторон";
Blockly.Msg.TEXT_TRIM_OPERATOR_LEFT = "обрезать пробелы слева";
Blockly.Msg.TEXT_TRIM_OPERATOR_RIGHT = "обрезать пробелы справа";
Blockly.Msg.TEXT_TRIM_TOOLTIP = "Возвращает копию текста с пробелами, удалёнными с одного или обоих концов.";
Blockly.Msg.TODAY = "Сегодня";
Blockly.Msg.UNDO = "Отменить";
Blockly.Msg.VARIABLES_DEFAULT_NAME = "item";
Blockly.Msg.VARIABLES_GET_CREATE_SET = "Создать блок \"присвоить\" для %1";
// Blockly.Msg.VARIABLES_GET_HELPURL = "https://github.com/google/blockly/wiki/Variables#get"; // untranslated
Blockly.Msg.VARIABLES_GET_TOOLTIP = "Возвращает значение этой переменной.";
Blockly.Msg.VARIABLES_SET = "присвоить %1 = %2";
Blockly.Msg.VARIABLES_SET_CREATE_GET = "Создать вставку %1";
// Blockly.Msg.VARIABLES_SET_HELPURL = "https://github.com/google/blockly/wiki/Variables#set"; // untranslated
Blockly.Msg.VARIABLES_SET_TOOLTIP = "Присваивает переменной значение вставки.";
Blockly.Msg.VARIABLE_ALREADY_EXISTS = "Переменная с именем '%1' уже существует.";
Blockly.Msg.PROCEDURES_DEFRETURN_TITLE = Blockly.Msg.PROCEDURES_DEFNORETURN_TITLE;
Blockly.Msg.CONTROLS_IF_IF_TITLE_IF = Blockly.Msg.CONTROLS_IF_MSG_IF;
Blockly.Msg.CONTROLS_WHILEUNTIL_INPUT_DO = Blockly.Msg.CONTROLS_REPEAT_INPUT_DO;

Blockly.Msg.CONTROLS_IF_MSG_THEN = Blockly.Msg.CONTROLS_REPEAT_INPUT_DO;

Blockly.Msg.TRY_EXCEPT_TRY = "try";

Blockly.Msg.CONTROLS_IF_ELSE_TITLE_ELSE = Blockly.Msg.CONTROLS_IF_MSG_ELSE;

Blockly.Msg.CONTROLS_IF_ELSE_TITLE_ELSE = Blockly.Msg.CONTROLS_IF_MSG_ELSE;
Blockly.Msg.PROCEDURES_DEFRETURN_PROCEDURE = Blockly.Msg.PROCEDURES_DEFNORETURN_PROCEDURE;
Blockly.Msg.LISTS_GET_SUBLIST_INPUT_IN_LIST = Blockly.Msg.LISTS_INLIST;
Blockly.Msg.LISTS_GET_INDEX_INPUT_IN_LIST = Blockly.Msg.LISTS_INLIST;
Blockly.Msg.PROCEDURES_DEFRETURN_DO = Blockly.Msg.PROCEDURES_DEFNORETURN_DO;
Blockly.Msg.CONTROLS_IF_ELSEIF_TITLE_ELSEIF = Blockly.Msg.CONTROLS_IF_MSG_ELSEIF;
Blockly.Msg.LISTS_GET_INDEX_HELPURL = Blockly.Msg.LISTS_INDEX_OF_HELPURL;
Blockly.Msg.CONTROLS_FOREACH_INPUT_DO = Blockly.Msg.CONTROLS_REPEAT_INPUT_DO;
Blockly.Msg.LISTS_SET_INDEX_INPUT_IN_LIST = Blockly.Msg.LISTS_INLIST;
Blockly.Msg.CONTROLS_FOR_INPUT_DO = Blockly.Msg.CONTROLS_REPEAT_INPUT_DO;
Blockly.Msg.LISTS_CREATE_WITH_ITEM_TITLE = Blockly.Msg.VARIABLES_DEFAULT_NAME;
Blockly.Msg.TUPLE_CREATE_WITH_ITEM_TITLE = Blockly.Msg.VARIABLES_DEFAULT_NAME;
Blockly.Msg.DICT_CREATE_WITH_ITEM_TITLE = Blockly.Msg.VARIABLES_DEFAULT_NAME;
Blockly.Msg.SET_CREATE_WITH_ITEM_TITLE = Blockly.Msg.VARIABLES_DEFAULT_NAME;
Blockly.Msg.TEXT_APPEND_VARIABLE = Blockly.Msg.VARIABLES_DEFAULT_NAME;
Blockly.Msg.TEXT_CREATE_JOIN_ITEM_TITLE_ITEM = Blockly.Msg.VARIABLES_DEFAULT_NAME;
Blockly.Msg.MATH_CHANGE_TITLE_ITEM = Blockly.Msg.VARIABLES_DEFAULT_NAME;
Blockly.Msg.LISTS_INDEX_OF_INPUT_IN_LIST = Blockly.Msg.LISTS_INLIST;
Blockly.Msg.PROCEDURES_DEFRETURN_COMMENT = Blockly.Msg.PROCEDURES_DEFNORETURN_COMMENT;
/**
 *原生end
 */

Blockly.Msg.ESP32_OPEN = "Включить";
Blockly.Msg.ESP32_CLOSE = "Закрыть";

Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_GRAYSCALE = "Оттенки серого";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_RAINBOW = "Радуга";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_NEGATE = "Цифровой реверс";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_INVERT = "Флип Black & White";

Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_DESCARTES_LINPOLAR = "Линейный полярный";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_DESCARTES_LOGPOLAR = "Логарифмический";

Blockly.Msg.ESP32_AI_SENSOR_PATTERN_GRAYSCALE = "Оттенки серого";
Blockly.Msg.ESP32_AI_SENSOR_PATTERN_COLOR = "Цвет";

Blockly.Msg.ESP32_AI_SENSOR_ENABLE_START = "Начать хэгэп";
Blockly.Msg.ESP32_AI_SENSOR_ENABLE_STOP = "Прекратить захват";

Blockly.Msg.ESP32_AI_SENSOR_LEVEL_MI_H = "Зеркало горизонтально";
Blockly.Msg.ESP32_AI_SENSOR_LEVEL_MI_V = "Скользить вертикально";

Blockly.Msg.ESP32_AI_SENSOR_SETS_CONTRAST = "Контраст";
Blockly.Msg.ESP32_AI_SENSOR_SETS_BRIGHTNESS = "Яркость";
Blockly.Msg.ESP32_AI_SENSOR_SETS_SATURATION = "Насыщение";

Blockly.Msg.ESP32_AI2_FACE_YOLO = "Распознавание лиц";
Blockly.Msg.ESP32_AI2_CLASS_20_YOLO = "20 Классовая идентификация";
Blockly.Msg.ESP32_AI2_MNIST_NET = "Идентификация номера";

Blockly.Msg.ESP32_AI2_PHOTOGRAPH_FACE_YOLO = "Лицо";
Blockly.Msg.ESP32_AI2_PHOTOGRAPH_CLASS_20_YOLO = "20 Категория";

Blockly.Msg.ESP32_AI_TRACE_COLOR_RECTANGLE = "прямоугольник";
Blockly.Msg.ESP32_AI_TRACE_COLOR_CROSS = "Крест";

/*文本- 开始 */
Blockly.Msg.TEXT_APPEND_TEXT_HELPURL = "";
Blockly.Msg.TEXT_APPEND_TEXT_TOOLTIP = "";
Blockly.Msg.TEXT_APPEND_TEXT_MESSAGE0 = "%1 добавить текст %2";

/*文本 - 结束 */

Blockly.Msg.CHINA_CITY_MESSAGE0 = "%1 %2";
Blockly.Msg.CHINA_CITY_TOWN_MESSAGE0 = "%1 %2 %3 Назад %4";
Blockly.Msg.CHINA_CITY_CNNAME = "Сокращения";
Blockly.Msg.CHINA_CITY_PINYIN = "Орфографический";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_LANGUAGE_1 = "Кредиты Китайские";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_LANGUAGE_2 = "Китайский";

Blockly.Msg.ESP32_SENIVERSE_CITY_WEATHER_HELPURL = "";
Blockly.Msg.ESP32_SENIVERSE_CITY_WEATHER_TOOLTIP = "";
Blockly.Msg.ESP32_SENIVERSE_CITY_WEATHER_MESSAGE0 =
    "Seniverse %1 данные %2 место %3 ключ API %4 %5 язык %6 %7 единица температуры %8";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_API_1 = "Погодные факты";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_API_2 = "3 Прогноз погоды";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_API_3 = "6 Показатели жизни";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_UNIT_1 = "Степень Цельсия";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_UNIT_2 = "Фаренгейт";

Blockly.Msg.ESP32_DEFINE_SENIVERSE_WEATHER_HELPURL = "";
Blockly.Msg.ESP32_DEFINE_SENIVERSE_WEATHER_TOOLTIP = "";
Blockly.Msg.ESP32_DEFINE_SENIVERSE_WEATHER_MESSAGE0 = "Настройка %1 равно %2";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO_TOOLTIP = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO_MESSAGE0 = "%1 [ Seniverse ] Общие поля %2";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO1_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO1_TOOLTIP = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO1_MESSAGE0 = "%1 [ Seniverse ] Погодные факты %2";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO2_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO2_TOOLTIP =
    "Угол направления ветра, диапазон 0~360\nСкорость ветра, в км/ч (при единице = c), миль/ч(при единицах = f)";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO2_MESSAGE0 = "%1 [ Seniverse ] 3 Прогноз погоды %2 для %3";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO3_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO3_TOOLTIP = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO3_MESSAGE0 = "%1 [ Seniverse ] 6 Показатели жизни %2";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_city_name = "Название города";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_city_id = "Городской ID";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_country = "Код страны";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_path = "Административная атрибуция";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_timezone = "Часовой пояс";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_timezone_offset = "UTC Оффсет";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_last_update_date = "Дата обновления данных";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_last_update = "Время обновления данных";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_object = "Оригинальный словарь Объект";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_text = "Погодные явления";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_code = "Код погодных явлений";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_temperature = "Температура";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_today = "Сегодня";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_tomorrow = "Завтра";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_the_day_after_tomorrow = "Послезавтра";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_date = "Дата";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_text_day = "Дневные погодные явления";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_code_day = "Код дневной погоды";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_text_night = "Ночная погода - явление";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_code_night = "Код ночной погоды";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_high = "Самая высокая температура в день.";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_low = "Минимальная температура дня";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_direction = "Направление ветра";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_direction_degree = "Угол направления ветра";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_speed = "Скорость вентилятора";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_scale = "Уровень энергии ветра";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_car_washing = "Индекс автомойки";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_dressing = "Индекс одежды";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_flu = "Холодный индекс";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_sport = "Спортивный индекс";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_travel = "Индекс туризма";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_uv = "УФ-индекс";

/*
Blockly.Msg.ESP32_SENIVERSE_WEATHER_CODE = '天气现象代码';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEMP_C = '气温（摄氏度）';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEMP_F = '气温（华氏度）';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEXT_ZHS = '天气现象文字';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEXT_ZHT = '天氣現象文字';*/

Blockly.Msg.ESP32_RED = "красный";
Blockly.Msg.ESP32_GREEN = "зелёный";
Blockly.Msg.ESP32_BLUE = "синий";

Blockly.Msg.MIDI_PIANO = "Рояль"; //ACOUSTIC GRAND PIANO
Blockly.Msg.MIDI_BRIGHTACOUSTICPIANO = "Яркое фортепиано";
Blockly.Msg.MIDI_ELECTRICGRANDPIANO = "электропиано";
Blockly.Msg.MIDI_HARPSICHORD = "Клавесин";
Blockly.Msg.MIDI_CELESTA = "челеста";
Blockly.Msg.MIDI_GLOCKENSPIEL = "колокольчики";
Blockly.Msg.MIDI_MUSICALBOX = "Музыкальная шкатулка";
Blockly.Msg.MIDI_MARIMBA = "Маримба";
Blockly.Msg.MIDI_XYLOPHONE = "ксилофон";
Blockly.Msg.MIDI_TUBULARBELL = "трубчатые колокола";
Blockly.Msg.MIDI_DULCIMER = "Цимбалы";
Blockly.Msg.MIDI_VIBRAPHONE = "вибрафон"; //VIBRAPHONE
Blockly.Msg.MIDI_ORGAN = "Орган"; //DRAWBAR ORGAN
Blockly.Msg.MIDI_ACOUSTIC_GUITAR = "Акустическая гитара"; //ACOUSTIC GUITAR
Blockly.Msg.MIDI_ELECTRIC_GUITAR = "Электрогитара"; //ELECTRIC GUITAR
Blockly.Msg.MIDI_ACOUSTIC_BASS = "Акустический бас"; //ACOUSTIC BASS
Blockly.Msg.MIDI_STRING_ENSEMBLE = "Струнный ансамбль"; //STRING ENSEMBLE
Blockly.Msg.MIDI_VIOLIN = "скрипка"; //VIOLIN
Blockly.Msg.MIDI_TRUMPET = "труба"; //TRUMPET
Blockly.Msg.MIDI_SAX = "Саксофон"; //SAX
Blockly.Msg.MIDI_STEEL_DRUMS = "стальной барабан"; //STEEL DRUMS
Blockly.Msg.MIDI_LEAD = "Синтезатор, мелодия"; //LEAD
Blockly.Msg.MIDI_PAD = "Синтезатор, фон"; //PAD

Blockly.Msg.ESP32_PLUS_1 = "Добавить 1";
Blockly.Msg.ESP32_MINUS_1 = "Вычитать 1";

Blockly.Msg.ESP32_LCD_OBJECT_HELPURL = "";
Blockly.Msg.ESP32_LCD_OBJECT_MESSAGE0 = "LCD1602 инициализация";
Blockly.Msg.ESP32_LCD_OBJECT_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_PRINT_HELPURL = "";
Blockly.Msg.ESP32_LCD_PRINT_MESSAGE0 = "LCD1602 Отображение %1";
Blockly.Msg.ESP32_LCD_PRINT_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_HOME_HELPURL = "";
Blockly.Msg.ESP32_LCD_HOME_MESSAGE0 = "LCD1602 Курсор Вернемся к первому";
Blockly.Msg.ESP32_LCD_HOME_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_CURSOR_HELPURL = "";
Blockly.Msg.ESP32_LCD_CURSOR_MESSAGE0 = "LCD1602 Курсор %1";
Blockly.Msg.ESP32_LCD_CURSOR_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_SET_CURSOR_HELPURL = "";
Blockly.Msg.ESP32_LCD_SET_CURSOR_MESSAGE0 = "LCD1602 Точка старта строка %2 столбец %1";
Blockly.Msg.ESP32_LCD_SET_CURSOR_TOOLTIP = "Линия от линии 0 Начать считать";

Blockly.Msg.ESP32_LCD_CLEAR_HELPURL = "";
Blockly.Msg.ESP32_LCD_CLEAR_MESSAGE0 = "Очистить LCD1602";
Blockly.Msg.ESP32_LCD_CLEAR_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_CURSOR_BLINK = "Флэш";
Blockly.Msg.ESP32_LCD_CURSOR_NO_BLINK = "Не мигать";

Blockly.Msg.ESP32_LEFT_TO_RIGHT = "Слева направо";
Blockly.Msg.ESP32_RIGHT_TO_LEFT = "Право налево";

Blockly.Msg.ESP32_LCD_TEXT_DIRECTION_HELPURL = "";
Blockly.Msg.ESP32_LCD_TEXT_DIRECTION_MESSAGE0 = "LCD1602 Текстовое направление %1";
Blockly.Msg.ESP32_LCD_TEXT_DIRECTION_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_MOVE_HELPURL = "";
Blockly.Msg.ESP32_LCD_MOVE_MESSAGE0 = "LCD1602 к %1 Прокрутите один";
Blockly.Msg.ESP32_LCD_MOVE_TOOLTIP = "";

Blockly.Msg.ESP32_IR_TRANS_HELPURL = "";
Blockly.Msg.ESP32_IR_TRANS_MESSAGE0 = "ИК-передача Однобайтная строка %1 tx Вывод %2";
Blockly.Msg.ESP32_IR_TRANS_TOOLTIP = `
单字节字符串：
'A', 'b', '1'等
`;

Blockly.Msg.OUTPUT_PIN_HELPURL = "";
Blockly.Msg.OUTPUT_PIN_MESSAGE0 = "%1";
Blockly.Msg.OUTPUT_PIN_TOOLTIP = "";

Blockly.Msg.INPUT_PIN_HELPURL = "";
Blockly.Msg.INPUT_PIN_MESSAGE0 = "%1";
Blockly.Msg.INPUT_PIN_TOOLTIP = "";

Blockly.Msg.READ_ANALOG_PIN_HELPURL = "";
Blockly.Msg.READ_ANALOG_PIN_MESSAGE0 = "%1";
Blockly.Msg.READ_ANALOG_PIN_TOOLTIP = "";

Blockly.Msg.SET_DIGITAL_HELPURL = "";
Blockly.Msg.SET_DIGITAL_MESSAGE0 = "%1";
Blockly.Msg.SET_DIGITAL_TOOLTIP = "";

Blockly.Msg.SET_ANALOG_HELPURL = "";
Blockly.Msg.SET_ANALOG_MESSAGE0 = "%1";
Blockly.Msg.SET_ANALOG_TOOLTIP = "";

Blockly.Msg.ALL_PIN_HELPURL = "";
Blockly.Msg.ALL_PIN_MESSAGE0 = "%1";
Blockly.Msg.ALL_PIN_TOOLTIP = "";

Blockly.Msg.PWM_PIN_HELPURL = "";
Blockly.Msg.PWM_PIN_MESSAGE0 = "%1";
Blockly.Msg.PWM_PIN_TOOLTIP = "";

Blockly.Msg.DH11_HUM_TEM_PIN_HELPURL = "";
Blockly.Msg.DH11_HUM_TEM_PIN_MESSAGE0 = "%1";
Blockly.Msg.DH11_HUM_TEM_PIN_TOOLTIP = "";

Blockly.Msg.UART_TX_PIN_HELPURL = "";
Blockly.Msg.UART_TX_PIN_MESSAGE0 = "%1";
Blockly.Msg.UART_TX_PIN_TOOLTIP = "";

Blockly.Msg.UART_RX_PIN_HELPURL = "";
Blockly.Msg.UART_RX_PIN_MESSAGE0 = "%1";
Blockly.Msg.UART_RX_PIN_TOOLTIP = "";

Blockly.Msg.I2C_PIN_HELPURL = "";
Blockly.Msg.I2C_PIN_MESSAGE0 = "%1";
Blockly.Msg.I2C_PIN_TOOLTIP = "";

Blockly.Msg.SPI_PIN_HELPURL = "";
Blockly.Msg.SPI_PIN_MESSAGE0 = "%1";
Blockly.Msg.SPI_PIN_TOOLTIP = "";

Blockly.Msg.MQTT_COMMON_SETUP_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient";
Blockly.Msg.MQTT_COMMON_SETUP_MESSAGE0 = "MQTT %1 client_id %2 server %3 port %4 user %5 password %6 keepalive %7";
Blockly.Msg.MQTT_COMMON_SETUP_TOOLTIP = "";

Blockly.Msg.MQTT_TENCENT_SETUP_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient";
Blockly.Msg.MQTT_TENCENT_SETUP_MESSAGE0 =
    "MQTT Сетевое взаимодействие элементов электросвязи %1 сервер %2 Port %3 AppId %4 Device %5 -- Приводим аргументы -- %6 ReportTopic %7 ControlTopic %8";
Blockly.Msg.MQTT_TENCENT_SETUP_TOOLTIP = "";

Blockly.Msg.MQTT_TENCENT_SETUPS_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient";
Blockly.Msg.MQTT_TENCENT_SETUPS_MESSAGE0 =
    "MQTT Сетевое взаимодействие элементов электросвязи %1 сервер %2 Port %3 AppId %4 Device %5 -- Приводим аргументы -- %6 ReportTopic %7 ControlTopic %8";
Blockly.Msg.MQTT_TENCENT_SETUPS_TOOLTIP = "";

Blockly.Msg.MQTT_SETUP_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_SETUP_MESSAGE0 = "MQTT-Easy IoT %1 сервер %2 Client ID %5 Iot_id %3 Iot_pwd %4";
Blockly.Msg.MQTT_SETUP_TOOLTIP = "";

Blockly.Msg.MQTT_CONNECT_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_CONNECT_MESSAGE0 = "Подключить MQTT";
Blockly.Msg.MQTT_CONNECT_TOOLTIP = "";

Blockly.Msg.MQTT_PUBLISH_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_PUBLISH_MESSAGE0 = "Выпуск %1 то тема %2";
Blockly.Msg.MQTT_PUBLISH_TOOLTIP = "";

Blockly.Msg.MQTT_REC_FROM_TOPIC_HELPURL =
    "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_REC_FROM_TOPIC_MESSAGE0 = "при получении из темы %1 получает %2 ч";
Blockly.Msg.MQTT_REC_FROM_TOPIC_TOOLTIP = "";

Blockly.Msg.MQTT_RECEIVE_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_RECEIVE_MESSAGE0 = "при получении из темы %1 получает %2 ч";
Blockly.Msg.MQTT_RECEIVE_TOOLTIP = "Параметр «Темы» принимает только переменные";

Blockly.Msg.MQTT_WAIT_MSG_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_WAIT_MSG_MESSAGE0 = "MQTT В ожидании тематического сообщения как %1 Режим";
Blockly.Msg.MQTT_WAIT_MSG_TOOLTIP = "Предлагаю бежать в \"Беги снова и снова\"";

Blockly.Msg.MQTT_DISCONNECT_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_DISCONNECT_MESSAGE0 = "Отключить MQTT";
Blockly.Msg.MQTT_DISCONNECT_TOOLTIP = "";

Blockly.Msg.MQTT_LAST_WILL_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient.set_last_will";
Blockly.Msg.MQTT_LAST_WILL_MESSAGE0 = "Настройки MQTT тема %2 Оффлайн сообщение %1";
Blockly.Msg.MQTT_LAST_WILL_TOOLTIP = "Устанавливает MQTT последнее сообщение. Его следует вызвать перед подключением().";

Blockly.Msg.MQTT_LAST_WILL_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient.set_last_will";
Blockly.Msg.MQTT_LAST_WILL_MESSAGE0 = "Настройки MQTT тема %2 Оффлайн сообщение %1";
Blockly.Msg.MQTT_LAST_WILL_TOOLTIP = "Устанавливает MQTT последнее сообщение. Его следует вызвать перед подключением().";

Blockly.Msg.ESP32_IR_RECV_HELPURL = "";
Blockly.Msg.ESP32_IR_RECV_MESSAGE0 = "Инфракрасный прием Целое rx Вывод %1";
Blockly.Msg.ESP32_IR_RECV_TOOLTIP = "Первый прием всегда пустой.";

/*掌控板 - 扩展 - 结束 */

Blockly.Msg.wulinkpython_bme280_hum_tem_pre_MESSAGE0 = "%1";
Blockly.Msg.wulinkpython_bme280_hum_tem_pre_TOOLTIP = "Па, температура, степень Цельсия, влажность окружающей среды, %";

Blockly.Msg.LIST_FIRST_INDEX_HELPURL = "";
Blockly.Msg.LIST_FIRST_INDEX_MESSAGE0 = "Элемент %1 В списке %2 %3 Местоположение внешнего вида";
Blockly.Msg.LIST_FIRST_INDEX_TOOLTIP = "";

Blockly.Msg.FIRST = "Первый раз";
Blockly.Msg.LAST = "В прошлый раз";

Blockly.Msg.ESP32_USOCKET_BLOCK = "Блокировка";
Blockly.Msg.ESP32_USOCKET_UNBLOCK = "неблокирующий";

Blockly.Msg.ESP32_USOCKET_SETSOCKOPT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket";
Blockly.Msg.ESP32_USOCKET_SETSOCKOPT_MESSAGE0 = "настройки socket %1 Адрес %2 Тип %3";
Blockly.Msg.ESP32_USOCKET_SETSOCKOPT_TOOLTIP =
    "Устанавливает значение для выбранного патча. Необходимая константа символа определяется в модуле пакета (SO_* и т.д.). Это значение может быть целым или байтовым объектом для буферной зоны.";

Blockly.Msg.ESP32_USOCKET_READLINE_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.accept";
Blockly.Msg.ESP32_USOCKET_READLINE_MESSAGE0 = "Socket %1 Получить строку данных, Конец разрыва линии и возврат к получателю данных";
Blockly.Msg.ESP32_USOCKET_READLINE_TOOLTIP = " Получить строку данных, конец строки разорвать и вернуться к получателю";

Blockly.Msg.ESP32_USOCKET_SETBLOCKING_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.setblocking";
Blockly.Msg.ESP32_USOCKET_SETBLOCKING_MESSAGE0 = "Настройка socket %1 равно %2 Режим";
Blockly.Msg.ESP32_USOCKET_SETBLOCKING_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_READ_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.read";
Blockly.Msg.ESP32_USOCKET_READ_MESSAGE0 = "Из socket %1 Читать %2 Байты и возвращаемые объекты";
Blockly.Msg.ESP32_USOCKET_READ_TOOLTIP = "Если количество прочитанного не указано, запустите в таком же режиме, как socket.readall()";

Blockly.Msg.ESP32_ESC_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.setblocking";
Blockly.Msg.ESP32_ESC_MESSAGE0 = "Настройка socket %1 равно %2 Режим";
Blockly.Msg.ESP32_ESC_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_SETTIMEOUT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.settimeout";
Blockly.Msg.ESP32_USOCKET_SETTIMEOUT_MESSAGE0 = "Socket %1 Установить тайм-аут %2 с";
Blockly.Msg.ESP32_USOCKET_SETTIMEOUT_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_SENDALL_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.send";
Blockly.Msg.ESP32_USOCKET_SENDALL_MESSAGE0 = "Socket %1 Отправить последовательно %2 и возвращает отправленные байты";
Blockly.Msg.ESP32_USOCKET_SENDALL_TOOLTIP =
    "Отправляет все данные в патч. Пластырь должен быть подключен к удаленному патчу. В отличие от отправки() этого метода, он будет пытаться отправить все данные через последовательные блоки данных.";

Blockly.Msg.ESP32_USOCKET_SENDS_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.send";
Blockly.Msg.ESP32_USOCKET_SENDS_MESSAGE0 = "Socket %1 Отправить %2 и возвращает отправленные байты";
Blockly.Msg.ESP32_USOCKET_SENDS_TOOLTIP =
    "Отправляет данные в патч. Патч должен быть подключен к удаленному патчу. Возвращает количество отправленных байтов, которое может быть меньше длины данных (\"короткая запись\").";

Blockly.Msg.ESP32_USOCKET_SEND_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.send";
Blockly.Msg.ESP32_USOCKET_SEND_MESSAGE0 = "Socket %1 Отправить %2 и возвращает отправленные байты";
Blockly.Msg.ESP32_USOCKET_SEND_TOOLTIP =
    "Send data to the socket. The socket must be connected to a remote socket. Returns number of bytes sent, which may be smaller than the length of data (“short write”).";

Blockly.Msg.ESP32_USOCKET_SENDTO_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.sendto";
Blockly.Msg.ESP32_USOCKET_SENDTO_MESSAGE0 = "socket %1 Отправить %2 по адресу %3";
Blockly.Msg.ESP32_USOCKET_SENDTO_TOOLTIP =
    "Send data to the socket. The socket should not be connected to a remote socket, since the destination socket is specified by address.";

Blockly.Msg.ESP32_USOCKET_RECV_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.recv";
Blockly.Msg.ESP32_USOCKET_RECV_MESSAGE0 = "Socket %1 Получать и возвращать полученные объекты данных Максимальный объем данных %2";
Blockly.Msg.ESP32_USOCKET_RECV_TOOLTIP = "";

Blockly.Msg.ESP32_TEXT_ESC_HELPURL = "";
Blockly.Msg.ESP32_TEXT_ESC_MESSAGE0 = "Текстовые транслитерирующие символы %1";
Blockly.Msg.ESP32_TEXT_ESC_TOOLTIP = "Текстовые транслитерирующие символы";

Blockly.Msg.ESP32_USOCKET_RECVFROM_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.recvfrom";
Blockly.Msg.ESP32_USOCKET_RECVFROM_MESSAGE0 = "Socket %1 Получил и вернул полученные данные метагруппы Максимальный объем данных %2";
Blockly.Msg.ESP32_USOCKET_RECVFROM_TOOLTIP = "Формат метагруппы (байт, адрес)";

Blockly.Msg.ESP32_USOCKET_CONNECT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.connect";
Blockly.Msg.ESP32_USOCKET_CONNECT_MESSAGE0 = "socket %1 Подключить host %2 Порт %3";
Blockly.Msg.ESP32_USOCKET_CONNECT_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_GETADDRINFO_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.getaddrinfo";
Blockly.Msg.ESP32_USOCKET_GETADDRINFO_MESSAGE0 = "Разобрать host %1 Порт %2 И обратно ip";
Blockly.Msg.ESP32_USOCKET_GETADDRINFO_TOOLTIP = "Потребности в сетях";

Blockly.Msg.ESP32_USOCKET_ACCEPT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.accept";
Blockly.Msg.ESP32_USOCKET_ACCEPT_MESSAGE0 = "Socket %1 Получить запрос на подключение и возврат socket Кортежи";
Blockly.Msg.ESP32_USOCKET_ACCEPT_TOOLTIP =
    "Получает запрос на подключение. Сокет должен указать адрес и прослушать подключение, возвращает значение (conn, address).\ncon: новые объекты сокетов, которые могут использоваться для приема и отправки сообщений\nАдрес: адрес клиента, подключенный к серверу";

Blockly.Msg.ESP32_USOCKET_LISTEN_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.listen";
Blockly.Msg.ESP32_USOCKET_LISTEN_MESSAGE0 = "Слушать socket %1 backlog Число %2";
Blockly.Msg.ESP32_USOCKET_LISTEN_TOOLTIP = "Запас: максимальное количество принятых приемников составляет не менее 0, и если не указано, разумное значение не выполняется.";

Blockly.Msg.ESP32_USOCKET_BIND_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.bind";
Blockly.Msg.ESP32_USOCKET_BIND_MESSAGE0 = "Socket %1 _Другие организаторы %2 Порт %3";
Blockly.Msg.ESP32_USOCKET_BIND_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_CLOSE_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.close";
Blockly.Msg.ESP32_USOCKET_CLOSE_MESSAGE0 = "socket %1 Закрыть";
Blockly.Msg.ESP32_USOCKET_CLOSE_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_INIT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket";
Blockly.Msg.ESP32_USOCKET_INIT_MESSAGE0 = "создать socket %1 Адрес %2 Тип %3";
Blockly.Msg.ESP32_USOCKET_INIT_TOOLTIP =
    "AF_INET:=2 — TCP/IP – IPv4\nAF_INET6:=10 — TCP/IP – IPv6\nSOCK_STREAM:=1 — TCP поток\nSOCK_DGRAM:=2 — UDP Представление данных\nSOCK_RAW:=3 — Оригинальный Socket\nSO_REUSEADDR: =4 — разъем многоразового использования\n";

Blockly.Msg.ESP32_GET_POST_HELPURL = "";
Blockly.Msg.ESP32_GET_POST_MESSAGE0 = "%1 URL запроса %2 отправить поле %3";
//Blockly.Msg.ESP32_GET_POST_TOOLTIP = '*data*（可选）在请求正文中发送的字典或元组列表[（键，值）]（将是表单编码的），字节或类文件对象。\n*json*（可选）在请求正文中发送的json数据。\n*headers*（可选）要与请求一起发送的HTTP标头字典。';
Blockly.Msg.ESP32_GET_POST_TOOLTIP = "";

Blockly.Msg.ESP32_UREQUESTS_GET_POST_HELPURL = "";
Blockly.Msg.ESP32_UREQUESTS_GET_POST_TOOLTIP = "";
Blockly.Msg.ESP32_UREQUESTS_GET_POST_MESSAGE0 = "%1 URL запроса %2 отправить поле %3";

Blockly.Msg.ESP32_UREQUESTS_POST_FILE_HELPURL = "";
Blockly.Msg.ESP32_UREQUESTS_POST_FILE_TOOLTIP = "";
Blockly.Msg.ESP32_UREQUESTS_POST_FILE_MESSAGE0 = "Post Представление документов %1 URL запроса %2 путь к файлу %3 Mime Тип %4 Прикрепить поля %5";

Blockly.Msg.ESP32_RESPONSE_HELPURL = "";
Blockly.Msg.ESP32_RESPONSE_MESSAGE0 = "Содержимое ответа Форма %1";
Blockly.Msg.ESP32_RESPONSE_TOOLTIP = "";

Blockly.Msg.STRING = "Строка";
Blockly.Msg._BYTE = "двоичный";
Blockly.Msg.BYTES = "Байт";
Blockly.Msg.TEXT = "Текст";

Blockly.Msg.ESP32_RESPONSE_ATTRIBUTE_HELPURL = "";
Blockly.Msg.ESP32_RESPONSE_ATTRIBUTE_MESSAGE0 = "свойства ответа %1";
Blockly.Msg.ESP32_RESPONSE_ATTRIBUTE_TOOLTIP = "";

Blockly.Msg.ESP32_SETS_PIN_MODE_HELPURL = "";
Blockly.Msg.ESP32_SETS_PIN_MODE_TOOLTIP = "Помощь в правой кнопке, см. вывод GPIO statement";
Blockly.Msg.ESP32_SETS_PIN_MODE_MESSAGE0 = "Настроить вывод %1 Функция %2 нагрузочная способность %3";
Blockly.Msg.ESP32_SETS_PIN_MODE_MESSAGE1 = "Настроить вывод %1 Функция %2 Режим %3";

Blockly.Msg.ESP32_SET_PIN_IN = "Вход";
Blockly.Msg.ESP32_SET_PIN_PUSH_PULL_OUT = "Двухтактный выход";
Blockly.Msg.ESP32_SET_PIN_LEAKY_OUT = "Открытый сток";
Blockly.Msg.ESP32_SET_PIN_PWM = "PWM";
Blockly.Msg.ESP32_SET_PIN_ANALOG = "аналоговый";

Blockly.Msg.ESP32_SET_PIN_NO_PULL = "Без подтяжки";
Blockly.Msg.ESP32_SET_PIN_DOWN_PULL = "Подтяжка к земле";
Blockly.Msg.ESP32_SET_PIN_UP_PULL = "Подтяжка к питанию";

Blockly.Msg.ESP32_SET_PIN_DRIVE_NONE = "Нет";
Blockly.Msg.ESP32_SET_PIN_DRIVE_5MA = "5mA";
Blockly.Msg.ESP32_SET_PIN_DRIVE_10MA = "10mA";
Blockly.Msg.ESP32_SET_PIN_DRIVE_20MA = "20mA";
Blockly.Msg.ESP32_SET_PIN_DRIVE_40MA = "40mA";

Blockly.Msg.ESP32_LOCK_OBJECT_ACQUIRE_LOCK_HELPURL = "";
Blockly.Msg.ESP32_LOCK_OBJECT_ACQUIRE_LOCK_MESSAGE0 = "Thread Lock Object (недоступная ссылка) %1 Запросить Lock";
Blockly.Msg.ESP32_LOCK_OBJECT_ACQUIRE_LOCK_TOOLTIP = "";

Blockly.Msg.ESP32_START_NEW_THREAD_HELPURL = "";
Blockly.Msg.ESP32_START_NEW_THREAD_MESSAGE0 = "Подпрограмма %1";
Blockly.Msg.ESP32_START_NEW_THREAD_TOOLTIP = "";

Blockly.Msg.ESP32_UART_INIT_HELPURL = "";
Blockly.Msg.ESP32_UART_INIT_MESSAGE0 = "UART %4 Инициализация Скорость, бод %1 tx %2 rx %3";
Blockly.Msg.ESP32_UART_INIT_MESSAGE1 =
    "UART %4 Инициализация Скорость, бод %1 tx %2 rx %3 Биты данных %5 бит чётности %6 Стоп-биты %7 Тайм-аут (ms) %8";
Blockly.Msg.ESP32_UART_INIT_TOOLTIP =
    "mPython поддерживает 3 группы UART.0 для REPL, оставляя доступны 1-2 группы UART. Все выводы GPIO могут использоваться в качестве UART входа RX, кроме P2, P3, P4, P10 только в качестве входа, а все остальные штифы Gpio используются в качестве вывода TX в теории.";

Blockly.Msg.ESP32_UART_DEINIT_HELPURL = "";
Blockly.Msg.ESP32_UART_DEINIT_MESSAGE0 = "Закрыть UART %1";
Blockly.Msg.ESP32_UART_DEINIT_TOOLTIP = "Закрыть UART шина";

Blockly.Msg.ESP32_UART_WRITE_STR_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_STR_MESSAGE0 = "UART %1 Написание текста %2 %3";
Blockly.Msg.ESP32_UART_WRITE_STR_TOOLTIP = "Напишите сообщение в автобус.\nВозвращает значение: байты, написанные или не тайм-аут.";

Blockly.Msg.ESP32_UART_WRITE_HEX_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_HEX_MESSAGE0 = "UART %1 Отправить 16 _Другие организаторы %2 %3";
Blockly.Msg.ESP32_UART_WRITE_HEX_TOOLTIP = "";

Blockly.Msg.ESP32_UART_HAS_DATA_HELPURL = "";
Blockly.Msg.ESP32_UART_HAS_DATA_MESSAGE0 = "UART %1 Доступные для чтения данные?";
Blockly.Msg.ESP32_UART_HAS_DATA_TOOLTIP =
    "Возвращает целое число, чтобы вычислить количество символов, которые можно читать без помех.\nЕсли персонажей нет в наличии, Он вернется 0, Если есть персонажи, возвращает положительное число.\nЭтот способ возвращает 1 даже при наличии более одного читаемого символа.";

Blockly.Msg.ESP32_UART_READLINE_HELPURL = "";
Blockly.Msg.ESP32_UART_READLINE_MESSAGE0 = "UART %1 Прочитайте строку данных";
Blockly.Msg.ESP32_UART_READLINE_TOOLTIP = "Прочитывает строку, заканчивающуюся разрывом строки.\nВозврат значения: читать строки или не делать тайм-аута.";

Blockly.Msg.ESP32_UART_READ_HELPURL = "";
Blockly.Msg.ESP32_UART_READ_MESSAGE0 = "UART %1 прочитать данные";
Blockly.Msg.ESP32_UART_READ_TOOLTIP = "Читайте как можно больше данных UART\nВозвращает значения: список байтов, содержащий байты чтения. Если читать сверхурочно, возвращает Noone.";

Blockly.Msg.ESP32_UART_READ_BYTES_HELPURL = "";
Blockly.Msg.ESP32_UART_READ_BYTES_MESSAGE0 = "UART %1 Читать байты";
Blockly.Msg.ESP32_UART_READ_BYTES_TOOLTIP =
    "Читайте как можно больше данных UART\nВозвращает значения: список байтов, содержащий байты чтения. Если читать сверхурочно, возвращает Noone.";

Blockly.Msg.ESP32_UART_READ_LENGTH_HELPURL = "";
Blockly.Msg.ESP32_UART_READ_LENGTH_MESSAGE0 = "UART %1 прочитать данные Длина %2";
Blockly.Msg.ESP32_UART_READ_LENGTH_TOOLTIP =
    "Читать указанные длины байтов\nВозвращает значения: список байтов, содержащий байты чтения. Если читать сверхурочно, возвращает Noone.";

Blockly.Msg.ESP32_UART_READ_BYTES_LENGTH_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#AcSwo";
Blockly.Msg.ESP32_UART_READ_BYTES_LENGTH_MESSAGE0 = "UART %1 Читать байты Длина %2";
Blockly.Msg.ESP32_UART_READ_BYTES_LENGTH_TOOLTIP =
    "Читать указанные длины байтов\nВозвращает значения: список байтов, содержащий байты чтения. Если читать сверхурочно, возвращает Noone.";

Blockly.Msg.ESP32_UART_WRITE_BYTE_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_BYTE_MESSAGE0 = "UART %1 Писать байты %2";
Blockly.Msg.ESP32_UART_WRITE_BYTE_TOOLTIP =
    "Значение 0~255 целых чисел\nПишет байты в автобус.\nВозвращает значение: байты, написанные или не тайм-аут.";

Blockly.Msg.ESP32_UART_WRITE_BYTES_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_BYTES_MESSAGE0 = "UART %1 Написание байтовых массивов %2";
Blockly.Msg.ESP32_UART_WRITE_BYTES_TOOLTIP = "Пишет байтовые массивы в автобус.\nВозвращает значение: байты, написанные или не тайм-аут.";

Blockly.Msg.ESP32_BAUDRATE_HELPURL = "";
Blockly.Msg.ESP32_BAUDRATE_MESSAGE0 = "%1";
Blockly.Msg.ESP32_BAUDRATE_TOOLTIP = "";

Blockly.Msg.ESP32_HIGH_LOW_HELPURL = "";
Blockly.Msg.ESP32_HIGH_LOW_MESSAGE0 = "%1";
Blockly.Msg.ESP32_HIGH_LOW_TOOLTIP = "";

Blockly.Msg.ESP32_TEN_CONVERT_TO_HELPURL = "";
Blockly.Msg.ESP32_TEN_CONVERT_TO_MESSAGE0 = "10 целое по основанию %1 преобразовывать %2 Строка";
Blockly.Msg.ESP32_TEN_CONVERT_TO_TOOLTIP = "";

Blockly.Msg.ESP32_BIN = "двоичный";
Blockly.Msg.ESP32_OCT = "восьмеричный";
Blockly.Msg.ESP32_HEX = "Шестнадцатеричный";

Blockly.Msg.ESP32_CONVERT_TO_TEN_HELPURL = "";
Blockly.Msg.ESP32_CONVERT_TO_TEN_MESSAGE0 = "%1 Строка %2 в 10 целое по основанию";
Blockly.Msg.ESP32_CONVERT_TO_TEN_TOOLTIP = "";

Blockly.Msg.ESP32_TEN_CONVERTED_TO_BYTES_HELPURL = "";
Blockly.Msg.ESP32_TEN_CONVERTED_TO_BYTES_MESSAGE0 = "10 целое по основанию %2 в %1 Байт";
Blockly.Msg.ESP32_TEN_CONVERTED_TO_BYTES_TOOLTIP = "";

Blockly.Msg.ESP32_INT_TO_CHR_HELPURL = "";
Blockly.Msg.ESP32_INT_TO_CHR_MESSAGE0 = "целый тип %1 в ASCII символ";
Blockly.Msg.ESP32_INT_TO_CHR_TOOLTIP = "ASCII — компьютерная система, основанная на латинском алфавите, которая используется в основном для отображения современного английского и других западноевропейских языков.";

Blockly.Msg.ESP32_CHR_TO_INT_HELPURL = "";
Blockly.Msg.ESP32_CHR_TO_INT_MESSAGE0 = "ASCII символ %1 в целый тип";
Blockly.Msg.ESP32_CHR_TO_INT_TOOLTIP = "ASCII — это компьютерная система кодирования, основанная на латинских скриптах, которая используется в основном для отображения современного английского и других западноевропейских языков.";

Blockly.Msg.ESP32_STR_TO_HEX_HELPURL = "";
Blockly.Msg.ESP32_STR_TO_HEX_MESSAGE0 = "Строка %1 в Шестнадцатеричный Байт";
Blockly.Msg.ESP32_STR_TO_HEX_TOOLTIP = "Результат содержит два шестнадцатеричных числа через пробел.";

Blockly.Msg.ESP32_HEX_TO_BIN_STR_HELPURL = "";
Blockly.Msg.ESP32_HEX_TO_BIN_STR_MESSAGE0 = "Шестидесятая строка %1 в двоичный Байт";
Blockly.Msg.ESP32_HEX_TO_BIN_STR_TOOLTIP = "";

Blockly.Msg.ESP32_DATA_TO_BASE64_HELPURL = "";
Blockly.Msg.ESP32_DATA_TO_BASE64_MESSAGE0 = "%1 как base64 Формат кодирования Возврат байтов объектов";
Blockly.Msg.ESP32_DATA_TO_BASE64_TOOLTIP = "Base64 кодирует от двоичного к символу";

Blockly.Msg.ESP32_BASE64_TO_DATA_HELPURL = "";
Blockly.Msg.ESP32_BASE64_TO_DATA_MESSAGE0 = "Декодировать base64 Данные %1 Возврат байтов объектов";
Blockly.Msg.ESP32_BASE64_TO_DATA_TOOLTIP = "Base64 кодирует от двоичного к символу";

Blockly.Msg.ESP32_UJSON_DUMPS_HELPURL = "";
Blockly.Msg.ESP32_UJSON_DUMPS_MESSAGE0 = "%1 в json Строка";
Blockly.Msg.ESP32_UJSON_DUMPS_TOOLTIP =
    "Ключ в формате JSON должен быть строкой, значение может быть действительным типом данных JSon (строка, число, объект, массив, булевой или нет)";

Blockly.Msg.ESP32_UJSON_LOADS_HELPURL = "";
Blockly.Msg.ESP32_UJSON_LOADS_MESSAGE0 = "Разобрать json Строка %1 Возвратный объект";
Blockly.Msg.ESP32_UJSON_LOADS_TOOLTIP =
    "Ключ в формате JSON должен быть строкой, значение может быть действительным типом данных JSon (строка, число, объект, массив, булевой или нет)";

Blockly.Msg.ESP32_CUSTOM_CODE_HELPURL = "";
Blockly.Msg.ESP32_CUSTOM_CODE_TOOLTIP = "";
Blockly.Msg.ESP32_CUSTOM_CODE_MESSAGE0 = "%1 Свой код %2 %3";
Blockly.Msg.ESP32_CUSTOM_TYPE_IMPORT = "поверх остальных";
Blockly.Msg.ESP32_CUSTOM_TYPE_NORMAL = "обычный";

/* 掌控板_物联网 */
Blockly.Msg.ESP32_BLYNK_TERMINAL_WIDGET_VPIN_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_TERMINAL_WIDGET_VPIN_MESSAGE0 = "Терминал Blynk, виртуальный вывод V %1";
Blockly.Msg.ESP32_BLYNK_TERMINAL_WIDGET_VPIN_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_SYNC_VIRTUAL_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SYNC_VIRTUAL_MESSAGE0 = "Синхронизировать вывод V %1";
Blockly.Msg.ESP32_BLYNK_SYNC_VIRTUAL_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_ON_DISCONNECTED_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_ON_DISCONNECTED_MESSAGE0 = "При отключении Blynk";
Blockly.Msg.ESP32_BLYNK_ON_DISCONNECTED_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_ON_CONNECTED_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_ON_CONNECTED_MESSAGE0 = "При подключении Blynk";
Blockly.Msg.ESP32_BLYNK_ON_CONNECTED_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNKTIMER_RUN_HELPURL = "";
Blockly.Msg.ESP32_BLYNKTIMER_RUN_MESSAGE0 = "Обработать таймеры Blynk";
Blockly.Msg.ESP32_BLYNKTIMER_RUN_TOOLTIP = "Рекомендуется вызывать в бесконечном цикле.";

Blockly.Msg.ESP32_BLYNK_GET_TIMERS_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_GET_TIMERS_MESSAGE0 = "Доступные таймеры Blynk";
Blockly.Msg.ESP32_BLYNK_GET_TIMERS_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_STOP_TIMERS_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_STOP_TIMERS_MESSAGE0 = "Остановить таймер Blynk %1";
Blockly.Msg.ESP32_BLYNK_STOP_TIMERS_TOOLTIP =
    "Таймеры автоматически нумеруются сверху вниз с 0 без пропусков. Параметр no_timers_err=False отключает исключение при остановке всех таймеров.";

Blockly.Msg.ESP32_UART_INPUT_HELPURL = "";
Blockly.Msg.ESP32_UART_INPUT_MESSAGE0 = "Принесите текст из сериала Заявление по делу %1";
Blockly.Msg.ESP32_UART_INPUT_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_SET_PROPERTY_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SET_PROPERTY_MESSAGE0 = "Для виртуального вывода задать свойство %1 значение %2";
Blockly.Msg.ESP32_BLYNK_SET_PROPERTY_TOOLTIP =
    "Используйте внутри события read или write. Номер вывода определяется событием.";

Blockly.Msg.ESP32_BLYNK_EMAIL_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_EMAIL_MESSAGE0 = "Отправка почты в предварительно установленные почтовые ящики %1 тема %2 Текст %3";
Blockly.Msg.ESP32_BLYNK_EMAIL_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_RUN_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_RUN_MESSAGE0 = "Обработать события Blynk";
Blockly.Msg.ESP32_BLYNK_RUN_TOOLTIP = "Рекомендуется вызывать в бесконечном цикле.";

Blockly.Msg.ESP32_BLYNK_APP_NOTIFY_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_APP_NOTIFY_MESSAGE0 = "Blynk APP Показать уведомления %1";
Blockly.Msg.ESP32_BLYNK_APP_NOTIFY_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNKTIMER_HELPURL = "";
Blockly.Msg.ESP32_BLYNKTIMER_MESSAGE0 = "Таймер Blynk %1 %2 период %3 с";
Blockly.Msg.ESP32_BLYNKTIMER_TOOLTIP =
    "Таймеры автоматически нумеруются сверху вниз с 0 без пропусков. Параметр no_timers_err=False отключает исключение при остановке всех таймеров.";

Blockly.Msg.ESP32_BLYNK_SENSOR_DATA_TO_APP_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SENSOR_DATA_TO_APP_MESSAGE0 = "передать данные %1 до Blynk APP для виртуальный вывод V %2";
Blockly.Msg.ESP32_BLYNK_SENSOR_DATA_TO_APP_TOOLTIP = "Виртуальные выводы V0–V255";

Blockly.Msg.ESP32_BLYNK_SETUP_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SETUP_MESSAGE0 = "Настройка Blynk %1 сервер %2 порт %3 код авторизации %4";
Blockly.Msg.ESP32_BLYNK_SETUP_TOOLTIP =
    "Серверы могут быть заполнены на blynk-cloud.com (официальная сеть) или blyn k.mpython.cn (внутренний)\nПорт по умолчанию 8080\nПорт доступа APP для мобильных телефонов: 9443";

Blockly.Msg.ESP32_BLYNK_APP_DATA_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_APP_DATA_MESSAGE0 = "Когда из Blynk APP Принято Виртуальный вывод V %1 значение %2";
Blockly.Msg.ESP32_BLYNK_APP_DATA_TOOLTIP = "Виртуальные выводы V0–V255";

Blockly.Msg.ESP32_ONENET_DISCONNECT_MESSAGE0 = "OneNET Отключить";
Blockly.Msg.ESP32_ONENET_DISCONNECT_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_DISCONNECT_HELPURL = "";

Blockly.Msg.ESP32_ONENET_RECV_MESSAGE0 = "При получении сообщения %1 от OneNET";
Blockly.Msg.ESP32_ONENET_RECV_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_RECV_HELPURL = "";
Blockly.Msg.ESP32_ONENET_RECV_MSG_MESSAGE0 = "Когда из OneNET У меня есть сообщение. %1 ч";
Blockly.Msg.ESP32_ONENET_RECV_MSG_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_RECV_MSG_HELPURL = "";

Blockly.Msg.ESP32_ONENET_PUB_VALUE_MESSAGE0 = "к OneNET передать поток данных Имя %1 Значение %2";
Blockly.Msg.ESP32_ONENET_PUB_VALUE_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_PUB_VALUE_HELPURL = "";
Blockly.Msg.ESP32_ONENET_PUB_DICT_MESSAGE0 = "к OneNET передать поток данных %1";
Blockly.Msg.ESP32_ONENET_PUB_DICT_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_PUB_DICT_HELPURL = "";

Blockly.Msg.ESP32_ONENET_PUB_VALUE2_MESSAGE0 = "к мини-приложение передать поток данных Имя %1 Значение %2";
Blockly.Msg.ESP32_ONENET_PUB_VALUE2_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_PUB_VALUE2_HELPURL = "";

Blockly.Msg.INT_TO_CHR_HELPURL = "";
Blockly.Msg.INT_TO_CHR_MESSAGE0 = "Целое число %1 в ASCII символ";
Blockly.Msg.INT_TO_CHR_TOOLTIP = "";

Blockly.Msg.ESP32_ONENET_ACCEPT_MESSAGE = "Получено сообщение";
Blockly.Msg.ESP32_ONENET = "OneNET настройки";
Blockly.Msg.ESP32_ONENET_WECHAT_APP = "Настройки Applet";
Blockly.Msg.ESP32_ONENET_OPTION_BOARDS = "Необязательно mPython";
Blockly.Msg.ESP32_ONENET_TITLE = "OneNET";
Blockly.Msg.ESP32_SERVER = "сервер";
Blockly.Msg.ESP32_DEVICE_ID = "Оборудование ID";
Blockly.Msg.ESP32_PRODUCT_ID = "Продукты ID";
Blockly.Msg.ESP32_API_KEY = "Продукты APIKey";
Blockly.Msg.ESP32_ONENET_CALLBACK = "Обработчик";
Blockly.Msg.ESP32_TOPIC = "тема";
Blockly.Msg.ESP32_ONENET_CALLBACK_TITLE = "OneNET Обработчик";

Blockly.Msg.ESP32_ONENET_OPTION_BOARDS_HELPURL = "";
Blockly.Msg.ESP32_ONENET_OPTION_BOARDS_MESSAGE0 = "Мини-приложение Выберите Control Board %1";
Blockly.Msg.ESP32_ONENET_OPTION_BOARDS_TOOLTIP = "";

Blockly.Msg.ESP32_HCSR04_DISTANCE_HELPURL = "https://mpython-lib.readthedocs.io/zh/master/hcsr04/index.html#hcsr04";
Blockly.Msg.ESP32_HCSR04_DISTANCE_MESSAGE0 = "%1 hcsr04 Ультразвуковое расстояние Единица измерения %2";
Blockly.Msg.ESP32_HCSR04_DISTANCE_TOOLTIP = "";

Blockly.Msg.ESP32_HCSR04_DISTANCE_MM_HELPURL = "https://mpython-lib.readthedocs.io/zh/master/hcsr04/index.html#hcsr04";
Blockly.Msg.ESP32_HCSR04_DISTANCE_MM_MESSAGE0 = "%1 hcsr04 Ультразвук (mm)";
Blockly.Msg.ESP32_HCSR04_DISTANCE_MM_TOOLTIP = "";

Blockly.Msg.ESP32_HCSR04_OBJ_HELPURL = "https://mpython-lib.readthedocs.io/zh/master/hcsr04/index.html#hcsr04";
Blockly.Msg.ESP32_HCSR04_OBJ_MESSAGE0 = "Hcsr04 Инициирование ультразвука Имя %1  trigger %2 echo %3";
Blockly.Msg.ESP32_HCSR04_OBJ_TOOLTIP = "";

Blockly.Msg.ESP32_PM2_5_MIC_HELPURL = "";
Blockly.Msg.ESP32_PM2_5_MIC_MESSAGE0 = "Rx Вывод %1 PM Концентрация %2";
Blockly.Msg.ESP32_PM2_5_MIC_TOOLTIP = "";

Blockly.Msg.ESP32_PM2_5_LitresAir_HELPURL = "";
Blockly.Msg.ESP32_PM2_5_LitresAir_MESSAGE0 = "Rx Вывод %1 0.1 Диаметр лифта находится в %2 Количество частиц";
Blockly.Msg.ESP32_PM2_5_LitresAir_TOOLTIP = "";

Blockly.Msg.ESP32_IR_REMOTE_RECV_MESSAGE0 = "Инфракрасный прием %1 Callback адрес %2 Обратить команды %3";
Blockly.Msg.ESP32_IR_REMOTE_RECV_HELPURL = "";
Blockly.Msg.ESP32_IR_REMOTE_RECV_TOOLTIP = "";

Blockly.Msg.ESP32_IR_REMOTE_SEND_MESSAGE0 = "ИК-передача %1 Адрес %2 Командование %3";
Blockly.Msg.ESP32_IR_REMOTE_SEND_HELPURL = "";
Blockly.Msg.ESP32_IR_REMOTE_SEND_TOOLTIP = "";

// 格式化字符串 % 方式
Blockly.Msg.TEXT_FORMAT_MESSAGE0 = "форматировать строку %1 % %2";
Blockly.Msg.TEXT_FORMAT_TOOLTIP = "";
Blockly.Msg.TEXT_FORMAT_HELPURL = "";

// 格式化字符串 format 方式
Blockly.Msg.TEXT_FORMAT2_MESSAGE0 = "форматировать строку %1 format %2";
Blockly.Msg.TEXT_FORMAT2_TOOLTIP = "";
Blockly.Msg.TEXT_FORMAT2_HELPURL = "";

// text转字节
Blockly.Msg.TEXT_TO_BYTE_MESSAGE0 = "bytes %1";
Blockly.Msg.TEXT_TO_BYTE_TOOLTIP = "Поддерживающие типы данных: строка, список, метагруппа";
Blockly.Msg.TEXT_TO_BYTE_HELPURL = "";

Blockly.Msg.ESP32_BYTES_DECODE_HELPURL = "";
Blockly.Msg.ESP32_BYTES_DECODE_MESSAGE0 = "Байт %1 в Строка";
Blockly.Msg.ESP32_BYTES_DECODE_TOOLTIP = "";

// 非文本转字节
Blockly.Msg.OTHER_TO_BYTE_MESSAGE0 = "Нетекстовые транс-байты %1";
Blockly.Msg.OTHER_TO_BYTE_TOOLTIP = "";
Blockly.Msg.OTHER_TO_BYTE_HELPURL = "";

Blockly.Msg.ESP32_ONENET_TOOLTIP = "создать OneNET Подключить";
Blockly.Msg.ESP32_ONENET_INIT_WIFI_MESSAGE0 = "IoT Убедитесь, что вы подключаетесь к Wi-Fi Имя %1 Пароль %2";
Blockly.Msg.ESP32_ONENET_INIT_WIFI_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_INIT_WIFI_HELPURL = "";

Blockly.Msg.ESP32_ONENET_RECV_FROM_WECHAT_APP_HELPURL = "";
Blockly.Msg.ESP32_ONENET_RECV_FROM_WECHAT_APP_MESSAGE0 = "Когда получено от апплета %1 и %2 ч";
Blockly.Msg.ESP32_ONENET_RECV_FROM_WECHAT_APP_TOOLTIP = "";

/* 掌控板_物联网 */

/* 掌控板start */
Blockly.Msg.ESP32_MAC_ADDRESS_HELPURL = "";
Blockly.Msg.ESP32_MAC_ADDRESS_MESSAGE0 = "MAC Адрес";
Blockly.Msg.ESP32_MAC_ADDRESS_TOOLTIP = "";

Blockly.Msg.ESP32_RADIO_REC_HELPURL = "";
Blockly.Msg.ESP32_RADIO_REC_MESSAGE0 = "Радиовещание, примите сообщение.";
Blockly.Msg.ESP32_RADIO_REC_TOOLTIP = "Получено в виде байтов";

Blockly.Msg.ESP32_RADIO_SEND_HELPURL = "";
Blockly.Msg.ESP32_RADIO_SEND_MESSAGE0 = "радиовещание Отправить %1";
Blockly.Msg.ESP32_RADIO_SEND_TOOLTIP = "Канал 1–13";

Blockly.Msg.ESP32_RADIO_CHANNEL_HELPURL = "";
Blockly.Msg.ESP32_RADIO_CHANNEL_MESSAGE0 = "Радиовещание Каналы это %1";
Blockly.Msg.ESP32_RADIO_CHANNEL_TOOLTIP = "Канал 1–13";

Blockly.Msg.ESP32_RADIO_ON_OFF_HELPURL = "";
Blockly.Msg.ESP32_RADIO_ON_OFF_MESSAGE0 = "%1 радиовещание";
Blockly.Msg.ESP32_RADIO_ON_OFF_TOOLTIP = "Канал 1–13";

Blockly.Msg.ESP32_RADIO_RECV_MESSAGE0 = "Когда вы получаете радиосообщение,";
Blockly.Msg.ESP32_RADIO_RECV_TOOLTIP = "Канал 1–13";
Blockly.Msg.ESP32_RADIO_RECV_HELPURL = "";

Blockly.Msg.ESP32_RADIO_RECV_MSG_MESSAGE0 = "При получении радиосообщения %1";
Blockly.Msg.ESP32_RADIO_RECV_MSG_TOOLTIP = "Канал 1–13";
Blockly.Msg.ESP32_RADIO_RECV_MSG_HELPURL = "";

Blockly.Msg.ESP32_AUDIO_SET_VOLUME_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_SET_VOLUME_MESSAGE0 = "Обсуждение Audio Volume %1";
Blockly.Msg.ESP32_AUDIO_SET_VOLUME_TOOLTIP = "";

Blockly.Msg.ESP32_DISPCHAR_MODE_1 = "обычный";
Blockly.Msg.ESP32_DISPCHAR_MODE_2 = "Инверсия";
Blockly.Msg.ESP32_DISPCHAR_MODE_3 = "Прозрачный";

Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_MESSAGE0 = "TTS Голосовой голос %1";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_TOOLTIP = "Необходимо открыть онлайн-сервис синтеза голоса на открытой информационной платформе www.xfyun.cn";

Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_CONFIG_HELPURL =
    "https://mpython.readthedocs.io/zh/master/extboard/tutorials/tutorials_parrot.html#id3";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_CONFIG_MESSAGE0 = "TTS Голосовая конфигурация APPID %1 APIKey %2";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_CONFIG_TOOLTIP =
    "Введите APPID и APIKey, к которым вы можете получить доступ на платформе Open Information Flight www.xfyun.cn\nПримечание: Создать белый список IP";

Blockly.Msg.ESP32_AUDIO_PLAY_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_PLAY_MESSAGE0 = "звук воспроизвести %1";
Blockly.Msg.ESP32_AUDIO_PLAY_TOOLTIP =
    "Нужен звуковой ящик\nP8 Левый канал\nP9 Правый канал\nGND местный\nИграйте в параметры:\nURL сети MP3 или MP3, загруженный в mPython, например, 'music_1.mp3' ";

Blockly.Msg.ESP32_AUDIO_DEINIT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_DEINIT_MESSAGE0 = "Аудио, освободите кэш.";
Blockly.Msg.ESP32_AUDIO_DEINIT_TOOLTIP = "";

Blockly.Msg.ESP32_AUDIO_INIT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_INIT_MESSAGE0 = "Аудио инициализация";
Blockly.Msg.ESP32_AUDIO_INIT_TOOLTIP = "Создайте кэш для аудио декодирования";

Blockly.Msg.ESP32_AUDIO_CMD_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_CMD_MESSAGE0 = "звук %1";
Blockly.Msg.ESP32_AUDIO_CMD_TOOLTIP = "";

//测试 --
Blockly.Msg.ESP32_AUDIO_START_RECORDING_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_START_RECORDING_MESSAGE0 = "Начинайте запись. %1 с";
Blockly.Msg.ESP32_AUDIO_START_RECORDING_TOOLTIP = "Вам нужна аппаратная версия выше mPython v1.1. Запись не может длиться дольше 5 секунд.";

Blockly.Msg.ESP32_AUDIO_RECORDING_RESULT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_RECORDING_RESULT_MESSAGE0 = "Звуковые записи";
Blockly.Msg.ESP32_AUDIO_RECORDING_RESULT_TOOLTIP = "Требуется версия для аппаратного обеспечения по сравнению с mPython v1.1.";

Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_MESSAGE0 = "Распознать %1";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_TOOLTIP = "Требуется версия для аппаратного обеспечения по сравнению с mPython v1.1.";

Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_RESULT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_RESULT_MESSAGE0 = "Результат распознавания записи";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_RESULT_TOOLTIP = "Требуется версия для аппаратного обеспечения по сравнению с mPython v1.1.";

Blockly.Msg.ESP32_RECORD_INIT_HELPURL = "";
Blockly.Msg.ESP32_RECORD_INIT_MESSAGE0 = "Звукозапись Инициализация";
Blockly.Msg.ESP32_RECORD_INIT_TOOLTIP = "Инициализация записи.\nВ этом тесте функций вам нужно больше, чем аппаратная версия mPython v1.1.";

Blockly.Msg.ESP32_RECORD_DEINIT_HELPURL = "";
Blockly.Msg.ESP32_RECORD_DEINIT_MESSAGE0 = "Запись, высвобождение ресурсов.";
Blockly.Msg.ESP32_RECORD_DEINIT_TOOLTIP = "Ресурсы для выпуска после завершения записи.\nВ этом тесте функций вам нужно больше, чем аппаратная версия mPython v1.1.";

Blockly.Msg.ESP32_RECORD_WAV_HELPURL = "";
Blockly.Msg.ESP32_RECORD_WAV_MESSAGE0 = "Запись аудиозаписи Путь хранения %1 длительность %2 с";
Blockly.Msg.ESP32_RECORD_WAV_TOOLTIP = "Записывает аудио и хранит его в формате WAV.\nВ этом тесте функций вам нужно больше, чем аппаратная версия mPython v1.1.";

Blockly.Msg.ESP32_ASR_HELPURL = "";
Blockly.Msg.ESP32_ASR_MESSAGE0 = "Идентификация %1 Командование второй речью";
Blockly.Msg.ESP32_ASR_TOOLTIP = "Вы можете распознать голосовые сигналы в течение 3 секунд.\nВ этом тесте функций вам нужно больше, чем аппаратная версия mPython v1.1.";
//测试 --

Blockly.Msg.wulinkpython_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_MP3_HELPURL = "https://haohaodada.com/new/learning_show.php?id=265";

Blockly.Msg.wulinkpython_button_A = "P5( Кнопка A)";
Blockly.Msg.wulinkpython_button_B = "P11( Кнопка B)";
Blockly.Msg.wulinkpython_PIN7_RGB = "P7( Совет RGB)";

Blockly.Msg.wulinkpython_tem = "Температура";
Blockly.Msg.wulinkpython_hum = "Влажность";
Blockly.Msg.wulinkpython_pre = "Давление";
Blockly.Msg.wulinkpython_left_right = "Влево и вправо";
Blockly.Msg.ESP32_LEFT = "Влево";
Blockly.Msg.ESP32_RIGHT = "Вправо";
Blockly.Msg.wulinkpython_front_back = "Вперёд и назад";
Blockly.Msg.wulinkpython_vertical = "Вертикально";
Blockly.Msg.wulinkpython_horizontal = "Горизонтально";
Blockly.Msg.wulinkpython_run_in_back = "В фоне";
Blockly.Msg.wulinkpython_run_in_front = "На переднем плане";
Blockly.Msg.wulinkpython_draw = "Рисовать";
Blockly.Msg.wulinkpython_clear = "Очистить";
Blockly.Msg.wulinkpython_s = "с";
Blockly.Msg.wulinkpython_ms = "мс";
Blockly.Msg.wulinkpython_us = "мкс";
Blockly.Msg.wulinkpython_year = "год";
Blockly.Msg.wulinkpython_month = "месяц";
Blockly.Msg.wulinkpython_date = "день";
Blockly.Msg.wulinkpython_hour = "ч";
Blockly.Msg.wulinkpython_minute = "мин";
Blockly.Msg.wulinkpython_week = "Номер недели";
Blockly.Msg.wulinkpython_days = "Число дней";

Blockly.Msg.ESP32_ORDER = "№";
Blockly.Msg.ESP32_REVERSE_ORDER = "с конца №";

Blockly.Msg.MATH_RANDOM_RANDRANGE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.MATH_RANDOM_RANDRANGE_TOOLTIP = "Возвращает случайное число в указанном дополнительном базовом номере, установленном с значением по умолчанию 1";
Blockly.Msg.MATH_RANDOM_RANDRANGE_MESSAGE0 = "Случайное число от интервала приращения [s] %1, %2) Постепенный шаг %3";

Blockly.Msg.MATH_KEEP_DECIMAL_HELPURL = "";
Blockly.Msg.MATH_KEEP_DECIMAL_TOOLTIP = "";
Blockly.Msg.MATH_KEEP_DECIMAL_MESSAGE0 = "%1 Оговорки %2 Биты и десятичные числа";

Blockly.Msg.ESP32_MIN = "минимум";
Blockly.Msg.ESP32_MAX = "максимум";
Blockly.Msg.ESP32_LENTH = "Длина";
Blockly.Msg.TUPLE_MIN_MAX_LEN_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.TUPLE_MIN_MAX_LEN_TOOLTIP = "";
Blockly.Msg.TUPLE_MIN_MAX_LEN_MESSAGE0 = "Получить метагруппу %1 %2";

Blockly.Msg.TUPLE_ITEM_EXIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.TUPLE_ITEM_EXIST_TOOLTIP = "";
Blockly.Msg.TUPLE_ITEM_EXIST_MESSAGE0 = "Кортежи %1 Организация %2";

Blockly.Msg.LIST_ITEM_EXIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.LIST_ITEM_EXIST_TOOLTIP = "";
Blockly.Msg.LIST_ITEM_EXIST_MESSAGE0 = "Списки %1 Организация %2";

Blockly.Msg.PARTS_OF_TUPLE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.PARTS_OF_TUPLE_TOOLTIP = "Прямая индексация начинается с 0, обратная с −1.";
Blockly.Msg.PARTS_OF_TUPLE_MESSAGE0 = "Из группы блоков %1 Получить срез Начальный индекс %2 до конца";

Blockly.Msg.PARTS_OF_TUPLE2_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.PARTS_OF_TUPLE2_TOOLTIP = "В порядке возрастания\nПримеры:\nс конца № 5 Чтобы продлить 2;\n№ 0 до № 5";
Blockly.Msg.PARTS_OF_TUPLE2_MESSAGE0 = "Из группы блоков %1 Получить срез Начальный индекс %2 конечный индекс %3";

Blockly.Msg.PARTS_OF_LIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.PARTS_OF_LIST_TOOLTIP = "В порядке возрастания\nПримеры:\nс конца № 5 Чтобы продлить 2;\n№ 0 до № 5";
Blockly.Msg.PARTS_OF_LIST_MESSAGE0 = "Из списка %1 Получить срез Начальный индекс %2 конечный индекс %3";

Blockly.Msg.LIST_TO_TUPLE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.LIST_TO_TUPLE_TOOLTIP = "";
Blockly.Msg.LIST_TO_TUPLE_MESSAGE0 = "Списки %1 Группа конверсии";

Blockly.Msg.tuple_create_with_MESSAGE0 = "Определить группу баров %1 = %2 ";
Blockly.Msg.tuple_create_with_TOOLTIP = "Когда включен только один элемент, после элемента добавляется запятая.";
Blockly.Msg.tuple_create_with_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.tuple_order_item_MESSAGE0 = "Получить метагруппу %1 Индекс %2";
Blockly.Msg.tuple_order_item_TOOLTIP = "Прямая индексация начинается с 0, обратная с −1.";
Blockly.Msg.tuple_order_item_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.LIST_ORDER_ITEM_MESSAGE0 = "Получить список %1 Индекс %2 значение";
Blockly.Msg.LIST_ORDER_ITEM_TOOLTIP = "Прямая индексация начинается с 0, обратная с −1.";
Blockly.Msg.LIST_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.SET_LIST_ORDER_ITEM_MESSAGE0 = "Сетка %1 Индекс %2 значение %3";
Blockly.Msg.SET_LIST_ORDER_ITEM_TOOLTIP = "Прямая индексация начинается с 0, обратная с −1.";
Blockly.Msg.SET_LIST_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.INSERT_LIST_ORDER_ITEM_MESSAGE0 = "Включить список %1 Индекс %2 значение %3";
Blockly.Msg.INSERT_LIST_ORDER_ITEM_TOOLTIP = "Прямая индексация начинается с 0, обратная с −1.";
Blockly.Msg.INSERT_LIST_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.SET_TUPLE_ORDER_ITEM_MESSAGE0 = "Настройка %1 %2 %3 Пункт %4";
Blockly.Msg.SET_TUPLE_ORDER_ITEM_TOOLTIP = "Прямая индексация начинается с 0, обратная с −1.";
Blockly.Msg.SET_TUPLE_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.DICT_CREATE_WITH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_CREATE_WITH_TOOLTIP = "";
Blockly.Msg.DICT_CREATE_WITH_MESSAGE0 = "Определить словарь %1 = %2";

Blockly.Msg.SET_CREATE_WITH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SET_CREATE_WITH_TOOLTIP = "";
Blockly.Msg.SET_CREATE_WITH_MESSAGE0 = "Определить набор %1 = %2";

Blockly.Msg.SET_UPDATE_WITH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SET_UPDATE_WITH_TOOLTIP = "Добавьте параметры в строку, список, метронологию, сборник, словарь (только ключ) и не работайте, если элементы уже существуют.";
Blockly.Msg.SET_UPDATE_WITH_MESSAGE0 = "Множества %1 Добавить %2";

Blockly.Msg.INTERSECTION_OF_SETS_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.INTERSECTION_OF_SETS_TOOLTIP = "";
Blockly.Msg.INTERSECTION_OF_SETS_MESSAGE0 = "Удалить %1 Множества %2 Множества %3";
Blockly.Msg.ESP32_INTERSECTION = "Пересечение";
Blockly.Msg.ESP32_UNION = "объединение";
Blockly.Msg.ESP32_DIFFERENCE = "разность";
Blockly.Msg.SETS_UPDATE_WAYS_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SETS_UPDATE_WAYS_TOOLTIP = "";
Blockly.Msg.SETS_UPDATE_WAYS_MESSAGE0 = "Множества %1 Обновление как Собирайтесь %2 для %3";
Blockly.Msg.SUBSET_SUPERSET_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SUBSET_SUPERSET_TOOLTIP = "";
Blockly.Msg.SUBSET_SUPERSET_MESSAGE0 = "Множества %1 Встретиться %2 для %3";
Blockly.Msg.ESP32_SUBSET = "Подмножество";
Blockly.Msg.ESP32_SUPERSET = "Супер-";

Blockly.Msg.LEN_OF_SETS_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.LEN_OF_SETS_TOOLTIP = "";
Blockly.Msg.LEN_OF_SETS_MESSAGE0 = "Множества %1 Длина";

Blockly.Msg.GET_SETS_POP_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.GET_SETS_POP_TOOLTIP = "";
Blockly.Msg.GET_SETS_POP_MESSAGE0 = "Вернуть случайные предметы и удалить их Из собрания %1";

Blockly.Msg.CREATE_EMPTY_SET_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.CREATE_EMPTY_SET_TOOLTIP = "";
Blockly.Msg.CREATE_EMPTY_SET_MESSAGE0 = "Создавать пустые коллекции %1";

Blockly.Msg.BIT_INVERSION_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.BIT_INVERSION_TOOLTIP = "Противопоставил каждый бит двоичных данных";
Blockly.Msg.BIT_INVERSION_MESSAGE0 = "Бинарные контрафакты %1";

Blockly.Msg.TUPLE_CREATE_WITH_ITEMS_INSERT_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.TUPLE_CREATE_WITH_ITEMS_INSERT_TOOLTIP = "Прямая индексация начинается с 0, обратная с −1.";

Blockly.Msg.SET_CREATE_WITH_ITEMS_INSERT_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SET_CREATE_WITH_ITEMS_INSERT_TOOLTIP = "Элемент может быть строковым, созданным переменным, групповым";

Blockly.Msg.DICT_CREATE_WITH_ITEMS_INSERT_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_CREATE_WITH_ITEMS_INSERT_TOOLTIP = "Прямая индексация начинается с 0, обратная с −1.";

Blockly.Msg.DICT_KEY_VALUE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_KEY_VALUE_TOOLTIP = "";
Blockly.Msg.DICT_KEY_VALUE_MESSAGE0 = "Словари %1 клавиша %2 значение";

Blockly.Msg.ADD_DICT_KEY_VALUE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.ADD_DICT_KEY_VALUE_TOOLTIP = "Обновление ключа, если он уже существует";
Blockly.Msg.ADD_DICT_KEY_VALUE_MESSAGE0 = "Словари %1 Добавить ключ %2 Значение %3";

Blockly.Msg.DEL_DICT_KEY_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DEL_DICT_KEY_TOOLTIP = "Удалить ключ";
Blockly.Msg.DEL_DICT_KEY_MESSAGE0 = "Словари %1 Удалить ключ %2";

Blockly.Msg.DICT_LENGTH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_LENGTH_TOOLTIP = "";
Blockly.Msg.DICT_LENGTH_MESSAGE0 = "Словари %1 Длина";

Blockly.Msg.DICT_KEY_EXIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_KEY_EXIST_TOOLTIP = "";
Blockly.Msg.DICT_KEY_EXIST_MESSAGE0 = "Словари %1 Содержит ключи %2";

Blockly.Msg.DICT_KEY_OR_VAL_LIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_KEY_OR_VAL_LIST_TOOLTIP = "";
Blockly.Msg.DICT_KEY_OR_VAL_LIST_MESSAGE0 = "Словари %1 %2 Список";
Blockly.Msg.DICT_KEYS = "клавиша";
Blockly.Msg.DICT_VALUES = "Значение";

Blockly.Msg.wulinkpython_lists_append_MESSAGE0 = "Списки %1 Добавить финальную запись %2";
Blockly.Msg.wulinkpython_lists_append_TOOLTIP = "";
Blockly.Msg.wulinkpython_lists_append_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.wulinkpython_lists_extend_MESSAGE0 = "Списки %1 Добавить список %2";
Blockly.Msg.wulinkpython_lists_extend_TOOLTIP = "";
Blockly.Msg.wulinkpython_lists_extend_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

// Blockly.Msg.wulinkpython_lists_remove_MESSAGE0 = '列表%1 移除第%2 项';
// Blockly.Msg.wulinkpython_lists_remove_TOOLTIP = '从第0项开始';
// Blockly.Msg.wulinkpython_lists_remove_HELPURL = 'https://haohaodada.com/new/learnSource.php?id=38';

Blockly.Msg.wulinkpython_lists_clear_MESSAGE0 = "Списки %1 Очистить";
Blockly.Msg.wulinkpython_lists_clear_TOOLTIP = "";
Blockly.Msg.wulinkpython_lists_clear_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.wulinkpython_Timer_value_MESSAGE0 = "Таймер %1 А затем и стоимость стоимости";
Blockly.Msg.wulinkpython_Timer_value_TOOLTIP = "Приведите и верните текущий счет таймера";

Blockly.Msg.wulinkpython_Timer_deinit_MESSAGE0 = "Таймер %1 удалить объект";
Blockly.Msg.wulinkpython_Timer_deinit_TOOLTIP = "Отменить инициализацию таймера. Остановить таймер и отключить периферийные таймеры";

Blockly.Msg.wulinkpython_Interrupt_AB_HELPURL =
    "https://mpython.readthedocs.io/zh/latest/tutorials/basics/buttons.html#id3";
Blockly.Msg.wulinkpython_Interrupt_AB_TOOLTIP = "";
Blockly.Msg.wulinkpython_Interrupt_AB_MESSAGE0 = "Когда кнопка %1 По %2 ч";

Blockly.Msg.wulinkpython_IRQ_FALLING = "Нажата";
Blockly.Msg.wulinkpython_IRQ_RISING = "Отпущена";
Blockly.Msg.wulinkpython_PERIODIC = "Периодичность";
Blockly.Msg.wulinkpython_ONE_SHOT = "Однократное исполнение";

Blockly.Msg.ESP32_IS_SHAKED_MESSAGE0 = "Положение %1";
Blockly.Msg.ESP32_IS_SHAKED_HELPURL = "";
Blockly.Msg.ESP32_IS_SHAKED_TOOLTIP = "";

Blockly.Msg.ESP32_IS_SHAKED = "Встряхивание";
Blockly.Msg.ESP32_IS_THROWN = "Бросай";

Blockly.Msg.ESP32_SHAKE_DETECTOR_MESSAGE0 = "Когда %1";
Blockly.Msg.ESP32_SHAKE_DETECTOR_HELPURL = "";
Blockly.Msg.ESP32_SHAKE_DETECTOR_TOOLTIP = "";

Blockly.Msg.ESP32_IS_TILTED_MESSAGE0 = "Положение %1";
Blockly.Msg.ESP32_IS_TILTED_HELPURL = "";
Blockly.Msg.ESP32_IS_TILTED_TOOLTIP = "";

Blockly.Msg.ESP32_TILT_DETECTOR_MESSAGE0 = "Когда %1";
Blockly.Msg.ESP32_TILT_DETECTOR_HELPURL = "";
Blockly.Msg.ESP32_TILT_DETECTOR_TOOLTIP = "";

Blockly.Msg.ESP32_DIRECTION_FORWARD = "Наклонись вперед";
Blockly.Msg.ESP32_DIRECTION_BACK = "Отрежься";
Blockly.Msg.ESP32_DIRECTION_RIGHT = "Правильно";
Blockly.Msg.ESP32_DIRECTION_LEFT = "Слэш ушел";
Blockly.Msg.ESP32_DIRECTION_NONE = "Плоский";

Blockly.Msg.ESP32_TOUCH_EVENT_MESSAGE0 = "Когда прикасаться к ключу %1 По %2 ч";
Blockly.Msg.ESP32_TOUCH_EVENT_HELPURL = "";
Blockly.Msg.ESP32_TOUCH_EVENT_TOOLTIP = "";

Blockly.Msg.ESP32_TOUCH_EVENT_PRESSED = "Прикоснись";
Blockly.Msg.ESP32_TOUCH_EVENT_UNPRESSED = "освободить";

Blockly.Msg.ESP32_CUSTOM_EVENT_MESSAGE0 = "событие %1 : Когда %2 ч";
Blockly.Msg.ESP32_CUSTOM_EVENT_HELPURL = "";
Blockly.Msg.ESP32_CUSTOM_EVENT_TOOLTIP =
    "Пользовательские события совместно с таймером 1/2/4/7/8/9/10, не занимать порт одновременно.\nМакс, создай одновременно 4 Событие / Таймер, Если есть конфликт,, Попробуйте новый номер..";

Blockly.Msg.wulinkpython_music_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_music_range_pitch_TOOLTIP = "Время индивидуальной частоты";
Blockly.Msg.wulinkpython_music_range_pitch_MESSAGE0 = "Играть мелодию из %1 до %2 Длина шага %3 длительность %4 мс Вывод %5";

Blockly.Msg.wulinkpython_neopixel_init_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_neopixel_init_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_init_MESSAGE0 = "Инициализация названия фонарей %1 Вывод %2 количество %3";

Blockly.Msg.ESP32_NEOPIXEL_RAINBOW_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.ESP32_NEOPIXEL_RAINBOW_TOOLTIP = "";
Blockly.Msg.ESP32_NEOPIXEL_RAINBOW_MESSAGE0 = "Радужный свет. %1 количество %2 Яркость %3 смещение %4";

Blockly.Msg.ESP32_NEOPIXEL_BRIGHTNESS_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/micropython/neopixel.html#NeoPixel.brightness";
Blockly.Msg.ESP32_NEOPIXEL_BRIGHTNESS_TOOLTIP = "Яркое примирение, диапазон 0 ~ 100";
Blockly.Msg.ESP32_NEOPIXEL_BRIGHTNESS_MESSAGE0 = "Светодиодная лента %1 Строить яркость на %2";

Blockly.Msg.wulinkpython_neopixel_single_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_single_MESSAGE0 = "Лента %1 светодиод № %2 R %3 G %4 B %5";

Blockly.Msg.wulinkpython_neopixel_single_gui_MESSAGE0 = "Светодиодная лента %1 %2 № Цвета %3";
Blockly.Msg.wulinkpython_neopixel_single_gui_TOOLTIP = "";

Blockly.Msg.wulinkpython_neopixel_show_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_show_MESSAGE0 = "Светодиодная лента %1 Настройки эффективные";

Blockly.Msg.wulinkpython_neopixel_off_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_off_MESSAGE0 = "светодиодная лента %1 Закрыть";

Blockly.Msg.wulinkpython_neopixel_all_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_all_MESSAGE0 = "светодиодная лента %1 максимальная яркость красный %2 зелёный %3 синий %4";

Blockly.Msg.wulinkpython_neopixel_all_gui_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_all_gui_MESSAGE0 = "светодиодная лента %1 максимальная яркость цвет %2";

Blockly.Msg.wulinkpython_image_to_oled_MESSAGE0 = "Открытая фотография %1 ширина %2 Высокий %3";
Blockly.Msg.wulinkpython_image_to_oled_TOOLTIP = "";

Blockly.Msg.wulinkpython_time_localtime_MESSAGE0 = "Местное время %1";
Blockly.Msg.wulinkpython_time_localtime_TOOLTIP =
    "Недели: возвращение 0-6, понедельник 0 и воскресенье 6\nДни: текущая дата - первый день года\nПредложите, чтобы Wi-Fi был подключен и время сети в первую очередь";

Blockly.Msg.wulinkpython_WiFi_config_MESSAGE0 = "Wi-Fi настройки %1";
Blockly.Msg.wulinkpython_WiFi_config_TOOLTIP = "netmask — маска подсети, gateway — шлюз";

Blockly.Msg.wulinkpython_WiFi_AP_config_MESSAGE0 = "AP Режим настройки %1";
Blockly.Msg.wulinkpython_WiFi_AP_config_TOOLTIP = "netmask — маска подсети, gateway — шлюз";

Blockly.Msg.wulinkpython_time_ticks_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_time_ticks_MESSAGE0 = "Время выполнения системы %1";
Blockly.Msg.wulinkpython_time_ticks_TOOLTIP = "";

// Blockly.Msg.wulinkpython_Timer_HELPURL = 'https://mpython.readthedocs.io/zh/latest/tutorials/advance/timer.html?highlight=%E5%AE%9A%E6%97%B6%E5%99%A8#id1';
Blockly.Msg.wulinkpython_Timer_HELPURL = "https://mpythonx.readthedocs.io/zh_CN/latest/blocks/index.html";

Blockly.Msg.wulinkpython_sway_xyz_MESSAGE0 = "%1 Встряхнуть mPython";
Blockly.Msg.wulinkpython_sway_xyz_TOOLTIP = "mPython лицом вверх, касайтесь клавиши «python» подход пользователя, начните трястись, справа или назад, mPYthon";

Blockly.Msg.wulinkpython_init_bluetooth_MESSAGE0 = "Инициировать имя Bluetooth %1";
Blockly.Msg.wulinkpython_init_bluetooth_TOOLTIP = "Инициировать имя Bluetooth";

Blockly.Msg.wulinkpython_OnOff_bluetooth_MESSAGE0 = "Bluetooth устройства %1 Радио";
Blockly.Msg.wulinkpython_OnOff_bluetooth_TOOLTIP = "Bluetooth устройства, включите или выключите радио.";

Blockly.Msg.wulinkpython_HID_keyboard_bluetooth_MESSAGE0 = "Клавиатура Кнопка %1";
Blockly.Msg.wulinkpython_HID_keyboard_bluetooth_TOOLTIP = "HID Клавиатура";

Blockly.Msg.wulinkpython_HID_consumer_bluetooth_MESSAGE0 = "Оборудование потребительского типа %1 состояние %2";
Blockly.Msg.wulinkpython_HID_consumer_bluetooth_TOOLTIP = "Управление аналоговым оборудованием для потребления HID, таким как пульт дистанционного управления Bluetooth";

Blockly.Msg.wulinkpython_HID_release_keyboard_bluetooth_MESSAGE0 = "Keyboard скачать ключ";
Blockly.Msg.wulinkpython_HID_release_keyboard_bluetooth_TOOLTIP = "Клавиатура";

Blockly.Msg.wulinkpython_HID_mouse_bluetooth_MESSAGE0 = "мышь %1";
Blockly.Msg.wulinkpython_HID_mouse_bluetooth_TOOLTIP = "Устройство мыши";

Blockly.Msg.wulinkpython_HID_release_mouse_bluetooth_MESSAGE0 = "Мышь ключ к освобождению";
Blockly.Msg.wulinkpython_HID_release_mouse_bluetooth_TOOLTIP = "Устройство мыши";

Blockly.Msg.wulinkpython_HID_mouse_pointer_bluetooth_MESSAGE0 = "Мышь Пойнтер Двигай x %2 y %1";
Blockly.Msg.wulinkpython_HID_mouse_pointer_bluetooth_TOOLTIP = "Указатель мыши координаты x, относительное смещение оси y, диапазон -1023 ~ 1023";

Blockly.Msg.wulinkpython_HID_keyboard_group_bluetooth_MESSAGE0 = "Клавиатура Keyboard Keyboard %1 Групповые ключи %2";
Blockly.Msg.wulinkpython_HID_keyboard_group_bluetooth_TOOLTIP = "Если вы хотите использовать несколько команд ключа, вы можете использовать «пой» или «расчет».";

Blockly.Msg.wulinkpython_HID_keyboard_part_bluetooth_MESSAGE0 = "Keyboard Group Ключи %1";
Blockly.Msg.wulinkpython_HID_keyboard_part_bluetooth_TOOLTIP = "Если вы хотите использовать несколько команд ключа, вы можете использовать «пой» или «расчет».";
Blockly.Msg.wulinkpython_HID_keyboard_part_bluetooth_HELPURL = "";

Blockly.Msg.wulinkpython_init_wifi_MESSAGE0 = "Подключить Wi-Fi Имя %1 Пароль %2";
Blockly.Msg.wulinkpython_init_wifi_TOOLTIP = "Разрешить mPython доступ к среде Wi-Fi";

Blockly.Msg.wulinkpython_dis_WiFi_MESSAGE0 = "Отключите Wi-Fi соединение";
Blockly.Msg.wulinkpython_dis_WiFi_TOOLTIP = "";

Blockly.Msg.ESP32_ENABLE_APWIFI_HELPURL =
    "https://mpython.readthedocs.io/zh/master/tutorials/basics/network/network_basics.html#ap";
Blockly.Msg.ESP32_ENABLE_APWIFI_TOOLTIP =
    "Пароль может быть пустым., Или 8 Буквы или цифры выше битов.\nРежим AP используется только для связи между mPythons и не может использоваться в качестве горячей точки для подключения других устройств к сети.";
Blockly.Msg.ESP32_ENABLE_APWIFI_MESSAGE0 = "Включить AP Режим Имя %1 Пароль %2 канал %3";

Blockly.Msg.wulinkpython_disable_APWiFi_MESSAGE0 = "Закрыть AP Режим";
Blockly.Msg.wulinkpython_disable_APWiFi_TOOLTIP = "";

Blockly.Msg.wulinkpython_ntptime_settime_MESSAGE0 = "Синхронизация сетевого времени Часовой пояс %1 таймер %2";
Blockly.Msg.wulinkpython_ntptime_settime_TOOLTIP = "NTP Time Synchronization - это технология синхронизированной сети времени.";

Blockly.Msg.wulinkpython_ntptime_timezone_E1 = "Восток 1 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E2 = "Восток 2 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E3 = "Восток 3 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E4 = "Восток 4 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E5 = "Восток 5 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E6 = "Восток 6 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E7 = "Восток 7 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E8 = "Восток 8 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E9 = "Восток 9 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E10 = "Восток 10 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E11 = "Восток 11 область";
Blockly.Msg.wulinkpython_ntptime_timezone_E12 = "Восток 12 область";
Blockly.Msg.wulinkpython_ntptime_timezone_0 = "Нулевой пояс";
Blockly.Msg.wulinkpython_ntptime_timezone_W1 = "Запад 1 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W2 = "Запад 2 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W3 = "Запад 3 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W4 = "Запад 4 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W5 = "Запад 5 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W6 = "Запад 6 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W7 = "Запад 7 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W8 = "Запад 8 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W9 = "Запад 9 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W10 = "Запад 10 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W11 = "Запад 11 область";
Blockly.Msg.wulinkpython_ntptime_timezone_W12 = "Запад 12 область";

Blockly.Msg.FILE_TO_LIST_HELPURL = "";
Blockly.Msg.FILE_TO_LIST_TOOLTIP = "Считывает текстовый файл, содержащийся в указанном пути (только в формате utf-8) и преобразуется в список, разделенный разделителем.";
Blockly.Msg.FILE_TO_LIST_MESSAGE0 = "Читать текстовые файлы %1 Как список, как %2 отдельно";

Blockly.Msg.FILE_TO_BIN_HELPURL = "";
Blockly.Msg.FILE_TO_BIN_TOOLTIP = "Считывает содержимое файла указанного пути в двоичном формате.";
Blockly.Msg.FILE_TO_BIN_MESSAGE0 = "Читать файлы %1 бинарное содержимое";

Blockly.Msg.ESP32_INIT_FILE_HELPURL = "";
Blockly.Msg.ESP32_INIT_FILE_TOOLTIP = "Инициализирует текстовый файл, создает файл, если он не существует, и опорожняет содержимое, если оно существует.";
Blockly.Msg.ESP32_INIT_FILE_MESSAGE0 = "Инициирование текстовых файлов %1";

Blockly.Msg.ESP32_WRITE_FILE_HELPURL = "";
Blockly.Msg.ESP32_WRITE_FILE_TOOLTIP = "Записывает содержимое в текстовый файл указанного пути, создавая файл, если файл не существует.";
Blockly.Msg.ESP32_WRITE_FILE_MESSAGE0 = "Текстовый файл %1 Писать %2, как %3 отдельно";

Blockly.Msg.ESP32_SDCARD_INIT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/sdcard.html#sdcard.SDCard";
Blockly.Msg.ESP32_SDCARD_INIT_TOOLTIP =
    "Sck: P13\nmosi: P15\nmiso: P14\nsdcard: P16\nУбедитесь, что GPS-вывод шины SPI физически подключен к карте micro SD и заранее отформатируйте карту mitro SD с помощью файловой системы FAT или FAT32.";
Blockly.Msg.ESP32_SDCARD_INIT_MESSAGE0 = "Инициализация SD Снято";

Blockly.Msg.ESP32_SDCARD_MOUNT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/sdcard.html#sdcard.SDCard";
Blockly.Msg.ESP32_SDCARD_MOUNT_TOOLTIP = "Вставляет SD-карту на указанный путь.";
Blockly.Msg.ESP32_SDCARD_MOUNT_MESSAGE0 = "Подключить SD-карту по пути %1";

Blockly.Msg.ESP32_ENTER = "Вернись к машине";
Blockly.Msg.ESP32_COMMA = "Запятая";
Blockly.Msg.ESP32_SEMICOLON = "Семиколон";
Blockly.Msg.ESP32_SPACE = "Космос";

Blockly.Msg.wulinkpython_wifi_clock_MESSAGE0 = "Wi-Fi Моделирование часов x %1 y %2 радиус %3";
Blockly.Msg.wulinkpython_wifi_clock_TOOLTIP = "Подключить Wi-Fi к использованию";

// Blockly.Msg.wulinkpython_def_clock_MESSAGE0 = "初始化时钟%1 x %2 y %3 半径 %4";
// Blockly.Msg.wulinkpython_def_clock_TOOLTIP = "";

// Blockly.Msg.wulinkpython_settime_clock_MESSAGE0 = "时钟%1 读取时间";
// Blockly.Msg.wulinkpython_settime_clock_TOOLTIP = "";

// Blockly.Msg.wulinkpython_draw_clear_clock_MESSAGE0 = "%1 时钟 %2";
// Blockly.Msg.wulinkpython_draw_clear_clock_TOOLTIP = "";

Blockly.Msg.wulinkpython_tinywebio_start_MESSAGE0 = "Запустить TinyWebIO Услуги %1";
Blockly.Msg.wulinkpython_tinywebio_start_TOOLTIP =
    "Сервис должен быть подключен к Wi-Fi, TinyWebIO, инструментарий mPython, который предоставляет интерфейсы удаленного управления для приложений App Inventor.";

Blockly.Msg.wulinkpython_tinywebio_client_setup_HELPURL = "";
Blockly.Msg.wulinkpython_tinywebio_client_setup_TOOLTIP =
    "На сервер передаются данные через запятую.\nbuttona/b — кнопки\ntouchpadp/y/t/h/o/n — сенсорные клавиши\nlight — освещённость\nsound — уровень звука\naccelerometer — ускорение по трём осям\nid — ID платы mPython\ntime — метка времени\npind<n> — цифровой вывод\npina<n> — аналоговый вывод\nС сервера читаются данные через запятую.\nrgb0/1/2 — светодиоды RGB\noled — дисплей OLED\nmusic — музыка\nservo<n> — сервопривод\npind<n> — цифровой вывод\npina<n> — аналоговый вывод";
Blockly.Msg.wulinkpython_tinywebio_client_setup_MESSAGE0 =
    "Настройки TinyWebIO Параметры клиента %1 TinyWebDB Адрес сервера %2 Предметы данных, опубликованные на сервере %3 Ввод данных с сервера читать %4 Интервал времени для доступа к серверам (ms) %5";

Blockly.Msg.wulinkpython_tinywebio_client_action_HELPURL = "";
Blockly.Msg.wulinkpython_tinywebio_client_action_TOOLTIP = "";
Blockly.Msg.wulinkpython_tinywebio_client_action_MESSAGE0 = "%1 TinyWebIO клиент";

Blockly.Msg.wulinkpython_tinywebio_client_action_start = "Запустить";
Blockly.Msg.wulinkpython_tinywebio_client_action_stop = "Стоп";

Blockly.Msg.ESP32_CUSTOM_CODE_HELPURL = "";
Blockly.Msg.ESP32_CUSTOM_CODE_TOOLTIP = "";
Blockly.Msg.ESP32_CUSTOM_CODE_MESSAGE0 = "%1 Свой код %2 %3";

Blockly.Msg.ESP32_CUSTOM_TYPE_IMPORT = "поверх остальных";
Blockly.Msg.ESP32_CUSTOM_TYPE_NORMAL = "обычный";

Blockly.Msg.wulinkpython_servo_angle0_MESSAGE0 = "Сервопривод %1 угол %2";
Blockly.Msg.wulinkpython_servo_angle_MESSAGE0 = "Сервопривод %1 угол %2 пульсовая спрайтность %3 до %4 Максимальный угол %5";
Blockly.Msg.wulinkpython_servo_angle_TOOLTIP =
    "Powerline Vcc (Red) соединяет порт питания V, заземление GND (Brown) соединяется с подстанцией G, линия управляющего сигнала (Orange) соединяет выбранный вывод GPIO";

Blockly.Msg.wulinkpython_dh11_hum_tem_HELPURL = "https://haohaodada.com/new/learning_show.php?id=257";
Blockly.Msg.wulinkpython_dh11_hum_tem_MESSAGE0 = "DHT11 %1 %2";
Blockly.Msg.wulinkpython_dh11_hum_tem_TOOLTIP = "Connect Power Port V, - Connect Subway G, невыбранный GPIo pin (т.е. выберите вывод GPIO) на DHT11";

Blockly.Msg.ESP32_DH22_HUM_TEM_MESSAGE0 = "DHT22 %1 %2";
Blockly.Msg.ESP32_DH22_HUM_TEM_TOOLTIP = "";
Blockly.Msg.ESP32_DH22_HUM_TEM_HELPURL = "https://mpython.readthedocs.io/zh/latest/classic/dht11.html?highlight=DHT";

Blockly.Msg.ESP32_DHTXX_MESSAGE0 = "DHTXX %1 %2";
Blockly.Msg.ESP32_DHTXX_TOOLTIP = "";
Blockly.Msg.ESP32_DHTXX_HELPURL = "";

Blockly.Msg.wulinkpython_music_note_MESSAGE0 = "нота %1 %2 : %3";
Blockly.Msg.wulinkpython_music_note_TOOLTIP = "Нота, например C4:4";

// Blockly.Msg.wulinkpython_return_list_MESSAGE0 ='列表 %1 = [ %2 ]';
Blockly.Msg.wulinkpython_return_list_MESSAGE0 = "Определить список %1 = %2";
Blockly.Msg.wulinkpython_return_list_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_Show_MESSAGE0 = "OLED Показать эффект";
Blockly.Msg.wulinkpython_display_Show_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_DispChar_MESSAGE0 = "OLED Показать текст x %1 y %2 содержимое %3 Режим %4";
Blockly.Msg.wulinkpython_display_DispChar_TOOLTIP = "OLED разрешение 128x64";
Blockly.Msg.wulinkpython_display_DispChar_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/mpython.html?highlight=oled#oled.DispChar";

Blockly.Msg.wulinkpython_display_DispChar_5lines_MESSAGE0 = "OLED № %1 Дисплей Line %2 Режим %3";
Blockly.Msg.wulinkpython_display_DispChar_5lines_TOOLTIP = "OLED разрешение 128x64";
Blockly.Msg.wulinkpython_line1 = "1";
Blockly.Msg.wulinkpython_line2 = "2";
Blockly.Msg.wulinkpython_line3 = "3";
Blockly.Msg.wulinkpython_line4 = "4";
Blockly.Msg.wulinkpython_line5 = "5";
Blockly.Msg.ESP32_CLEAR_DISPCHAR_5LINES_MESSAGE0 = "OLED Очистить первый %1 строка";
Blockly.Msg.ESP32_CLEAR_DISPCHAR_5LINES_TOOLTIP = "OLED разрешение 128x64";
Blockly.Msg.ESP32_CLEAR_DISPCHAR_5LINES_HELPURL = "";

Blockly.Msg.wulinkpython_display_fill_0 = "Очистить";
Blockly.Msg.wulinkpython_display_fill_1 = "Полная яркость";
Blockly.Msg.wulinkpython_display_invert_0 = "Чёрный фон";
Blockly.Msg.wulinkpython_display_invert_1 = "Белый фон";
Blockly.Msg.wulinkpython_display_show = "Применить";
Blockly.Msg.wulinkpython_display_fill_MESSAGE0 = "OLED Отображение %1";
Blockly.Msg.wulinkpython_display_fill_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_pixel_0 = "Тёмный";
Blockly.Msg.wulinkpython_display_pixel_1 = "Вкл.";
Blockly.Msg.wulinkpython_display_pixel_MESSAGE0 = "OLED Рисуй x %1 y %2 равно %3";
Blockly.Msg.wulinkpython_display_pixel_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_hline_0 = "Стереть";
Blockly.Msg.wulinkpython_display_hline_1 = "Рисовать";
Blockly.Msg.wulinkpython_display_hline_MESSAGE0 = "OLED %1 Горизонтальная линия %2 x %3  y %4 Длина %5";
Blockly.Msg.wulinkpython_display_hline_TOOLTIP = "";

Blockly.Msg.wulinkpython_ProgressBar_MESSAGE0 = "OLED Индикатор прогресса %1 x %2  y %3 ширина %4 Высокий %5 Прогресс %6";
Blockly.Msg.wulinkpython_ProgressBar_TOOLTIP = "";

Blockly.Msg.wulinkpython_stripBar_MESSAGE0 = "OLED колонны %1 x %2  y %3 ширина %4 Высокий %5 Прогресс %6";
Blockly.Msg.wulinkpython_stripBar_TOOLTIP = "";

Blockly.Msg.ESP32_QR_CODE_HELPURL = "https://mpython.readthedocs.io/zh/master/library/mPython/gui.html#gui.UI.qr_code";
Blockly.Msg.ESP32_QR_CODE_TOOLTIP = "";
Blockly.Msg.ESP32_QR_CODE_MESSAGE0 = "OLED — в точке X %1 Y %2 QR-код %3 размер %4";

Blockly.Msg.ESP32_DISPLAY_MODE_0 = "Стереть";
Blockly.Msg.ESP32_DISPLAY_MODE_1 = "Рисовать";

Blockly.Msg.ESP32_DISPLAY_HOLLOW = "Контур";
Blockly.Msg.ESP32_DISPLAY_SOLID = "Заливка";

Blockly.Msg.ESP32_DISPLAY_HVLINE_MESSAGE0 = "OLED %1 %2 Линия %3 x %4 y %5 Длина %6";
Blockly.Msg.ESP32_DISPLAY_HVLINE_TOOLTIP = "";

Blockly.Msg.ESP32_DISPLAY_SHAPE_RECT_MESSAGE0 = "OLED %1 %2 прямоугольник %3 x %4 y %5 ширина %6 Высокий %7";
Blockly.Msg.ESP32_DISPLAY_SHAPE_RECT_TOOLTIP = "";

Blockly.Msg.ESP32_DISPLAY_SHAPE_CIRCLE_MESSAGE0 = "OLED %1 %2 Круг %3 x %4 y %5 радиус %6";
Blockly.Msg.ESP32_DISPLAY_SHAPE_CIRCLE_TOOLTIP = "";

Blockly.Msg.ESP32_DISPLAY_SHAPE_TRIANGLE_MESSAGE0 = "OLED %1 %2 Треугольник %3 x1 %4 y1 %5 x2 %6 y2 %7 x3 %8 y3 %9";
Blockly.Msg.ESP32_DISPLAY_SHAPE_TRIANGLE_TOOLTIP = "";

Blockly.Msg.ESP32_RGB_0 = "0 #";
Blockly.Msg.ESP32_RGB_1 = "1 #";
Blockly.Msg.ESP32_RGB_2 = "2 #";
Blockly.Msg.ESP32_RGB_ALL = "Все";

Blockly.Msg.ESP32_SET_RGB_LIST_COLOR_MESSAGE0 = "настройки %1 RGB цвет светодиода %2";
Blockly.Msg.ESP32_SET_RGB_LIST_COLOR_TOOLTIP = "При 1/30 исходной яркости лучше заметна разница цветов.";

Blockly.Msg.ESP32_SET_RGB_LIST_NUMBER_MESSAGE0 = "настройки %1 RGB цвет светодиода R %2 G %3 B %4";
Blockly.Msg.ESP32_SET_RGB_LIST_NUMBER_TOOLTIP = "При 1/30 исходной яркости лучше заметна разница цветов.";

Blockly.Msg.ESP32_OFF_RGB_LIST_MESSAGE0 = "Закрыть %1 RGB Свет";
Blockly.Msg.ESP32_OFF_RGB_LIST_TOOLTIP = "";

Blockly.Msg.ESP32_MUSIC_PLAY_MESSAGE0 = "воспроизвести музыку %1 Вывод %2";
Blockly.Msg.ESP32_MUSIC_PLAY_TOOLTIP = "воспроизвести встроенную мелодию";

Blockly.Msg.ESP32_MUSIC_PLAY_UNTIL_END_MESSAGE0 = "Воспроизвести музыку %1 Пока не закончит, Вывод %2";
Blockly.Msg.ESP32_MUSIC_PLAY_UNTIL_END_TOOLTIP = "воспроизвести встроенную мелодию";

Blockly.Msg.ESP32_MUSIC_GE_CHANG_ZU_GUO = "Пойте страну";
Blockly.Msg.ESP32_MUSIC_DONG_FANG_HONG = "Восточный красный";
Blockly.Msg.ESP32_MUSIC_CAI_YUN_ZHUI_YUE = "Облака гонятся за Луной";
Blockly.Msg.ESP32_MUSIC_ZOU_JIN_XIN_SHI_DAI = "*Вступая в новую эру*";
Blockly.Msg.ESP32_MUSIC_MO_LI_HUA = "Жасмин";
Blockly.Msg.ESP32_MUSIC_YI_MENG_SHAN_XIAO_DIAO = "Монах - это маленькая мелодия";

Blockly.Msg.wulinkpython_display_vline_MESSAGE0 = "OLED %1 Вертикальная линия %2 x %3  y %4 Длина %5";
Blockly.Msg.wulinkpython_display_vline_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_line_MESSAGE0 = "OLED %1 Линия %2 x1 %3  y1 %4 до x2 %5 y2 %6";
Blockly.Msg.wulinkpython_display_line_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_rect_MESSAGE0 = "OLED %1 рамка %2 x %3 y %4 ширина %5 Высокий %6";
Blockly.Msg.wulinkpython_display_rect_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_RoundRect_MESSAGE0 = "OLED %1 Arc Angle Border %2 x %3  y %4 ширина %5 Высокий %6 радиус %7";
Blockly.Msg.wulinkpython_display_RoundRect_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_fill_rect_MESSAGE0 = "OLED %1 прямоугольник %2 x %3 y %4 ширина %5 Высокий %6 ";
Blockly.Msg.wulinkpython_display_fill_rect_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_fill_circle_MESSAGE0 = "OLED %1 Твердый круг %2 x %3  y %4 радиус %5";
Blockly.Msg.wulinkpython_display_fill_circle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_circle_MESSAGE0 = "OLED %1 Пустой круг %2 x %3  y %4 радиус %5";
Blockly.Msg.wulinkpython_display_circle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_triangle_MESSAGE0 = "OLED %1 Пустой треугольник %2 x %3  y %4 x2 %5  y2 %6 x3 %7  y3 %8";
Blockly.Msg.wulinkpython_display_triangle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_fill_triangle_MESSAGE0 = "OLED %1 Твердый треугольник %2 x %3  y %4 x2 %5  y2 %6 x3 %7  y3 %8";
Blockly.Msg.wulinkpython_display_fill_triangle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_Bitmap_MESSAGE0 = "OLED %1 изображение X %2 Y %3 ширина %4 высота %5 данные HEX %6";
Blockly.Msg.wulinkpython_display_Bitmap_TOOLTIP = "Данные 16 цифр в местоположении, указанном на OLED-экране";

Blockly.Msg.ESP32_GET_PBM_DATA_MESSAGE0 = "Получение внутреннего изображения %1 Режим %2";
Blockly.Msg.ESP32_GET_PBM_DATA_TOOLTIP =
    "Поддерживает одноцветные файлы изображений в формате *.pbm или *,bmp, извлекает данные файла изображений указанного пути и возвращает объект метагруппы.";
Blockly.Msg.ESP32_GET_PBM_DATA_HELPURL = "https://mpython.readthedocs.io/zh/master/library/mPython/gui.html#image";

Blockly.Msg.ESP32_GET_PBM_DATA_CUSTOM_MESSAGE0 = "Настройка %1 Режим %2";

Blockly.Msg.ESP32_DISPLAY_PBM_DATA_MESSAGE0 = "в точке x %1 y %2 показать изображение %3";
Blockly.Msg.ESP32_DISPLAY_PBM_DATA_TOOLTIP = "Нехронные файлы изображений, поддерживающие *.pbm или *, формат bmp";
Blockly.Msg.ESP32_DISPLAY_PBM_DATA_HELPURL = "https://mpython.readthedocs.io/zh/master/library/mPython/gui.html#image";

Blockly.Msg.ESP32_BITMAP_FROM_FILE_MESSAGE0 = "в точке x %1 y %2 показать изображение %5 ширина %3 Высокий %4";
Blockly.Msg.ESP32_BITMAP_FROM_FILE_TOOLTIP = "";
Blockly.Msg.ESP32_BITMAP_FROM_FILE_HELPURL = "";

Blockly.Msg.wulinkpython_horizontal = "Горизонтально";
Blockly.Msg.wulinkpython_vertical = "Вертикально";
Blockly.Msg.wulinkpython_display_FrameBuffer_MESSAGE0 = "Строить каркас Списки %1 длина %2 ширина %3 Режим сканирования %4";
Blockly.Msg.wulinkpython_display_FrameBuffer_TOOLTIP = "Создайте кэш-кассу 128x64 для хранения кадра с помощью изображения для извлечения списка данных модели.";
/*
Blockly.Msg.ESP32_DISPLAY_DIGIFACE_FONT_MESSAGE0 = '在坐标 x %1  y %2 显示数码管字体 %3 大小 %4';
Blockly.Msg.ESP32_DISPLAY_DIGIFACE_FONT_TOOLTIP = '';
Blockly.Msg.ESP32_DISPLAY_DIGIFACE_FONT_HELPURL = '';
*/
Blockly.Msg.ESP32_FONT_DIGIFACE_11 = "Имитация индикатора 11 пиксель";
Blockly.Msg.ESP32_FONT_DIGIFACE_16 = "Имитация индикатора 16 пиксель";
Blockly.Msg.ESP32_FONT_DIGIFACE_21 = "Имитация индикатора 21 пиксель";
Blockly.Msg.ESP32_FONT_DIGIFACE_30 = "Имитация индикатора 30 пиксель";
Blockly.Msg.ESP32_FONT_DIGIFACE_44 = "Имитация индикатора 44 пиксель";
Blockly.Msg.ESP32_FONT_DIGIFACE_IT_30 = "Имитировать LED дисплей курсивом 30 пикселей";
Blockly.Msg.ESP32_FONT_DIGIFACE_IT_42 = "Имитировать LED дисплей курсивом 42 пикселя";
Blockly.Msg.ESP32_FONT_DVSM_12 = "DejaVu Sans Mono 12 пикселей";
Blockly.Msg.ESP32_FONT_DVSM_16 = "DejaVu Sans Mono 16 пикселей";
Blockly.Msg.ESP32_FONT_DVSM_21 = "DejaVu Sans Mono 21 пиксель";
Blockly.Msg.ESP32_FONT_DVSMB_12 = "DejaVu Sans Mono в 12 пикселях";
Blockly.Msg.ESP32_FONT_DVSMB_16 = "DejaVu Sans Mono в 16 пикселях";
Blockly.Msg.ESP32_FONT_DVSMB_21 = "DejaVu Sans Mono в 21 пикселе";

Blockly.Msg.ESP32_FONT_WRAP = "перенос строки";
Blockly.Msg.ESP32_FONT_NO_WRAP = "Без переноса";

Blockly.Msg.ESP32_FACE_1 = "сердце";
Blockly.Msg.ESP32_FACE_2 = "Сердце (маленькое)";
Blockly.Msg.ESP32_FACE_3 = "радостный";
Blockly.Msg.ESP32_FACE_4 = "Улыбка";
Blockly.Msg.ESP32_FACE_5 = "Грусть";
Blockly.Msg.ESP32_FACE_6 = "Замешательство";
Blockly.Msg.ESP32_FACE_7 = "Злость";
Blockly.Msg.ESP32_FACE_8 = "Сон";
Blockly.Msg.ESP32_FACE_9 = "Удивление";
Blockly.Msg.ESP32_FACE_10 = "Дурашливость";
Blockly.Msg.ESP32_FACE_11 = "Восторг";
Blockly.Msg.ESP32_FACE_12 = "Скука";
Blockly.Msg.ESP32_FACE_ROCK = "Рок";
Blockly.Msg.ESP32_FACE_PAPER = "Ткань";
Blockly.Msg.ESP32_FACE_SCISSORS = "ножницы";
Blockly.Msg.ESP32_FACE_ROCK_S = "Рок (маленький)";
Blockly.Msg.ESP32_FACE_PAPER_S = "(маленький)";
Blockly.Msg.ESP32_FACE_SCISSORS_S = "Ножницы (маленькие)";

Blockly.Msg.ESP32_DISPLAY_FONT_MESSAGE0 = "В точке x %1 y %2 Отображение %3 как %4 Шрифты %5";
Blockly.Msg.ESP32_DISPLAY_FONT_TOOLTIP = "";
Blockly.Msg.ESP32_DISPLAY_FONT_HELPURL = "";

Blockly.Msg.wulinkpython_front = "Прямое";
Blockly.Msg.wulinkpython_reverse = "Инверсия";
Blockly.Msg.wulinkpython_display_blit_MESSAGE0 = "Показать кадры координаты x %1  y %2";
Blockly.Msg.wulinkpython_display_blit_TOOLTIP = "";

Blockly.Msg.wulinkpython_front_reverse_MESSAGE0 = "Пиксели bit %1";
Blockly.Msg.wulinkpython_front_reverse_TOOLTIP = "Перед тем как выставить";

Blockly.Msg.wulinkpython_images_append_MESSAGE0 = "Анимационный дисплей с номерами кадров %1 период %2 длина %3 ширина %4";
Blockly.Msg.wulinkpython_images_append_TOOLTIP =
    "Изображение pbm, загруженное в mPython, должно быть названо IMAGE. Номер с суффиксом pb m. e. g. IMADE.1.pbm. Число кадра 7 с 1 по 7.";

Blockly.Msg.wulinkpython_button_is_pressed_MESSAGE0 = "Кнопка %1 Нажато";
Blockly.Msg.wulinkpython_button_is_pressed_TOOLTIP = "";

Blockly.Msg.wulinkpython_button_both_pressed_MESSAGE0 = "AB Нажми на кнопки";
Blockly.Msg.wulinkpython_button_both_pressed_TOOLTIP = "";

Blockly.Msg.wulinkpython_touchPad_value_MESSAGE0 = "Кнопка %1 Прикоснулся";
Blockly.Msg.wulinkpython_touchPad_value_TOOLTIP = "";

Blockly.Msg.wulinkpython_touchPad_value_num_MESSAGE0 = "Кнопка %1 Прикоснуться к ценности";
Blockly.Msg.wulinkpython_touchPad_value_num_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_DS18B20_MESSAGE0 = "DS18B20 Водонепроницаемые датчики температуры Вывод %1";
Blockly.Msg.wulinkpython_read_DS18B20_TOOLTIP = "";
Blockly.Msg.wulinkpython_read_DS18B20_HELPURL = "https://haohaodada.com/new/learning_show.php?id=387";

Blockly.Msg.wulinkpython_read_NTC_MESSAGE0 = "NTC датчик температуры Вывод %1";
Blockly.Msg.wulinkpython_read_NTC_TOOLTIP = "";
Blockly.Msg.wulinkpython_read_NTC_HELPURL = "";

Blockly.Msg.wulinkpython_set_relay_MESSAGE0 = "Установите числовое значение реле для %1";
Blockly.Msg.wulinkpython_set_relay_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_analog_MESSAGE0 = "Прочитать вывод %1 аналоговое значение";
Blockly.Msg.wulinkpython_read_analog_TOOLTIP = "Результат 0~4095";

Blockly.Msg.wulinkpython_read_voltage_MESSAGE0 = "Прочитать вывод %1 Значение давления (uV)";
Blockly.Msg.wulinkpython_read_analog_TOOLTIP = "0~3300 в uV";

Blockly.Msg.wulinkpython_set_analog_MESSAGE0 = "Настроить вывод %2 заполнение %1";
Blockly.Msg.wulinkpython_set_analog_TOOLTIP =
    "Диапазон циклов 0-1023, частота по умолчанию 1 кГц.\nЛюбой GPS может быть PWM-ножом, нумерующим GPIO, но только 4-х лучевой PWm может быть открыт.";
Blockly.Msg.wulinkpython_set_pwm_MESSAGE0 = "Настроить вывод %2 частота %1 заполнение %3";
Blockly.Msg.wulinkpython_set_pwm_TOOLTIP =
    "Диапазон частот 1Hz~40MHz, диапазон заполнения 0~1023.\nЛюбой GPS может быть PWM-ножом, нумерующим GPIO, но только 4-х лучевой PWm может быть открыт.";

Blockly.Msg.wulinkpython_set_analog_led_MESSAGE0 = "Настройки LED Легкость (0~100) %1 в %2";
Blockly.Msg.wulinkpython_set_frequency_MESSAGE0 = "Настроить вывод %2 частота %1 заполнение %3";
Blockly.Msg.wulinkpython_set_frequency_TOOLTIP = "Выход моделирования - это сигнал, который проходит через выходной вывод IO GPIO, выводит заданное значение напряжения или PWM.";

Blockly.Msg.wulinkpython_set_RGB_MESSAGE0 = "настройки %1 № RGB цвет светодиода R %2 G %3 B %4";
Blockly.Msg.wulinkpython_set_RGB_TOOLTIP = "При 1/30 исходной яркости лучше заметна разница цветов.";

Blockly.Msg.wulinkpython_set_RGB_color_MESSAGE0 = "настройки %1 № RGB цвет светодиода %2";
Blockly.Msg.wulinkpython_set_RGB_color_TOOLTIP = "При 1/30 исходной яркости лучше заметна разница цветов.";

Blockly.Msg.wulinkpython_set_RGB_all_MESSAGE0 = "Настройка RGB цвет светодиода R %1 G %2 B %3";
Blockly.Msg.wulinkpython_set_RGB_all_TOOLTIP = "При 1/30 исходной яркости лучше заметна разница цветов.";

Blockly.Msg.wulinkpython_set_RGB_color_all_MESSAGE0 = "Настройка RGB цвет светодиода %1";
Blockly.Msg.wulinkpython_set_RGB_color_all_TOOLTIP = "При 1/30 исходной яркости лучше заметна разница цветов.";

Blockly.Msg.wulinkpython_fresh_RGB_MESSAGE0 = "RGB Световые установки эффективны";
Blockly.Msg.wulinkpython_fresh_RGB_TOOLTIP = "";

Blockly.Msg.wulinkpython_off_RGB_MESSAGE0 = "Закрыть RGB Свет";
Blockly.Msg.wulinkpython_off_RGB_TOOLTIP = "";

Blockly.Msg.wulinkpython_buzz_state_MESSAGE0 = "Хватит играть музыку";
Blockly.Msg.wulinkpython_buzz_state_TOOLTIP = "";

Blockly.Msg.wulinkpython_buzz_freq_MESSAGE0 = "Играйте непрерывные мелодии %1 Вывод %2";
Blockly.Msg.wulinkpython_buzz_freq_TOOLTIP = "";

Blockly.Msg.wulinkpython_buzz_tone_MESSAGE0 = "воспроизвести тон %1";
Blockly.Msg.wulinkpython_buzz_tone_TOOLTIP = "";

Blockly.Msg.ESP32_MUSIC_TONE_TEMPO_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_TONE_TEMPO_TOOLTIP = "По умолчанию: mPython P6 вывод GPIO";
Blockly.Msg.ESP32_MUSIC_TONE_TEMPO_MESSAGE0 = "Играть в игры %1 Вывод %2";

Blockly.Msg.ESP32_MUSIC_TONE_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_TONE_TOOLTIP = "";
Blockly.Msg.ESP32_MUSIC_TONE_MESSAGE0 = "Звучит %1";

Blockly.Msg.ESP32_MUSIC_MUSICAL_NOTE_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_MUSICAL_NOTE_TOOLTIP = "";
Blockly.Msg.ESP32_MUSIC_MUSICAL_NOTE_MESSAGE0 = "нота %1 такт %2";

Blockly.Msg.ESP32_MUSIC_TICK_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_TICK_TOOLTIP = "";
Blockly.Msg.ESP32_MUSIC_TICK_MESSAGE0 = "такт %1";

Blockly.Msg.ESP32_4_LINES_HELPURL = "";
Blockly.Msg.ESP32_4_LINES_TOOLTIP = "";
Blockly.Msg.ESP32_4_LINES_MESSAGE0 = "%1";

Blockly.Msg.NUMBER_1 = "1";
Blockly.Msg.NUMBER_1_2 = "1/2";
Blockly.Msg.NUMBER_1_4 = "1/4";
Blockly.Msg.NUMBER_2 = "2";
Blockly.Msg.NUMBER_4 = "4";

Blockly.Msg.wulinkpython_read_sound_MESSAGE0 = "Звуковая ценность";
Blockly.Msg.wulinkpython_read_sound_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_light_MESSAGE0 = "Световая ценность";
Blockly.Msg.wulinkpython_read_light_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_pir_MESSAGE0 = "Инфракрасный";
Blockly.Msg.wulinkpython_read_pir_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_ntc_MESSAGE0 = "Температура NTC нагревательного модуля";
Blockly.Msg.wulinkpython_read_ntc_TOOLTIP = "";

Blockly.Msg.wulinkpython_accelerometer_get_MESSAGE0 = "%1 ускорение по оси";
Blockly.Msg.wulinkpython_accelerometer_get_TOOLTIP = "";
Blockly.Msg.wulinkpython_accelerometer_get_z_MESSAGE0 = "Z ускорение по оси";
Blockly.Msg.wulinkpython_accelerometer_get_z_TOOLTIP = "";
Blockly.Msg.wulinkpython_accelerometer_get_y_MESSAGE0 = "Y ускорение по оси";
Blockly.Msg.wulinkpython_accelerometer_get_y_TOOLTIP = "";
Blockly.Msg.wulinkpython_accelerometer_get_x_MESSAGE0 = "X ускорение по оси";
Blockly.Msg.wulinkpython_accelerometer_get_x_TOOLTIP = "";

Blockly.Msg.ESP32_ACCELEROMETER_RANGE_2G = "±2g";
Blockly.Msg.ESP32_ACCELEROMETER_RANGE_4G = "±4g";
Blockly.Msg.ESP32_ACCELEROMETER_RANGE_8G = "±8g";
Blockly.Msg.ESP32_ACCELEROMETER_RANGE_16G = "±16g";

Blockly.Msg.ESP32_ACCELEROMETER_RES_10_BIT = "10bits";
Blockly.Msg.ESP32_ACCELEROMETER_RES_12_BIT = "12bits";
Blockly.Msg.ESP32_ACCELEROMETER_RES_14_BIT = "14bits";

Blockly.Msg.ESP32_ACCELEROMETER_SET_RANGE_TOOLTIP = "Устанавливает диапазон ускорений, по умолчанию ±2g.";
Blockly.Msg.ESP32_ACCELEROMETER_SET_RANGE_MESSAGE0 = "Установить диапазон ускорения для %1";

Blockly.Msg.ESP32_ACCELEROMETER_SET_RESOLUSTION_TOOLTIP = "Устанавливает разрешение ускорения, по умолчанию 10 бит.";
Blockly.Msg.ESP32_ACCELEROMETER_SET_RESOLUSTION_MESSAGE0 = "Ускорение разрешения %1";

Blockly.Msg.ESP32_ACCELEROMETER_SET_OFFSET_TOOLTIP =
    "Калибровочный акселерометр. 3 топоры (x,y,z) Отклонение ускорителя.\nВ целом калибровка не требуется и только при наличии значительного отклонения ускорения.\nx, y, z Для корректировки разделяющей ценности, Неограниченные масштабы ±1g.\nПримечание: данные калибровки не будут сохранены после выключения питания.";
Blockly.Msg.ESP32_ACCELEROMETER_SET_OFFSET_MESSAGE0 = "Значение ускорения калибровки %1 X смещение оси %2 Y смещение оси %3 Z смещение оси %4";

Blockly.Msg.ESP32_MAGNETIC_GET_AXIS_TOOLTIP = "Только для mPython версии 2.0 и новее";
Blockly.Msg.ESP32_MAGNETIC_GET_AXIS_MESSAGE0 = "%1 ось магнитный";

Blockly.Msg.ESP32_MAGNETIC_GET_HEADING_TOOLTIP = "Только для mPython версии 2.0 и новее";
Blockly.Msg.ESP32_MAGNETIC_GET_HEADING_MESSAGE0 = "Направление компаса";

Blockly.Msg.ESP32_MAGNETIC_CALIBRATE_TOOLTIP = "Только для mPython версии 2.0 и новее";
Blockly.Msg.ESP32_MAGNETIC_CALIBRATE_MESSAGE0 = "Калибровочный компас";

Blockly.Msg.ESP32_MAGNETIC_PEELING_TOOLTIP = "Только для mPython версии 2.0 и новее";
Blockly.Msg.ESP32_MAGNETIC_PEELING_MESSAGE0 = "Удалите магнитное поле текущей среды";

Blockly.Msg.ESP32_MAGNETIC_GET_FIELD_STRENGTH_TOOLTIP = "Только для mPython версии 2.0 и новее";
Blockly.Msg.ESP32_MAGNETIC_GET_FIELD_STRENGTH_MESSAGE0 = "Магнитная сила";

Blockly.Msg.ESP32_TILT_ANGLE_HELPURL = "";
Blockly.Msg.ESP32_TILT_ANGLE_TOOLTIP = "";
Blockly.Msg.ESP32_TILT_ANGLE_MESSAGE0 = "%1 Наклон оси";

Blockly.Msg.wulinkpython_random_choice_MESSAGE0 = "Возврат случайного входа %1";
Blockly.Msg.wulinkpython_random_choice_TOOLTIP = "Возвращает случайные элементы в список или строку в формате String";

Blockly.Msg.MACHINE_TIME_PULSE_US_HELPURL = "";
Blockly.Msg.MACHINE_TIME_PULSE_US_MESSAGE0 = "%1 внешний %2 Продолжительность уровня электроэнергии (мкс)";
Blockly.Msg.MACHINE_TIME_PULSE_US_TOOLTIP = "";

Blockly.Msg.wulinkpython_i2c_init_MESSAGE0 = "Инициализация I2C Скорость, бод %1";
Blockly.Msg.wulinkpython_i2c_init_TOOLTIP = "SCL Вывод 19,SDA Вывод 20, С внутренней стороны OLED Поделиться с датчиками ускорителя I2C шина";

Blockly.Msg.wulinkpython_dev_i2c_init_MESSAGE0 = "Аппаратный I2C SCL %2 SDA %3 Скорость, бод %1";
Blockly.Msg.wulinkpython_dev_i2c_init_TOOLTIP = "SCL Вывод IO05,SDA Вывод IO04, с внутренним OLED общий I2C шина";
Blockly.Msg.wulinkpython_dev_i2c_init_HELPURL = "";

Blockly.Msg.wulinkpython_i2c_read_write_MESSAGE0 = "Аппаратный I2C Адрес %1 Записать %2";
Blockly.Msg.wulinkpython_i2c_read_write_TOOLTIP = "Адрес:Number\nОригинальное название: Number, String";

Blockly.Msg.wulinkpython_i2c_readfrom_MESSAGE0 = "Аппаратный I2C Адрес %1 Читать bytes количество %2";
Blockly.Msg.wulinkpython_i2c_readfrom_TOOLTIP = "Адрес:Number\nВозвращение: строка байтов объектов для чтения данных";

Blockly.Msg.wulinkpython_i2c_scan_TOOLTIP = "Возвращает массивный объект";
Blockly.Msg.wulinkpython_i2c_scan_MESSAGE0 = "Результаты поиска I²C";

Blockly.Msg.wulinkpython_dev_softi2c_init_MESSAGE0 = "программный I2C %4 SCL %2 SDA %3 Скорость, бод %1";
Blockly.Msg.wulinkpython_dev_softi2c_init_TOOLTIP = "SCL Вывод IO05,SDA Вывод IO04, с внутренним OLED общий I2C шина";
Blockly.Msg.wulinkpython_dev_softi2c_init_HELPURL = "";

Blockly.Msg.wulinkpython_softi2c_read_write_MESSAGE0 = "программный I2C %3 Адрес %1 Записать %2";
Blockly.Msg.wulinkpython_softi2c_read_write_TOOLTIP = "Адрес:Number\nОригинальное название: Number, String";

Blockly.Msg.wulinkpython_softi2c_readfrom_MESSAGE0 = "программный I2C %3 Адрес %1 Читать bytes количество %2";
Blockly.Msg.wulinkpython_softi2c_readfrom_TOOLTIP = "Адрес:Number\nВозвращение: строка байтов объектов для чтения данных";

Blockly.Msg.wulinkpython_softi2c_scan_TOOLTIP = "Возвращает массивный объект";
Blockly.Msg.wulinkpython_softi2c_scan_MESSAGE0 = "программный I2C %1 результат поиска";

Blockly.Msg.wulinkpython_print_MESSAGE0 = "Отладка выхода %1";
Blockly.Msg.wulinkpython_print_TOOLTIP = "Отладка через UART, выходная строка";

Blockly.Msg.ESP32_PRINT_TO_CHART_TOOLTIP = "";
Blockly.Msg.ESP32_PRINT_TO_CHART_EMPTY_TITLE = "Вывести данные на график";
Blockly.Msg.ESP32_PRINT_TO_CHART_INPUT_WITH = "Вывести данные на график";
Blockly.Msg.ESP32_PRINT_TO_CHART_ITEM_TITLE = "Данные";
Blockly.Msg.ESP32_PRINT_TO_CHART_ITEM_TOOLTIP = "";
Blockly.Msg.ESP32_PRINT_TO_CHART_CONTAINER_TITLE_ADD = "Содержание данных";
Blockly.Msg.ESP32_PRINT_TO_CHART_CONTAINER_TOOLTIP = "";

Blockly.Msg.ESP32_INIT_CHART_TOOLTIP = "";
Blockly.Msg.ESP32_INIT_CHART_EMPTY_TITLE = "задать заголовки столбцов графика";
Blockly.Msg.ESP32_INIT_CHART_INPUT_WITH = "задать заголовки столбцов графика";
Blockly.Msg.ESP32_INIT_CHART_ITEM_TITLE = "Название";
Blockly.Msg.ESP32_INIT_CHART_ITEM_TOOLTIP = "";
Blockly.Msg.ESP32_INIT_CHART_CONTAINER_TITLE_ADD = "Название колонки данных";
Blockly.Msg.ESP32_INIT_CHART_CONTAINER_TOOLTIP = "";

Blockly.Msg.ESP32_MS = "мс";
Blockly.Msg.ESP32_US = "мкс";

Blockly.Msg.ESP32_TIME_DIFFERENCE_HELPURL = "";
Blockly.Msg.ESP32_TIME_DIFFERENCE_MESSAGE0 = "Получить маржу за два часа %1 Меньше %2";
Blockly.Msg.ESP32_TIME_DIFFERENCE_TOOLTIP = "Измерение цикла между ticks_ms(), tiks_us()";

Blockly.Msg.ESP32_TYPE_HELPURL = "";
Blockly.Msg.ESP32_TYPE_MESSAGE0 = "Значение %1 Тип";
Blockly.Msg.ESP32_TYPE_TOOLTIP = "";

Blockly.Msg.ESP32_TYPE_IS_HELPURL = "";
Blockly.Msg.ESP32_TYPE_IS_MESSAGE0 = "Значение %1 Типа есть %2";
Blockly.Msg.ESP32_TYPE_IS_TOOLTIP = "";

Blockly.Msg.ESP32_EVAL_HELPURL = "";
Blockly.Msg.ESP32_EVAL_MESSAGE0 = "Вычислить выражение %1 Итоги";
Blockly.Msg.ESP32_EVAL_TOOLTIP = "Вычисляет выражение строки и возвращает результат";

Blockly.Msg.ESP32_RETURN_HELPURL = "";
Blockly.Msg.ESP32_RETURN_MESSAGE0 = "Назад %1";
Blockly.Msg.ESP32_RETURN_TOOLTIP = "";

Blockly.Msg.ESP32_WIFI_ALL_CONFIG_HELPURL = "";
Blockly.Msg.ESP32_WIFI_ALL_CONFIG_MESSAGE0 = "Информация о конфигурации Wi-Fi";
Blockly.Msg.ESP32_WIFI_ALL_CONFIG_TOOLTIP = "Возвращает всю информацию о конфигурации Wi-Fi в метагруппе";

Blockly.Msg.ESP32_WIFI_AP_ALL_CONFIG_HELPURL = "";
Blockly.Msg.ESP32_WIFI_AP_ALL_CONFIG_MESSAGE0 = "AP Режим настройки";
Blockly.Msg.ESP32_WIFI_AP_ALL_CONFIG_TOOLTIP = "Возвращает всю информацию о конфигурации режима AP в метагруппе";

Blockly.Msg.ESP32_WIFI_ISCONNECTED_HELPURL = "";
Blockly.Msg.ESP32_WIFI_ISCONNECTED_MESSAGE0 = "Подключен к Wi-Fi";
Blockly.Msg.ESP32_WIFI_ISCONNECTED_TOOLTIP = "";

Blockly.Msg.ESP32_INIT_ASSISTANT_WIFI_HELPURL = "";
Blockly.Msg.ESP32_INIT_ASSISTANT_WIFI_MESSAGE0 = "Wi-Fi Подключить Голосовой помощник Wi-Fi Имя %1 Пароль %2";
Blockly.Msg.ESP32_INIT_ASSISTANT_WIFI_TOOLTIP = "Mpython, передайте WIF на голосовую помощь через UART.";

Blockly.Msg.ESP32_INIT_ASSISTANT_PROFILE_HELPURL = "";
Blockly.Msg.ESP32_INIT_ASSISTANT_PROFILE_TOOLTIP = "Файлы должны быть загружены на доску в первую очередь в файловой системе.";
Blockly.Msg.ESP32_INIT_ASSISTANT_PROFILE_MESSAGE0 = "Читать Голосовой помощник Текстовый файл %1";

Blockly.Msg.ESP32_MACHINE_RESET_HELPURL = "";
Blockly.Msg.ESP32_MACHINE_RESET_MESSAGE0 = "Сброс";
Blockly.Msg.ESP32_MACHINE_RESET_TOOLTIP = "Пресса внешняя RESET Ключевой эффект тот же.";

Blockly.Msg.ESP32_M1M2_LED_OFF_HELPURL = "";
Blockly.Msg.ESP32_M1M2_LED_OFF_MESSAGE0 = "Продление Выключи свет %1";
Blockly.Msg.ESP32_M1M2_LED_OFF_TOOLTIP = "";

Blockly.Msg.ESP32_M1M2_LED_ON_HELPURL = "";
Blockly.Msg.ESP32_M1M2_LED_ON_MESSAGE0 = "Продление Светильники %1 Яркость %2";
Blockly.Msg.ESP32_M1M2_LED_ON_TOOLTIP = "";

Blockly.Msg.ESP32_MUSIC_PIN_P6 = "По умолчанию";
Blockly.Msg.ESP32_MUSIC_PIN_P6_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_PIN_P6_MESSAGE0 = "%1";
Blockly.Msg.ESP32_MUSIC_PIN_P6_TOOLTIP = "";

Blockly.Msg.ESP32_SLEEP_MESSAGE0 = "Ожидание %1 %2";
Blockly.Msg.ESP32_SLEEP_TOOLTIP =
    "Подождите, пока вы не начнете выполнять следующую команду.\n1 с (s) = 1,000 мс (ms)\n1 сек(с) = 1 000 000 микрос (мс)\nms, символ ms (милисекунда)\nМикросекунды, символ μs (микросекнд)";

//Blockly.Msg.MICROBIT_MICROBIT_SLEEP_MESSAGE0 = '等待 %1 %2';
//Blockly.Msg.MICROBIT_MICROBIT_SLEEP_TOOLTIP = '在进行下一个命令前，等待设定的时间。\n1秒(s) = 1,000毫秒(ms)\n1秒(s) = 1,000,000微秒(μs)\n毫秒，符号ms（millisecond）\n微秒，符号μs（microsecond）';
//Blockly.Msg.MICROBIT_MICROBIT_SLEEP_HELPURL = 'https://microbit-micropython.readthedocs.io/en/latest/microbit.html#microbit.sleep';
Blockly.Msg.MICROBIT_MICROBIT_RUNNING_TIME_MESSAGE0 = "Время бега";
Blockly.Msg.MICROBIT_MICROBIT_RUNNING_TIME_TOOLTIP = "Время выполнения (ms) после доступа к переключателю или сброса.";
Blockly.Msg.MICROBIT_MICROBIT_RUNNING_TIME_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/microbit.html#microbit.running_time";
Blockly.Msg.MICROBIT_MICROBIT_TEMPERATURE_MESSAGE0 = "Температура";
Blockly.Msg.MICROBIT_MICROBIT_TEMPERATURE_TOOLTIP = "Получить температуру (°C) микро: бит.";
Blockly.Msg.MICROBIT_MICROBIT_TEMPERATURE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/microbit.html#microbit.temperature";
Blockly.Msg.MICROBIT_MUSIC_PLAY_BUILT_IN_MESSAGE0 = "воспроизвести музыку %1 Ожидание %2 Цикл %3 Вывод %4";
Blockly.Msg.MICROBIT_MUSIC_PLAY_BUILT_IN_TOOLTIP = "Играет встроенную музыку, задавая режим ожидания и переигрывая.";
Blockly.Msg.MICROBIT_MUSIC_PLAY_BUILT_IN_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#built-in-melodies";
Blockly.Msg.MICROBIT_MUSIC_PITCH_MESSAGE0 = "воспроизвести тон %1 %2 Задержка %3 мс Вывод %4";
Blockly.Msg.MICROBIT_MUSIC_PITCH_TOOLTIP = "Играет мелодии в установленный промежуток времени.";
Blockly.Msg.MICROBIT_MUSIC_PITCH_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.pitch";
Blockly.Msg.MICROBIT_MUSIC_PLAY_LIST_OF_NOTES_MESSAGE0 = "Вывод %5 Играть в Notes List %1 Ожидание %2 Цикл %4";
Blockly.Msg.MICROBIT_MUSIC_PLAY_LIST_OF_NOTES_TOOLTIP =
    "Играет список нот, таких как C4:4, G4:8, в виде строки. Default — P6 вывод GPIO mPython";
Blockly.Msg.MICROBIT_MUSIC_PLAY_LIST_OF_NOTES_HELPURL =
    "https://mpython.readthedocs.io/zh/latest/tutorials/basics/buzz.html";
Blockly.Msg.MICROBIT_MUSIC_RESET_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.reset";
Blockly.Msg.MICROBIT_MUSIC_RESET_MESSAGE0 = "Восстановление музыкальных настроек";
Blockly.Msg.MICROBIT_MUSIC_RESET_TOOLTIP = "Восстанавливает все настройки музыки (текущий ритм, шаги и циклы) до значений по умолчанию.";
Blockly.Msg.MICROBIT_MUSIC_STOP_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.stop";
Blockly.Msg.MICROBIT_MUSIC_STOP_MESSAGE0 = "Хватит играть музыку Вывод %1";
Blockly.Msg.MICROBIT_MUSIC_STOP_TOOLTIP = "Default - это загрузчик mPython";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_MESSAGE0 = "Длительность доли 1/%1 ноты, ударов в минуту %2";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_TOOLTIP =
    "Устанавливает скорость воспроизведения (симфония).Некоторое количество тиков представляет собой одиночный выстрел, количество раз сыгранных в минуту (BPM в минуту).";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.set_tempo";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_SPEED_MESSAGE0 = "Установить скорость игры %1 раз";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_SPEED_TOOLTIP = "4 Раскол такой же, как 1 Стреляй, По умолчанию для узлового счета в минуту 120, равно 1 Скорость множителя";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_SPEED_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.set_tempo";
Blockly.Msg.MICROBIT_MUSIC_GET_TEMPO_MESSAGE0 = "Текущий бит";
Blockly.Msg.MICROBIT_MUSIC_GET_TEMPO_TOOLTIP = "Получите текущий бит: количество тиков за удар, количество ударов в минуту (BPM).";
Blockly.Msg.MICROBIT_MUSIC_GET_TEMPO_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.get_tempo";
Blockly.Msg.MICROBIT_NEOPIXEL_INITIALISE_MESSAGE0 = "Использовать Вывод %1 Управление, neopixel Цветные лампы %2 ";
Blockly.Msg.MICROBIT_NEOPIXEL_INITIALISE_TOOLTIP = "Управляет цветными лампами неопикселей. Нужно установить количество цветных ламп неопикселей и контролировать ноги.";
Blockly.Msg.MICROBIT_NEOPIXEL_INITIALISE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#neopixel.NeoPixel";
Blockly.Msg.MICROBIT_NEOPIXEL_CLEAR_MESSAGE0 = "Очистить neopixels RGB-светодиод %1";
Blockly.Msg.MICROBIT_NEOPIXEL_CLEAR_TOOLTIP = "Очистить все неопиксельные цветовые огни";
Blockly.Msg.MICROBIT_NEOPIXEL_CLEAR_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#neopixel.NeoPixel.clear";
Blockly.Msg.MICROBIT_NEOPIXEL_SHOW_MESSAGE0 = "Отображение neopixels RGB-светодиод %1";
Blockly.Msg.MICROBIT_NEOPIXEL_SHOW_TOOLTIP = "Отображает/обновляет все неопиксельные цветные лампы.";
Blockly.Msg.MICROBIT_NEOPIXEL_SHOW_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#neopixel.NeoPixel.show";
Blockly.Msg.MICROBIT_NEOPIXEL_SET_MESSAGE0 = "Neopixels Контроль цвета света %1 Местонахождение %2 Красный %3 Зелёный %4 Синий %5";
Blockly.Msg.MICROBIT_NEOPIXEL_SET_TOOLTIP = "Обновите данный неопиксельный цвет красного, зеленого, синего (RGB)";
Blockly.Msg.MICROBIT_NEOPIXEL_SET_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#using-neopixels";
Blockly.Msg.MICROBIT_PIN_TOUCHED_MESSAGE0 = "Вывод %1 Прикоснулся";
Blockly.Msg.MICROBIT_PIN_TOUCHED_TOOLTIP = "Возвращает истину, если зарегистрировано касание вывода.";
Blockly.Msg.MICROBIT_PIN_TOUCHED_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitTouchPin.is_touched";
Blockly.Msg.MICROBIT_PIN_WAS_PRESSED_MESSAGE0 = "Вывод %1 *Однажды прикоснувшись*";
Blockly.Msg.MICROBIT_PIN_WAS_PRESSED_TOOLTIP = "Возвращает истину, если зарегистрировано касание вывода.";
Blockly.Msg.MICROBIT_PIN_WAS_PRESSED_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitTouchPin.was_pressed";
Blockly.Msg.MICROBIT_PIN_GET_PRESSES_MESSAGE0 = "Вывод %1 Количество касаний";
Blockly.Msg.MICROBIT_PIN_GET_PRESSES_TOOLTIP = "Возвращает количество касаний, затем ноль.";
Blockly.Msg.MICROBIT_PIN_GET_PRESSES_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitTouchPin.get_presses";
Blockly.Msg.MICROBIT_PIN_READ_ANALOG_MESSAGE0 = "Прочитать вывод %1 Имитировать напряжение";
Blockly.Msg.MICROBIT_PIN_READ_ANALOG_TOOLTIP = "Считывает входное напряжение GPIO-симулятора.";
Blockly.Msg.MICROBIT_PIN_READ_ANALOG_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitAnalogDigitalPin.read_analog";
Blockly.Msg.MICROBIT_PIN_WRITE_ANALOG_MESSAGE0 = "Настройка симулятора %1 К прижимной ноге %2";
Blockly.Msg.MICROBIT_PIN_WRITE_ANALOG_TOOLTIP = "Записывает параметр моделирования, чтобы указать значок GPIO.";
Blockly.Msg.MICROBIT_PIN_WRITE_ANALOG_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitAnalogDigitalPin.write_analog";
Blockly.Msg.MICROBIT_PIN_READ_DIGITAL_MESSAGE0 = "Прочитать вывод %1 Числовой ввод";
Blockly.Msg.MICROBIT_PIN_READ_DIGITAL_TOOLTIP = "Считывает цифровой входной вывод GPIO (реальный или ложный).";
Blockly.Msg.MICROBIT_PIN_READ_DIGITAL_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitDigitalPin.read_digital";
Blockly.Msg.MICROBIT_PIN_WRITE_DIGITAL_MESSAGE0 = "Настройка Digital Output %1 К прижимной ноге %2";
Blockly.Msg.MICROBIT_PIN_WRITE_DIGITAL_TOOLTIP = "Напишите несколько цифр (реальных или ложных), чтобы указать значок GPIO.";
Blockly.Msg.MICROBIT_PIN_WRITE_DIGITAL_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitDigitalPin.write_digital";
Blockly.Msg.MICROBIT_RADIO_ON_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.on";
Blockly.Msg.MICROBIT_RADIO_ON_MESSAGE0 = "Включи радио.";
Blockly.Msg.MICROBIT_RADIO_ON_TOOLTIP = "Открывает радио. Звонок четко заявлен, так как он будет потреблять больше энергии и занимать больше памяти.";
Blockly.Msg.MICROBIT_RADIO_OFF_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.off";
Blockly.Msg.MICROBIT_RADIO_OFF_MESSAGE0 = "Выключи радио.";
Blockly.Msg.MICROBIT_RADIO_OFF_TOOLTIP = "Выключите радио, это сэкономит силы и память.";
Blockly.Msg.MICROBIT_RADIO_CONFIG_MESSAGE0 =
    "Радио — длина сообщения %1 %2 очередь %3 %4 канал %5 %6 мощность %7 %8 адрес %9 %10 группа %11 %12 скорость %13";
Blockly.Msg.MICROBIT_RADIO_CONFIG_TOOLTIP =
    "Настройка беспроводных передач.\nДлина означает максимальную длину одного сообщения. ;\nОчередь указывает количество сообщений, которые могут храниться в очереди сообщений. ;\nБеспроводная частота, используемая для радиовещания пальчиков канала ;\nМощность означает силу широковещательного сигнала. ;\nАдрес:32 битовое значение ;\nгруппа:8 битовое значение (0-255);\nСкорость передачи данных означает скорость передачи данных.";
Blockly.Msg.MICROBIT_RADIO_CONFIG_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.config";
Blockly.Msg.MICROBIT_RADIO_RESET_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.reset";
Blockly.Msg.MICROBIT_RADIO_RESET_MESSAGE0 = "Обратная беспроводная трансляция";
Blockly.Msg.MICROBIT_RADIO_RESET_TOOLTIP = "Восстановление беспроводной трансляции до настроек по умолчанию.";
Blockly.Msg.MICROBIT_RADIO_SEND_STRING_MESSAGE0 = "отправить сообщение %1";
Blockly.Msg.MICROBIT_RADIO_SEND_STRING_TOOLTIP = "Радио-сообщение.";
Blockly.Msg.MICROBIT_RADIO_SEND_STRING_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.send";
Blockly.Msg.MICROBIT_RADIO_SEND_BYTES_MESSAGE0 = "Байты %1";
Blockly.Msg.MICROBIT_RADIO_SEND_BYTES_TOOLTIP = "Радио байты";
Blockly.Msg.MICROBIT_RADIO_SEND_BYTES_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.send";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_MESSAGE0 = "Получить сообщение";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_TOOLTIP = "Получи сообщение";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.receive";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_BYTES_MESSAGE0 = "принять байт";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_BYTES_TOOLTIP = "Получает байты";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_BYTES_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.receive";
Blockly.Msg.MICROBIT_SPEECH_SAY_MESSAGE0 = "Скажи это %1";
Blockly.Msg.MICROBIT_SPEECH_SAY_TOOLTIP = "Попробуй говорить по-английски";
Blockly.Msg.MICROBIT_SPEECH_SAY_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/speech.html#speech.say";
Blockly.Msg.MICROBIT_SPEECH_PRONOUNCE_MESSAGE0 = "Читать %1";
Blockly.Msg.MICROBIT_SPEECH_PRONOUNCE_TOOLTIP = "Точное произношение";
Blockly.Msg.MICROBIT_SPEECH_PRONOUNCE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/speech.html#phonemes";
Blockly.Msg.MICROBIT_SPEECH_SING_MESSAGE0 = "Пой %1";
Blockly.Msg.MICROBIT_SPEECH_SING_TOOLTIP = "Поёт как робот.";
Blockly.Msg.MICROBIT_SPEECH_SING_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/speech.html#singing";

//MENUS
Blockly.Msg.MICROBIT_GESTURE_SHAKE = "Встряхивание";
Blockly.Msg.MICROBIT_GESTURE_UP = "Вверх";
Blockly.Msg.MICROBIT_GESTURE_DOWN = "Вниз";
Blockly.Msg.MICROBIT_GESTURE_LEFT = "Влево";
Blockly.Msg.MICROBIT_GESTURE_RIGHT = "Вправо";
Blockly.Msg.MICROBIT_GESTURE_FACE_UP = "Вверх";
Blockly.Msg.MICROBIT_GESTURE_FACE_DOWN = "Вниз!";
Blockly.Msg.MICROBIT_GESTURE_FREEFAIL = "Свободно";
Blockly.Msg.MICROBIT_IMAGE_HEART = "сердце";
Blockly.Msg.MICROBIT_IMAGE_HEART_SMALL = "Сердце (маленькое)";
Blockly.Msg.MICROBIT_IMAGE_HAPPY = "радостный";
Blockly.Msg.MICROBIT_IMAGE_SMILE = "Улыбка";
Blockly.Msg.MICROBIT_IMAGE_SAD = "Грусть";
Blockly.Msg.MICROBIT_IMAGE_CONFUSED = "Замешательство";
Blockly.Msg.MICROBIT_IMAGE_ANGRY = "Злость";
Blockly.Msg.MICROBIT_IMAGE_ASLEEP = "Сон";
Blockly.Msg.MICROBIT_IMAGE_SUPRISED = "Удивление";
Blockly.Msg.MICROBIT_IMAGE_SILLY = "Дурашливость";
Blockly.Msg.MICROBIT_IMAGE_FABULOUS = "Восторг";
Blockly.Msg.MICROBIT_IMAGE_MEH = "Скука";
Blockly.Msg.MICROBIT_IMAGE_YES = "Да";
Blockly.Msg.MICROBIT_IMAGE_NO = "Нет";
Blockly.Msg.MICROBIT_IMAGE_CLOCK12 = "12 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK11 = "11 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK10 = "10 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK9 = "9 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK8 = "8 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK7 = "7 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK6 = "6 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK5 = "5 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK4 = "4 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK3 = "3 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK2 = "2 точка";
Blockly.Msg.MICROBIT_IMAGE_CLOCK1 = "1 точка";
Blockly.Msg.MICROBIT_IMAGE_ARROW_N = "Стрела Север";
Blockly.Msg.MICROBIT_IMAGE_ARROW_NE = "Стрела - Северо-восток";
Blockly.Msg.MICROBIT_IMAGE_ARROW_E = "Стрела - Восток";
Blockly.Msg.MICROBIT_IMAGE_ARROW_SE = "Стрела - Юго-Восток";
Blockly.Msg.MICROBIT_IMAGE_ARROW_S = "Стрела - Юг";
Blockly.Msg.MICROBIT_IMAGE_ARROW_SW = "Стрела - Юго-Запад";
Blockly.Msg.MICROBIT_IMAGE_ARROW_W = "Стрела - Запад";
Blockly.Msg.MICROBIT_IMAGE_ARROW_NW = "Стрела - Северо-Запад";
Blockly.Msg.MICROBIT_IMAGE_TRIANGLE = "Треугольник";
Blockly.Msg.MICROBIT_IMAGE_TRIANGLE_LEFT = "Левый треугольник";
Blockly.Msg.MICROBIT_IMAGE_CHESSBOARD = "Совет";
Blockly.Msg.MICROBIT_IMAGE_DIAMOND = "Роуминг";
Blockly.Msg.MICROBIT_IMAGE_DIAMOND_SMALL = "Скромный (Small)";
Blockly.Msg.MICROBIT_IMAGE_SQUARE = "Площадь";
Blockly.Msg.MICROBIT_IMAGE_SQUARE_SMALL = "Площадь (маленькая)";
Blockly.Msg.MICROBIT_IMAGE_RABBIT = "Кролик";
Blockly.Msg.MICROBIT_IMAGE_COW = "Корова";
Blockly.Msg.MICROBIT_IMAGE_MUSIC_CROTCHET = "Четырехсторонний";
Blockly.Msg.MICROBIT_IMAGE_MUSIC_QUAVER = "Октябрь";
Blockly.Msg.MICROBIT_IMAGE_MUSIC_QUAVERS = "Мут";
Blockly.Msg.MICROBIT_IMAGE_PITCHFORK = "Вилка";
Blockly.Msg.MICROBIT_IMAGE_XMAS = "Рождественская елка";
Blockly.Msg.MICROBIT_IMAGE_PACMAN = "Ешь бобы";
Blockly.Msg.MICROBIT_IMAGE_TARGET = "Цель";
Blockly.Msg.MICROBIT_IMAGE_TSHIRT = "T Футболки";
Blockly.Msg.MICROBIT_IMAGE_ROLLERSKATE = "Качание";
Blockly.Msg.MICROBIT_IMAGE_DUCK = "Утка";
Blockly.Msg.MICROBIT_IMAGE_HOUSE = "Хаус";
Blockly.Msg.MICROBIT_IMAGE_TORTOISE = "Черепаха";
Blockly.Msg.MICROBIT_IMAGE_BUTTERFLY = "Бабочка";
Blockly.Msg.MICROBIT_IMAGE_STICKFIGURE = "Линия";
Blockly.Msg.MICROBIT_IMAGE_GHOST = "Призраки";
Blockly.Msg.MICROBIT_IMAGE_SWORD = "Меч";
Blockly.Msg.MICROBIT_IMAGE_GIRAFFE = "Жираф";
Blockly.Msg.MICROBIT_IMAGE_SKULL = "Начало";
Blockly.Msg.MICROBIT_IMAGE_UMBRELLA = "Зонт";
Blockly.Msg.MICROBIT_IMAGE_SNAKE = "Змея";
Blockly.Msg.MICROBIT_IMAGE_ALL_CLOCKS = "Все часы";
Blockly.Msg.MICROBIT_IMAGE_ALL_ARROWS = "Все стрелы";
Blockly.Msg.MICROBIT_PIN_SET_SERVO_HELPURL = "";
Blockly.Msg.MICROBIT_PIN_SET_SERVO_TOOLTIP = "Устанавливает угол сервопривода в диапазоне 0 ~ 180 градусов";
Blockly.Msg.MICROBIT_PIN_SET_SERVO_MESSAGE0 = "Сервопривод Вывод %1 угол %2";
Blockly.Msg.MICROBIT_PIN_SET_MODE_HELPURL = "";
Blockly.Msg.MICROBIT_PIN_SET_MODE_TOOLTIP = "Режимы GPIo pin три: подвешенный, pul-up, pull-down";
Blockly.Msg.MICROBIT_PIN_SET_MODE_MESSAGE0 = "Настроить вывод %1 Режим %2";
Blockly.Msg.MICROBIT_PIN_MODE_NO = "Приостановлено";
Blockly.Msg.MICROBIT_PIN_MODE_UP = "Подтяжка к питанию";
Blockly.Msg.MICROBIT_PIN_MODE_DOWN = "Подтяжка к земле";

//uart
Blockly.Msg.MICROBIT_UART_INIT_MESSAGE0 = "Инициировать UART baud rate как %3 TX равно %1 RX равно %2";
Blockly.Msg.MICROBIT_UART_INIT_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_INIT_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_ANY_MSG_RECEIVED_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_ANY_MSG_RECEIVED_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_ANY_MSG_RECEIVED_MESSAGE0 = "UART получил данные";
Blockly.Msg.MICROBIT_UART_READ_MSG_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_READ_MSG_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_READ_MSG_MESSAGE0 = "Читать UART %1 Байт";
Blockly.Msg.MICROBIT_UART_READ_MSG_TO_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_READ_MSG_TO_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_READ_MSG_TO_MESSAGE0 = "Читать АРТА %1 Байты Save to %2";
Blockly.Msg.MICROBIT_UART_WRITE_MSG_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_WRITE_MSG_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_WRITE_MSG_MESSAGE0 = "UART передать данные %1";
Blockly.Msg.MICROBIT_ALL_BYTES = "Все";
Blockly.Msg.MICROBIT_ALINE_BYTES = "Одна линия";

Blockly.Msg.SWITCH_ON = "Открыть";
Blockly.Msg.SWITCH_OFF = "Закрыть";

//映射数字范围，放在math目录里
Blockly.Msg.mapping_MESSAGE0 = "отображение %1 из %2 , %3 до %4 , %5";
Blockly.Msg.mapping_TOOLTIP = "Карта 10 от 0 ~ 100 до 0 < 200 и возвращает значение карты";
Blockly.Msg.mapping_HELPURL = "";

Blockly.Msg.JOINT_MIDI_PIANO = "Рояль"; //Acoustic Grand Piano
Blockly.Msg.JOINT_MIDI_BRIGHTACOUSTICPIANO = "Яркое фортепиано";
Blockly.Msg.JOINT_MIDI_ELECTRICGRANDPIANO = "электропиано";
Blockly.Msg.JOINT_MIDI_HARPSICHORD = "Клавесин";
Blockly.Msg.JOINT_MIDI_Celesta = "челеста";
Blockly.Msg.JOINT_MIDI_Glockenspiel = "колокольчики";
Blockly.Msg.JOINT_MIDI_Musicalbox = "Музыкальная шкатулка";
Blockly.Msg.JOINT_MIDI_Marimba = "Маримба";
Blockly.Msg.JOINT_MIDI_Xylophone = "ксилофон";
Blockly.Msg.JOINT_MIDI_TubularBell = "трубчатые колокола";
Blockly.Msg.JOINT_MIDI_Dulcimer = "Цимбалы";
Blockly.Msg.JOINT_Vibraphone = "вибрафон"; //Vibraphone
Blockly.Msg.JOINT_MIDI_ORGAN = "Орган"; //Drawbar Organ
Blockly.Msg.JOINT_Acoustic_Guitar = "Акустическая гитара"; //Acoustic Guitar
Blockly.Msg.JOINT_Electric_Guitar = "Электрогитара"; //Electric Guitar
Blockly.Msg.JOINT_Acoustic_Bass = "Акустический бас"; //Acoustic Bass
Blockly.Msg.JOINT_String_Ensemble = "Струнный ансамбль"; //String Ensemble
Blockly.Msg.JOINT_Violin = "скрипка"; //Violin
Blockly.Msg.JOINT_Trumpet = "труба"; //Trumpet
Blockly.Msg.JOINT_Sax = "Саксофон"; //Sax
Blockly.Msg.JOINT_Steel_Drums = "стальной барабан"; //Steel Drums
Blockly.Msg.JOINT_Lead = "Синтезатор, мелодия"; //Lead
Blockly.Msg.JOINT_Pad = "Синтезатор, фон"; //Pad

Blockly.Msg.HIGH = "Высокий";
Blockly.Msg.LOW = "Низкий";

// WebSocket
Blockly.Msg.WEBSOCKET_CLIENT_CONNECT_TOOLTIP = "Подключение к WebSocket Server";
Blockly.Msg.WEBSOCKET_CLIENT_CONNECT_HELPURL = "";

Blockly.Msg.WEBSOCKET_CLIENT_SEND_TOOLTIP = "Отправить сообщение на сервер WebSocket";
Blockly.Msg.WEBSOCKET_CLIENT_SEND_HELPURL = "";

Blockly.Msg.WEBSOCKET_CLIENT_RECV_TOOLTIP = "Получить сообщение с сервера WebSocket";
Blockly.Msg.WEBSOCKET_CLIENT_RECV_HELPURL = "";

Blockly.Msg.WEBSOCKET_CLIENT_CLOSE_TOOLTIP = "Закрыть WebSocket Connection";
Blockly.Msg.WEBSOCKET_CLIENT_CLOSE_HELPURL = "";

Blockly.Msg.WEBSOCKET_SERVER_CREATE_TOOLTIP = "Создать WebSocket Server";
Blockly.Msg.WEBSOCKET_SERVER_CREATE_HELPURL = "";

Blockly.Msg.WEBSOCKET_SERVER_SERVE_TOOLTIP = "Прослушивание WebSocket Server";
Blockly.Msg.WEBSOCKET_SERVER_SERVE_HELPURL = "";

Blockly.Msg.WEBSOCKET_SERVER_BROADCAST_TOOLTIP = "Трансляция сообщений для всех подключенных клиентов";
Blockly.Msg.WEBSOCKET_SERVER_BROADCAST_HELPURL = "";

// Asyncio
Blockly.Msg.ASYNCIO_DEFINE_FUNCTION_TOOLTIP = "Определите другой шаг";
Blockly.Msg.ASYNCIO_DEFINE_FUNCTION_HELPURL = "";

Blockly.Msg.ASYNCIO_CREATE_TASK_TOOLTIP = "Создать и начать необычную задачу";
Blockly.Msg.ASYNCIO_CREATE_TASK_HELPURL = "";

Blockly.Msg.ASYNCIO_AWAIT_TASK_TOOLTIP = "Ожидание завершения миссии";
Blockly.Msg.ASYNCIO_AWAIT_TASK_HELPURL = "";

Blockly.Msg.ASYNCIO_CANCEL_TASK_TOOLTIP = "Отменить шатание";
Blockly.Msg.ASYNCIO_CANCEL_TASK_HELPURL = "";

Blockly.Msg.ASYNCIO_SLEEP_TOOLTIP = "Укажите секунды для задержки шага";
Blockly.Msg.ASYNCIO_SLEEP_HELPURL = "";

Blockly.Msg.ASYNCIO_GATHER_TOOLTIP = "Запустить сопрограммы параллельно и дождаться завершения всех";
Blockly.Msg.ASYNCIO_GATHER_HELPURL = "";

Blockly.Msg.ASYNCIO_WAIT_TOOLTIP = "Ожидание нескольких заданий";
Blockly.Msg.ASYNCIO_WAIT_HELPURL = "";

Blockly.Msg.ASYNCIO_DEFINE_THREAD_TOOLTIP = "Определить нить";
Blockly.Msg.ASYNCIO_DEFINE_THREAD_HELPURL = "";

Blockly.Msg.ASYNCIO_START_THREAD_TOOLTIP = "запустить поток";
Blockly.Msg.ASYNCIO_START_THREAD_HELPURL = "";

Blockly.Msg.ASYNCIO_CREATE_QUEUE_TOOLTIP = "Создать очередь для прогулок";
Blockly.Msg.ASYNCIO_CREATE_QUEUE_HELPURL = "";

Blockly.Msg.ASYNCIO_QUEUE_PUT_TOOLTIP = "Отправить данные в Queue";
Blockly.Msg.ASYNCIO_QUEUE_PUT_HELPURL = "";

Blockly.Msg.ASYNCIO_QUEUE_GET_TOOLTIP = "Получение данных из очереди";
Blockly.Msg.ASYNCIO_QUEUE_GET_HELPURL = "";

Blockly.Msg.ASYNCIO_CREATE_EVENT_TOOLTIP = "Создайте шаг событие";
Blockly.Msg.ASYNCIO_CREATE_EVENT_HELPURL = "";

Blockly.Msg.ASYNCIO_WAIT_EVENT_TOOLTIP = "Ждать, когда событие будет установлено";
Blockly.Msg.ASYNCIO_WAIT_EVENT_HELPURL = "";

Blockly.Msg.ASYNCIO_SET_EVENT_TOOLTIP = "Установите события, чтобы разбудить процесс ожидания";
Blockly.Msg.ASYNCIO_SET_EVENT_HELPURL = "";

Blockly.Msg.ASYNCIO_CLEAR_EVENT_TOOLTIP = "Ясное событие";
Blockly.Msg.ASYNCIO_CLEAR_EVENT_HELPURL = "";

// Device - Accelerometer (加速度计)
Blockly.Msg.accel_init_MESSAGE0 = "Инициационный акселерометр";
Blockly.Msg.accel_init_TOOLTIP = "Инициационный акселерометр";
Blockly.Msg.accel_init_HELPURL = "";

Blockly.Msg.accel_get_value_MESSAGE0 = "Приобретение Accelerator %1 Значение";
Blockly.Msg.accel_get_value_TOOLTIP = "Получить значения оси акселерометра X/Y/Z";
Blockly.Msg.accel_get_value_HELPURL = "";

// Device - DHT11 (温湿度传感器)
Blockly.Msg.dhtxx_init_MESSAGE0 = "Инициализация DHT11 Вывод %1";
Blockly.Msg.dhtxx_init_TOOLTIP = "Инициализация датчика температуры и влажности DHT11";
Blockly.Msg.dhtxx_init_HELPURL = "";

Blockly.Msg.dhtxx_get_value_MESSAGE0 = "DHT11 Вывод %1 получить %2";
Blockly.Msg.dhtxx_get_value_TOOLTIP = "Температура или влажность для получения датчиков DHT11";
Blockly.Msg.dhtxx_get_value_HELPURL = "";

// Device - DS18B20 (温度传感器)
Blockly.Msg.ds18b20_init_MESSAGE0 = "Инициализация DS18B20 Вывод %1";
Blockly.Msg.ds18b20_init_TOOLTIP = "Инициализация DS18B20 датчик температуры";
Blockly.Msg.ds18b20_init_HELPURL = "";

Blockly.Msg.ds18b20_temperature_MESSAGE0 = "DS18B20 Вывод %1 Получите температуру";
Blockly.Msg.ds18b20_temperature_TOOLTIP = "Значения температуры для получения датчиков DS18B20";
Blockly.Msg.ds18b20_temperature_HELPURL = "";

// Device - WS2812 Pixel (灯带)
Blockly.Msg.pixel_init_MESSAGE0 = "Инициирование светового пояса Вывод %1 количество %2";
Blockly.Msg.pixel_init_TOOLTIP = "Инициализация WS2812 светодиодная лента";
Blockly.Msg.pixel_init_HELPURL = "";

Blockly.Msg.pixel_set_color_MESSAGE0 = "Светодиодная лента Вывод %1 Установить номер %2 Свет красный %3 зелёный %4 синий %5";
Blockly.Msg.pixel_set_color_TOOLTIP = "Устанавливает цвет, указанный для светодиодов в световом поясе";
Blockly.Msg.pixel_set_color_HELPURL = "";

Blockly.Msg.pixel_set_all_color_MESSAGE0 = "Светодиодная лента Вывод %1 Установите все огни красный %2 зелёный %3 синий %4";
Blockly.Msg.pixel_set_all_color_TOOLTIP = "Устанавливает цвет всех светодиодов в световом поясе";
Blockly.Msg.pixel_set_all_color_HELPURL = "";

Blockly.Msg.pixel_clear_MESSAGE0 = "светодиодная лента Вывод %1 Закрыть";
Blockly.Msg.pixel_clear_TOOLTIP = "Выключите все светодиоды в световом поясе";
Blockly.Msg.pixel_clear_HELPURL = "";

Blockly.Msg.pixel_show_MESSAGE0 = "Светодиодная лента Вывод %1 Настройки эффективные";
Blockly.Msg.pixel_show_TOOLTIP = "Сделайте световой пояс эффективным";
Blockly.Msg.pixel_show_HELPURL = "";

// Device - PMU (电源管理单元)
Blockly.Msg.pmu_get_bool_MESSAGE0 = "PMU %1";
Blockly.Msg.pmu_get_bool_HELPURL = "";
Blockly.Msg.pmu_get_bool_TOOLTIP = "PMU Boolean Status (Булевой статус)";

Blockly.Msg.pmu_get_number_MESSAGE0 = "PMU получить %1";
Blockly.Msg.pmu_get_number_HELPURL = "";
Blockly.Msg.pmu_get_number_TOOLTIP = "Получить PMU Численный статус";

Blockly.Msg.pmu_get_charger_status_MESSAGE0 = "PMU статус зарядки";
Blockly.Msg.pmu_get_charger_status_HELPURL = "";
Blockly.Msg.pmu_get_charger_status_TOOLTIP = "Получить PMU Государство обвинения";

Blockly.Msg.pmu_charger_status_MESSAGE0 = "PMU Государство обвинения %1";
Blockly.Msg.pmu_charger_status_HELPURL = "";
Blockly.Msg.pmu_charger_status_TOOLTIP = "PMU заряд государственный счет";

Blockly.Msg.pmu_get_number_MESSAGE0 = "PMU получить %1";
Blockly.Msg.pmu_get_number_TOOLTIP = "Получение PMU нумерического статуса";
Blockly.Msg.pmu_get_number_HELPURL = "";
