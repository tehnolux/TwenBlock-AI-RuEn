'use strict';

goog.provide('Blockly.Blocks.serial');

goog.require('Blockly.Blocks');

var usb_colorSet = 90;
var usb_conflect_warning = "USB键盘鼠标和MIDI不能同时使用";
// Blockly.Blocks['usb_keyboard_init'] = {
//     init: function () {
//         this.jsonInit({
//             "inputsInline": true,
//             "nextStatement": null,
//             "previousStatement": null,
//             "helpUrl": "",
//             "colour": usb_colorSet,
//             "tooltip": "USB键盘鼠标初始化。",
//             "message0": "USB键盘鼠标初始化"
//         });
//     }
// };
Blockly.Blocks['usb_keyboard_await'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": null,
            "helpUrl": "",
            "colour": usb_colorSet,
            "inputsInline": true,
            "tooltip": "Ожидание успешного подключения USB, чтобы начать использовать его после успешного подключения.",
            "message0": "Инициировать и ждать, пока USB-соединение будет успешным"
        });
    }
};
Blockly.Blocks['usb_keyboard_sendnum'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": null,
            "helpUrl": "",
            "colour": usb_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "Number",
                "type": "input_value",
                "name": "num"
            }],
            "tooltip": "USB-клавиатура передает значение.",
            "message0": "USB Клавиатура отправляет значение %1 "
        });
    },
    onchange: function (a) {
        if (!this.workspace.isDragging()) {
            a = !1;
            var b = this;
            do {
                if (-1 != this.CONFLECT_TYPES.indexOf(b.type)) {
                    a = !0;
                    break
                }
                b = b.getParent();
            } while (b);
            // a ? (this.setWarningText(usb_conflect_warning), this.isInFlyout || this.getInheritedDisabled() || this.setDisabled(!0)) : (this.setWarningText(null), this.isInFlyout || this.setDisabled(!1))
            // if (a) {
            //     if (!this.getDisabled()) {
            //         (this.setWarningText(usb_conflect_warning), this.isInFlyout) || this.getInheritedDisabled() || this.setDisabled(!0)
            //         this.setSystemDisabled(!0)
            //     }
            // } else {
            //     if (this.getSystemDisabled()) {
            //         (this.setWarningText(null), this.isInFlyout || this.setDisabled(!1))
            //         this.setSystemDisabled(!1)
            //     }
            // }
            // (a && !this.getDisabled()) && ((this.setWarningText(usb_conflect_warning), this.isInFlyout) || this.getInheritedDisabled() || this.setDisabled(!0) || this.setSystemDisabled(!0))
            // (~a && this.getSystemDisabled()) && ((this.setWarningText(null), this.isInFlyout || this.setDisabled(!1)) || this.setSystemDisabled(!1))
            a ? (!this.getDisabled() && ((this.setWarningText(usb_conflect_warning), this.isInFlyout) || this.getInheritedDisabled() || this.setDisabled(!0) || this.setSystemDisabled(!0))) : (this.getSystemDisabled() && ((this.setWarningText(null), this.isInFlyout || this.setDisabled(!1)) || this.setSystemDisabled(!1)))
        }
    },
    CONFLECT_TYPES: ["usb_midi_set_instrument_type", "usb_midi_send", "usb_midi_send_percussion"]
};
Blockly.Blocks['usb_keyboard_sendstr'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": null,
            "helpUrl": "",
            "colour": usb_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "String",
                "type": "input_value",
                "name": "str"
            }],
            "tooltip": "USB клавиатура отправляет строку.",
            "message0": "USB Клавиатура Отправить Английский %1 "
        });
    },
    onchange: Blockly.Blocks['usb_keyboard_sendnum'].onchange,
    CONFLECT_TYPES: ["usb_midi_set_instrument_type", "usb_midi_send", "usb_midi_send_percussion"]
};
Blockly.Blocks['windows_cmd'] = {
    init: function () {
        this.jsonInit({
            "inputsInline": true,
            "colour": usb_colorSet,
            "output": "String",
            "tooltip": "Windows по умолчанию запущенная программа.",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["Калькулятор", "\"calc\""],
                    ["Записная книжка", "\"notepad\""],
                    ["Доска для рисования", "\"mspaint\""],
                    ["Письменный совет", "\"write\""],
                    ["Media Player", "\"dvdplay\""],
                    ["Скриншоты Tool", "\"SnippingTool\""]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
Blockly.Blocks['usb_keyboard_sendcmd'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": null,
            "helpUrl": "",
            "colour": usb_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "String",
                "type": "input_value",
                "name": "cmd"
            }],
            "tooltip": "USB клавиатура отправляет команду.",
            "message0": "USB Открытие клавиатуры %1 "
        });
    },
    onchange: Blockly.Blocks['usb_keyboard_sendnum'].onchange,
    CONFLECT_TYPES: ["usb_midi_set_instrument_type", "usb_midi_send", "usb_midi_send_percussion"]
};
Blockly.Blocks['usb_keyboard_special_key'] = {
    init: function () {
        this.jsonInit({
            "inputsInline": true,
            "colour": usb_colorSet,
            "output": "Number",
            "tooltip": "Функциональные ключи",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["Нет", "0"],
                    ["Ctrl", "1"],
                    ["Shift", "2"],
                    ["Alt", "4"],
                    ["Windows клавиша", "8"]
                    // ["Right Control", "16"],
                    // ["Right Shift", "32"],
                    // ["Right Alt", "64"],
                    // ["Right GUI", "128"]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
Blockly.Blocks['usb_keyboard_key'] = {
    init: function () {
        this.jsonInit({
            "inputsInline": true,
            "colour": usb_colorSet,
            "output": "Number",
            "tooltip": "Нажмите клавишу",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["Нет", "0"],
                    ["↑", "82"],
                    ["↓", "81"],
                    ["←", "80"],
                    ["→", "79"],
                    ["PageUp", "75"],
                    ["PageDown", "78"],
                    ["a", "4"],
                    ["b", "5"],
                    ["c", "6"],
                    ["d", "7"],
                    ["e", "8"],
                    ["f", "9"],
                    ["g", "10"],
                    ["h", "11"],
                    ["i", "12"],
                    ["j", "13"],
                    ["k", "14"],
                    ["l", "15"],
                    ["m", "16"],
                    ["n", "17"],
                    ["o", "18"],
                    ["p", "19"],
                    ["q", "20"],
                    ["r", "21"],
                    ["s", "22"],
                    ["t", "23"],
                    ["u", "24"],
                    ["v", "25"],
                    ["w", "26"],
                    ["x", "27"],
                    ["y", "28"],
                    ["z", "29"],
                    ["1", "30"],
                    ["2", "31"],
                    ["3", "32"],
                    ["4", "33"],
                    ["5", "34"],
                    ["6", "35"],
                    ["7", "36"],
                    ["8", "37"],
                    ["9", "38"],
                    ["0", "39"],
                    ["Входить", "40"],
                    ["Ключ выхода (Esc)", "41"],
                    ["Пространство обратного пространства", "42"],
                    ["Ключ от вкладки (Tab)", "43"],
                    ["Космос", "44"],
                    ["-", "45"],
                    ["=", "46"],
                    ["[", "47"],
                    ["]", "48"],
                    ["\\", "49 "],
                    ["\#", "50"],
                    [";", "51"],
                    ["‘", "52"],
                    ["`", "53"],
                    [",", "54"],
                    [".", "55"],
                    ["/", "56"],
                    ["КапсЛок", "57"],
                    ["F1", "58"],
                    ["F2", "59"],
                    ["F3", "60"],
                    ["F4", "61"],
                    ["F5", "62"],
                    ["F6", "63"],
                    ["F7", "64"],
                    ["F8", "65"],
                    ["F9", "66"],
                    ["F10", "67"],
                    ["F11", "68"],
                    ["F12", "69"],
                    ["PrintScreen", "70"],
                    ["ScrollLock", "71"],
                    ["Pause", "72"],
                    ["Insert", "73"],
                    ["Home", "74"],
                    ["Delete", "76"],
                    ["End", "77"]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
Blockly.Blocks['usb_keyboard_sendkeys'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": null,
            "helpUrl": "",
            "colour": usb_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "Number",
                "type": "input_value",
                "name": "skey1"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "skey2"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "key"
            }],
            "tooltip": "№ 1 Специальный ключ Byte, № 2-7 Обычный байт ключ, Вы можете войти в него одновременно. 6 Ключ.",
            "message0": "USB Клавиатура отправляется Функциональные ключи %1 %2 Кнопка %3 "
        });
    },
    onchange: Blockly.Blocks['usb_keyboard_sendnum'].onchange,
    CONFLECT_TYPES: ["usb_midi_set_instrument_type", "usb_midi_send", "usb_midi_send_percussion"]
};
Blockly.Blocks['usb_mouse_event'] = {
    init: function () {
        this.jsonInit({
            "inputsInline": true,
            "colour": usb_colorSet,
            "output": "Number",
            "tooltip": "Событие щелчка мыши.",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["Без щелчка", "0"],
                    ["Левая кнопка", "1"],
                    ["Правая кнопка", "2"],
                    ["Средняя кнопка", "4"]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
Blockly.Blocks['usb_mouse_send'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": null,
            "helpUrl": "",
            "colour": usb_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "Number",
                "type": "input_value",
                "name": "event"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "x"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "y"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "wheel"
            }],
            "tooltip": "№ 1 Байт 3 Биты для правой и правой стороны и три средних ключа, Назад 3 Байты показаны отдельно X ось,Y ось, Слайдер",
            "message0": "USB мышь переместить x %2 y %3 Ролик %4 Назад %1 "
        });
    },
    onchange: Blockly.Blocks['usb_keyboard_sendnum'].onchange,
    CONFLECT_TYPES: ["usb_midi_set_instrument_type", "usb_midi_send", "usb_midi_send_percussion"]
};
Blockly.Blocks['usb_midi_send'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": !0,
            "helpUrl": "",
            "colour": usb_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "Number",
                "type": "input_value",
                "name": "channel"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "scale"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "diacritical"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "vol"
            }],
            "tooltip": "16 в 1-м канале, 2-й мелодии, 3-й том",
            "message0": "USB-MIDI Отправить Канал %1 сценарий %2 Звуковые символы %3 Громкость %4 "
        });
    },
    onchange: Blockly.Blocks['usb_keyboard_sendnum'].onchange,
    CONFLECT_TYPES: ["usb_keyboard_sendnum", "usb_keyboard_sendstr", "usb_keyboard_sendcmd", "usb_keyboard_sendkeys", "usb_mouse_send"]
};
Blockly.Blocks['usb_midi_set_instrument_type'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": !0,
            "helpUrl": "",
            "colour": usb_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "Number",
                "type": "input_value",
                "name": "channel"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "type"
            }],
            "tooltip": "16 в 1-м канале, 2-й мелодии, 3-й том",
            "message0": "USB-MIDI Настройки Канал %1 Звучит %2 "
        });
    },
    onchange: Blockly.Blocks['usb_keyboard_sendnum'].onchange,
    CONFLECT_TYPES: ["usb_keyboard_sendnum", "usb_keyboard_sendstr", "usb_keyboard_sendcmd", "usb_keyboard_sendkeys", "usb_mouse_send"]
};
Blockly.Blocks['usb_midi_send_percussion'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": !0,
            "helpUrl": "",
            "colour": usb_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "Number",
                "type": "input_value",
                "name": "type"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "vol"
            }],
            "tooltip": "16 в 1-м канале, 2-й мелодии, 3-й том",
            "message0": "USB-MIDI Отправить Забастовка %1 Громкость %2 "
        });
    },
    onchange: Blockly.Blocks['usb_keyboard_sendnum'].onchange,
    CONFLECT_TYPES: ["usb_keyboard_sendnum", "usb_keyboard_sendstr", "usb_keyboard_sendcmd", "usb_keyboard_sendkeys", "usb_mouse_send"]
};
Blockly.Blocks['midi_channel'] = {
    init: function () {
        this.jsonInit({
            "inputsInline": true,
            "colour": Blockly.Blocks.math.HUE,
            "output": "Number",
            "tooltip": "Каналы",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["0", "0"],
                    ["1", "1"],
                    ["2", "2"],
                    ["3", "3"],
                    ["4", "4"],
                    ["5", "5"],
                    ["6", "6"],
                    ["7", "7"],
                    ["8", "8"],
                    // ["9", "9"],
                    ["10", "10"],
                    ["11", "11"],
                    ["12", "12"],
                    ["13", "13"],
                    ["14", "14"],
                    ["15", "15"]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
// Blockly.Blocks['midi_channel_default'] = {
//     init: function () {
//         this.jsonInit({
//             "inputsInline": true,
//             "colour": usb_colorSet,
//             "output": "Number",
//             "tooltip": "通道。",
//             "message0": "%1",
//             "args0": [{
//                 "name": "value",
//                 "options": [
//                     ["0", "0"],
//                     ["1", "1"],
//                     ["2", "2"],
//                     ["3", "3"],
//                     ["4", "4"],
//                     ["5", "5"],
//                     ["6", "6"],
//                     ["7", "7"],
//                     ["8", "8"],
//                     ["10", "10"],
//                     ["11", "11"],
//                     ["12", "12"],
//                     ["13", "13"],
//                     ["14", "14"],
//                     ["15", "15"]
//                 ],
//                 "type": "field_dropdown"
//             }]
//         });
//     }
// };
Blockly.Blocks['midi_timbre'] = {
    init: function () {
        this.jsonInit({
            "inputsInline": true,
            "colour": Blockly.Blocks.math.HUE,
            "output": "Number",
            "tooltip": "Звучит",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["— Фортепиано —", "0.0"],
                    ["Акустический фортепиано Grand Piano (Acoustic Piano)", "0"],
                    ["Яркое акустическое пианино, яркое пианистское.", "1"],
                    ["Фортепиано Electrich Grand", "2"],
                    ["Honky-tunk Piano Bar Piano (альбом)", "3"],
                    ["Роудс Пиано, мягкое пианино.", "4"],
                    ["Хоровое пианино с хором фортепиано", "5"],
                    ["Харпсикордный ключ", "6"],
                    ["Клавихорд Коравикотт.", "7"],
                    ["— Хроматические ударные —", "8.0"],
                    ["Селеста.", "8"],
                    ["Глокенспиль", "9"],
                    ["Музыкальный бокс", "10"],
                    ["Вибрафон Виброфон", "11"],
                    ["Маримба Малимба.", "12"],
                    ["Ксилопон", "13"],
                    ["Трубчатые колокола", "14"],
                    ["Дёрсимер, скрипка.", "15"],
                    ["— Орган —", "16.0"],
                    ["Хэммонд Орган, аккордеон.", "16"],
                    ["Ударный орган", "17"],
                    ["Rock Organ Rock Органический орган", "18"],
                    ["Орган церкви.", "19"],
                    ["Кларнет из Рида Органа", "20"],
                    ["Аккордеон Аккордион", "21"],
                    ["Хармоника.", "22"],
                    ["Танго Аккордеон Танго", "23"],
                    ["— Гитара —", "24.0"],
                    ["Акустическая гитара (Nylon)", "24"],
                    ["Акустическая гитара (сталь)", "25"],
                    ["Электрическая гитара (джаз)", "26"],
                    ["Электрическая гитара (чистая)", "27"],
                    ["Электрическая гитара (измененная)", "28"],
                    ["Overdriven Guitar, электрогитара с водителем", "29"],
                    ["Disturtion Guitar с ложной электрогитарой", "30"],
                    ["Гитарная гармоника, гитары и музыка.", "31"],
                    ["— Бас —", "32.0"],
                    ["Акустический бас, Большой бас.", "32"],
                    ["Электрический бас (пальцо) электробет (ложный)", "33"],
                    ["Электрический бас (пик) электробастер (бурение)", "34"],
                    ["Безупречный Басс.", "35"],
                    ["Slap Bass 1 Пять Bass 1", "36"],
                    ["Слэп-бас 2", "37"],
                    ["Syndh Bass 1 Композитный Bass1", "38"],
                    ["Syndh Bass 2 Композитный Bass2", "39"],
                    ["— Струнные —", "40.0"],
                    ["Фиолетовая скрипка.", "40"],
                    ["Viola Скрипка", "41"],
                    ["Cello Виолончель", "42"],
                    ["Виолончель контрабасового баса", "43"],
                    ["Тремоло струнных", "44"],
                    ["Pizzicato Springs Strings Dials (альбом)", "45"],
                    ["Оркестровая арфа Harp harp", "46"],
                    ["Звуковой барабан Timpani", "47"],
                    ["— Ансамбль —", "48.0"],
                    ["String Ensemble 1 Струнные аккорды 1", "48"],
                    ["String Ensemble 2 Струнные аккорды 2", "49"],
                    ["Синтезированные струнные 1", "50"],
                    ["Синтезированные струнные 2", "51"],
                    ["Хор Ааас, \"Аааа!\"", "52"],
                    ["Голос Оох Голос \"ДО\"", "53"],
                    ["Syrnth Voice Синт Голос", "54"],
                    ["Исполнитель: Hit Crunch", "55"],
                    ["— Медные духовые —", "56.0"],
                    ["Маленькая труба", "56"],
                    ["Тромбон Лонг", "57"],
                    ["Tuba Большой", "58"],
                    ["Приглушенная труба со слабым оратором", "59"],
                    ["Французский Рог (Run)", "60"],
                    ["Brass Section Copper Tube Group (песчаный аккорд)", "61"],
                    ["Синтезированные медные духовые 1", "62"],
                    ["Синтезированные медные духовые 2", "63"],
                    ["— Язычковые —", "64.0"],
                    ["Сопрано Саксонский, высокозвуковой саксофон", "64"],
                    ["Альто Саксон, звук саксофона.", "65"],
                    ["Тенор Саксонский средний саксофон", "66"],
                    ["Баритон Саксон, бас-саксофон.", "67"],
                    ["Oboe Бронзовый", "68"],
                    ["Английский Рог.", "69"],
                    ["Бассон Бассона (одеяло)", "70"],
                    ["Кларнет кларнет (черная трубка)", "71"],
                    ["— Флейты —", "72.0"],
                    ["Флейта Пикколо", "72"],
                    ["Flute Трубы", "73"],
                    ["Рекордер Pipe", "74"],
                    ["Пан флейтовые грибы", "75"],
                    ["Таблетка для вздутия батла", "76"],
                    ["Сякухати", "77"],
                    ["Свисток свистка", "78"],
                    ["Окарина Окарена.", "79"],
                    ["— Синтезатор, соло —", "80.0"],
                    ["Ведущий 1 (квадратный) синт-ведущий 1(танговые волны)", "80"],
                    ["Свинец 2 (савуф) Синтетический свинец 2(савуостовые волны)", "81"],
                    ["Lead 3 (caliope lead) синтезатор, соло 3", "82"],
                    ["Lead 4 (chiff lead) синтезатор, соло 4", "83"],
                    ["Ведущий 5 (чаранг) синт-лид 5", "84"],
                    ["Ведущий 6 (голос) синтезаторы ведущие 6 (человеческий голос)", "85"],
                    ["Lead 7 (fifths) синтезатор, соло 7( Пять градусов параллельно )", "86"],
                    ["Ведущий 8 (бас+лид) синтезаторы 8 (Басска)", "87"],
                    ["— Синтезатор, фон —", "88.0"],
                    ["Pad1 (новый век) синтетический звук1 (Новый век).", "88"],
                    ["Pad 2 (теплый) синтетический звук 2 (тёплый).", "89"],
                    ["Пад 3 (полисинт) синтетический звук3", "90"],
                    ["Pad 4 (хор) синтетический звук 4 (гребение)", "91"],
                    ["Пад 5 (с луком) синтетический звук5", "92"],
                    ["Pad 6 (металлический) синтетический звук6 (металлический звук)", "93"],
                    ["Пад 7 (гало) синтетический звук 7 (Хорк)", "94"],
                    ["Pad 8 (сланцевый) синтетический звук8", "95"],
                    ["— Эффекты синтезатора —", "96.0"],
                    ["FX1 (дождь) синтез эффект 1 Звук дождя", "96"],
                    ["FX 2 (sundtrack) эффект синтеза 2 трека", "97"],
                    ["FX 3 (кристаллический) синт-эффект 3 Кристалл", "98"],
                    ["FX 4 (атмосфера) - синтез 4 атмосфера", "99"],
                    ["FX 5 (яркостный) эффект синтеза 5 ярких", "100"],
                    ["FX 6 (гоблины) синтетическое действие 6", "101"],
                    ["FX 7 (эхо) синт-эффект 7 Эхо", "102"],
                    ["FX 8 (sci-fi) синт-эффект 8 Sci-Fiction", "103"],
                    ["— Народные инструменты —", "104.0"],
                    ["Ситар Ситтар (Индия)", "104"],
                    ["Банджо Банджу (американский)", "105"],
                    ["Shamisen Triple (Япония)", "106"],
                    ["Koto Thirteen Kite (Япония)", "107"],
                    ["Калимба Калима", "108"],
                    ["Флейта из ведра", "109"],
                    ["Национальный нарушитель Fiddle", "110"],
                    ["Shanai Сана", "111"],
                    ["— Ударные —", "112.0"],
                    ["Tink Bell Tink Белл", "112"],
                    ["Агого, братский барабан.", "113"],
                    ["Стальные барабаны Steel Drums", "114"],
                    ["Деревянный блок, дровяной рыбок.", "115"],
                    ["Тайко Драм, тоже барабан.", "116"],
                    ["Мелодичный Том, барабаны.", "117"],
                    ["Syrnth Drum Synth Dram (альбом)", "118"],
                    ["Обратный цимбал", "119"],
                    ["— Звуковые эффекты —", "120.0"],
                    ["Гитара Fret Noise, гитара для шума.", "120"],
                    ["Шум дыхания", "121"],
                    ["Морские волны", "122"],
                    ["Птичий твит", "123"],
                    ["Телефонный звонок Ring", "124"],
                    ["Вертолет Вертолёт", "125"],
                    ["Аплодисменты Аплоды", "126"],
                    ["Выстрел", "127"]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
Blockly.Blocks['midi_timbre_percussion'] = {
    init: function () {
        this.jsonInit({
            "inputsInline": true,
            "colour": Blockly.Blocks.math.HUE,
            "output": "Number",
            "tooltip": "Поймай музыку.",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["Акустический барабан Bas Drum", "35"],
                    ["Bass_Drum_1 Бас", "36"],
                    ["Side_Stick пограничный удар", "37"],
                    ["Acoustic_Snare Drum (альбом)", "38"],
                    ["Hand_CLap Хлопни руками", "39"],
                    ["Elestric_Snarre drums (ближе)", "40"],
                    ["Low_Floor_Tom Drum (минимальный)", "41"],
                    ["Closed_HiHat_E1Little (закрыто)", "42"],
                    ["High_Floor_Tom (низкий)", "43"],
                    ["Pedal_Hihat_E1 Шаг", "44"],
                    ["Low_Tom Drum (средняя низкую)", "45"],
                    ["Open_HiHatLine (открыт)", "46"],
                    ["Средний низкий том", "47"],
                    ["High_Mid_Tom Drum (средний рост)", "48"],
                    ["Crash_Cymbal Drum (среднего уровня)", "49"],
                    ["Том Том (High Tom)", "50"],
                    ["Ride_Cymbal_1 Thick Hanging (низкий)", "51"],
                    ["Китайский язык: Cymbal Turn", "52"],
                    ["Ride_Bell Толстый Зип (C)", "53"],
                    ["Барабанчик с колокольчиком Тамбурина", "54"],
                    ["Splash_Cymbal, маленькая строптивая.", "55"],
                    ["Коровий колокол, Коровья колокольня.", "56"],
                    ["Crash_Cymbal_2 Thin-Standing (высокий)", "57"],
                    ["Вибраслэп", "58"],
                    ["Ride_Cymbal_2 Hicked Scrap (Высокая)", "59"],
                    ["High_Bongo Bongo (высокий)", "60"],
                    ["Low_Bongo Bongo (низкий уровень)", "61"],
                    ["Mute_Hi_Conga Concand (закрыт)", "62"],
                    ["Open_Hi_Conga Concorm (высокооткрытый)", "63"],
                    ["Low_Conga Concorm (низкий уровень)", "64"],
                    ["High_Timbale Side Drum (альбом)", "65"],
                    ["Low_Timbale Side Drum (низкий)", "66"],
                    ["High_Agogo Латинский колокол (высокий)", "67"],
                    ["Low_Agogo Латинский колокол (низкий)", "68"],
                    ["Кабаса, Каска.", "69"],
                    ["Маракас.", "70"],
                    ["Short_Whistle_E2 (короткометражный)", "71"],
                    ["Long_Whistle_E2 (Долго)", "72"],
                    ["Short_Guiro_E3 Scratch (короткометражный)", "73"],
                    ["Long_Guiro_E3 Scratch (Долго)", "74"],
                    ["Claves Скремблирующие палочки", "75"],
                    ["Hi_Wood_Block Box (высокий)", "76"],
                    ["Low_Wood_Block Box (низкий)", "77"],
                    ["Mute_Cuica_E4 La Drum (закрыт)", "78"],
                    ["Open_Cuica_E4 Raden (открыт)", "79"],
                    ["Mute_Triangle_E5 (закрыто)", "80"],
                    ["Open_Triangle_E5 (открыт)", "81"]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
Blockly.Blocks['midi_scale'] = {
    init: function () {
        this.jsonInit({
            "inputsInline": true,
            "colour": Blockly.Blocks.math.HUE,
            "output": "Number",
            "tooltip": "Сценарий",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["-1", "-1"],
                    ["0", "0"],
                    ["1", "1"],
                    ["2", "2"],
                    ["3", "3"],
                    ["4", "4"],
                    ["5", "5"],
                    ["6", "6"],
                    ["7", "7"],
                    ["8", "8"],
                    ["9", "9"]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
Blockly.Blocks['midi_diacritical'] = {
    init: function () {
        this.jsonInit({
            "inputsInline": true,
            "colour": Blockly.Blocks.math.HUE,
            "output": "Number",
            "tooltip": "Звуковые знаки",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["C", "0"],
                    ["C#", "1"],
                    ["D", "2"],
                    ["D#", "3"],
                    ["E", "4"],
                    ["F", "5"],
                    ["F#", "6"],
                    ["G", "7"],
                    ["G#", "8"],
                    ["A", "9"],
                    ["A#", "10"],
                    ["B", "11"]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
Blockly.Blocks['hardware_midi_send'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": !0,
            "helpUrl": "",
            "colour": act_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "Number",
                "type": "input_value",
                "name": "channel"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "scale"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "diacritical"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "vol"
            }, {
                "check": ["Number", Number],
                "type": "input_value",
                "name": "port"
            }],
            "tooltip": "16 в 1-м канале, 2-й мелодии, 3-й том",
            "message0": "MIDI %5 Отправить Канал %1 сценарий %2 Звуковые символы %3 Громкость %4 "
        });
    }
};
Blockly.Blocks['hardware_midi_set_ins_type'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": !0,
            "helpUrl": "",
            "colour": act_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "Number",
                "type": "input_value",
                "name": "channel"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "type"
            }, {
                "check": ["Number", Number],
                "type": "input_value",
                "name": "port"
            }],
            "tooltip": "16 в 1-м канале, 2-й мелодии, 3-й том",
            "message0": "MIDI %3 Настройки Канал %1 Звучит %2 "
        });
    }
};
Blockly.Blocks['hardware_midi_send_percussion'] = {
    init: function () {
        this.jsonInit({
            "nextStatement": null,
            "previousStatement": !0,
            "helpUrl": "",
            "colour": act_colorSet,
            "inputsInline": true,
            "args0": [{
                "check": "Number",
                "type": "input_value",
                "name": "type"
            }, {
                "check": "Number",
                "type": "input_value",
                "name": "vol"
            }, {
                "check": ["Number", Number],
                "type": "input_value",
                "name": "port"
            }],
            "tooltip": "16 в 1-м канале, 2-й мелодии, 3-й том",
            "message0": "MIDI %3 Отправить Забастовка %1 Громкость %2 "
        });
    }
};