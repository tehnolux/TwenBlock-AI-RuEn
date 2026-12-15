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
            "tooltip": "Expectation of successful connection USB, to start using it after successful connection.",
            "message0": "Initiate and wait, while USB-The connection will be successful"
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
            "tooltip": "USB-keyboard.",
            "message0": "USB The keyboard sends the value %1 "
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
            "tooltip": "USB keyboard sends out a line.",
            "message0": "USB Keyboard Send English %1 "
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
            "tooltip": "Windows default-run.",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["Calculator", "\"calc\""],
                    ["Notebook", "\"notepad\""],
                    ["Painting board", "\"mspaint\""],
                    ["Written advice", "\"write\""],
                    ["Media Player", "\"dvdplay\""],
                    ["Screenshots Tool", "\"SnippingTool\""]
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
            "tooltip": "USB keyboard sends command.",
            "message0": "USB Opening the keyboard %1 "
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
            "tooltip": "Functional keys",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["No", "0"],
                    ["Ctrl", "1"],
                    ["Shift", "2"],
                    ["Alt", "4"],
                    ["Windows keyboard", "8"]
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
            "tooltip": "Press the key",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["No", "0"],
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
                    ["Come in", "40"],
                    ["Key to exit (Esc)", "41"],
                    ["The space of the back space", "42"],
                    ["Tab key (Tab)", "43"],
                    ["Space", "44"],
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
                    ["CapsLook", "57"],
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
            "tooltip": "№ 1 Special key Byte, № 2-7 A simple byte key, You can enter it at the same time. 6 Key key.",
            "message0": "USB Keyboard is sent to Functional Keys %1 %2 Button %3 "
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
            "tooltip": "Mouse click event.",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["No clicking", "0"],
                    ["Left button", "1"],
                    ["Right button", "2"],
                    ["Middle button", "4"]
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
            "tooltip": "№ 1 Byte 3 Bits for right and right side and three middle keys, Back up 3 Bytes shown separately X pivot,Y pivot, Slider",
            "message0": "USB move x %2 y %3 Roller %4 Back up %1 "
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
            "tooltip": "16 in 1-channel, 2-j, 3-vol",
            "message0": "USB-MIDI Send the Canal %1 scripture %2 Sound symbols %3 Loudness %4 "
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
            "tooltip": "16 in 1-channel, 2-j, 3-vol",
            "message0": "USB-MIDI Channel settings %1 Sounds like it %2 "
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
            "tooltip": "16 in 1-channel, 2-j, 3-vol",
            "message0": "USB-MIDI Send Strike %1 Loudness %2 "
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
            "tooltip": "Channels",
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
            "tooltip": "Sounds like it",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["— Piano —", "0.0"],
                    ["Acoustic piano Grand Piano (Acoustic Piano)", "0"],
                    ["Bright acoustic piano, flamboyant.", "1"],
                    ["Piano Electrich Grand", "2"],
                    ["Honky-tunk Piano Bar Piano (album)", "3"],
                    ["Rhodes Piano, piano-play.", "4"],
                    ["Choral piano with piano choir", "5"],
                    ["Harpsicord key", "6"],
                    ["Clavihord Coravicott.", "7"],
                    ["— Chromatic percussion —", "8.0"],
                    ["Celeste.", "8"],
                    ["Glockenspil", "9"],
                    ["Music boxing", "10"],
                    ["Vibrafon Vibrophone", "11"],
                    ["Marimba Malimba.", "12"],
                    ["Xylopon", "13"],
                    ["Tubular bells", "14"],
                    ["Dersimer, violin.", "15"],
                    ["— Authority —", "16.0"],
                    ["Hammond Organ, accordion.", "16"],
                    ["Impact organ", "17"],
                    ["Rock Organ Rock Organic organ", "18"],
                    ["Organ.", "19"],
                    ["The clarinet from Reed Organa", "20"],
                    ["Accordion Accordion", "21"],
                    ["Harmonica.", "22"],
                    ["Tango Accordion Tango", "23"],
                    ["— Guitar —", "24.0"],
                    ["Acoustic guitar (Nylon)", "24"],
                    ["Acoustic guitar (steel)", "25"],
                    ["Electric guitar (jazz)", "26"],
                    ["Electric guitar (pure)", "27"],
                    ["Electric guitar (modified)", "28"],
                    ["Overdriven Guitar, electric-guitar", "29"],
                    ["Disturtion Guitar false-guitar", "30"],
                    ["Guitar harmonica, guitars and music.", "31"],
                    ["— Bass —", "32.0"],
                    ["Acoustic bass, Big bass.", "32"],
                    ["Electric bass (finger) electrobete (false)", "33"],
                    ["Electric bass (peak) electricbuster (drilling)", "34"],
                    ["Impeccable Bass.", "35"],
                    ["Slap Bass 1 Five Bass 1", "36"],
                    ["Slap-bass 2", "37"],
                    ["Syndh Bass 1 Composite Bass1", "38"],
                    ["Syndh Bass 2 Composite Bass2", "39"],
                    ["— Strings —", "40.0"],
                    ["Violin.", "40"],
                    ["Viola Violin", "41"],
                    ["Cello Cell cello", "42"],
                    ["A double bass cello", "43"],
                    ["Tremolo strings", "44"],
                    ["Pizzicato Springs Strings Dials (album)", "45"],
                    ["Orchestra harp Harp harp", "46"],
                    ["Sound drum Timpani", "47"],
                    ["— Ensemble —", "48.0"],
                    ["String Ensemble 1 String chords 1", "48"],
                    ["String Ensemble 2 String chords 2", "49"],
                    ["Synthesized strings 1", "50"],
                    ["Synthesized strings 2", "51"],
                    ["Choir Aaas, \"Aah!\"", "52"],
                    ["Voice of Ooh Voice \"DOO\"", "53"],
                    ["Syrnth Voice Sint Voice", "54"],
                    ["Executive: Hit Crunch", "55"],
                    ["— Copper wind —", "56.0"],
                    ["Little trumpet", "56"],
                    ["Trombone long", "57"],
                    ["Tuba Large", "58"],
                    ["A muted trumpet with a weak speaker", "59"],
                    ["The Horn of France (Run)", "60"],
                    ["Brass Section Copper Tube Group (sand-chord)", "61"],
                    ["Synthesized copper brass 1", "62"],
                    ["Synthesized copper brass 2", "63"],
                    ["— Pinguistic —", "64.0"],
                    ["Soprano Saxon, high-sonic", "64"],
                    ["Alto Saxon, saxophone.", "65"],
                    ["Tenor Saxon Middle Saxophone", "66"],
                    ["Baritone Saxon, bassophone.", "67"],
                    ["Oboe Bronze", "68"],
                    ["The Horn of England.", "69"],
                    ["Basson Basson (blanket)", "70"],
                    ["Clarinet clarinet (black-tube)", "71"],
                    ["— Flutes —", "72.0"],
                    ["Piccolo’s flute", "72"],
                    ["Flute Pipes", "73"],
                    ["Recorder Pipe", "74"],
                    ["Pan flute mushroom", "75"],
                    ["Battle-bloating pill", "76"],
                    ["Shakuhachi", "77"],
                    ["Whistling", "78"],
                    ["Okarina Okarena.", "79"],
                    ["— Synthesizer, solo —", "80.0"],
                    ["Leading 1 (square) synth-leader 1(thang-wave)", "80"],
                    ["Lead 2 (saw) Synthetic lead 2(savoost)", "81"],
                    ["Lead 3 (caliope lead) synthesizer, solo 3", "82"],
                    ["Lead 4 (chiff lead) synthesizer, solo 4", "83"],
                    ["Leading 5 (charang) synth-lead 5", "84"],
                    ["Leading 6 (voice) synthesizer 6 (voice)", "85"],
                    ["Lead 7 (fifths) synthesizer, solo 7( Five degrees parallel )", "86"],
                    ["Leading 8 (bass+lead) synthesizer 8 (Basque)", "87"],
                    ["— Synthesizer, background —", "88.0"],
                    ["Pad1 (new) synthetic1 (The New Age).", "88"],
                    ["Pad 2 (warm) synthetic 2 (warm).", "89"],
                    ["Pad 3 (polysynthesis) synthetic3", "90"],
                    ["Pad 4 (choir) synthetic 4 (rowing)", "91"],
                    ["Pad 5 (bowed) synthetic5", "92"],
                    ["Pad 6 (metallic) synthetic6 (metallic)", "93"],
                    ["Pad 7 (halo) synthetic 7 (Chork)", "94"],
                    ["Pad 8 (slate) synthetic8", "95"],
                    ["— Synthetic effects —", "96.0"],
                    ["FX1 (rain) synthesis 1 The sound of rain", "96"],
                    ["FX 2 (sundtrack) synthesis 2 track", "97"],
                    ["FX 3 (crystalline) synth-effect 3 Crystal", "98"],
                    ["FX 4 (atmosphere) - synthesis 4 atmosphere", "99"],
                    ["FX 5 (brightness) synthesis 5 bright", "100"],
                    ["FX 6 (goblins) synthetic 6", "101"],
                    ["FX 7 (echo) synth-effect 7 Echo", "102"],
                    ["FX 8 (sci-fi) synth-effect 8 Sci-Fiction", "103"],
                    ["— Folk instruments —", "104.0"],
                    ["Sitar Sittar (India)", "104"],
                    ["Banjo Banju (American)", "105"],
                    ["Shamisen Triple (Japan)", "106"],
                    ["Koto Thirteen Kite (Japan)", "107"],
                    ["Kalimba Kalimba", "108"],
                    ["A bucket flute", "109"],
                    ["National violator Fiddle", "110"],
                    ["Shanai Sana", "111"],
                    ["— Shocking —", "112.0"],
                    ["Tink Bell Tink Belle", "112"],
                    ["Agogo, frat-drum.", "113"],
                    ["Steel drums Steel Drums", "114"],
                    ["Wood block, woodfish.", "115"],
                    ["Taiko Drum, drum.", "116"],
                    ["Tom, melodic, drumming.", "117"],
                    ["Syrnth Drum Synth Dram (album)", "118"],
                    ["Reverse cymbal", "119"],
                    ["— Sound effects —", "120.0"],
                    ["Guitar Fret Noise, noise-guitar.", "120"],
                    ["Breathing noise", "121"],
                    ["Sea waves", "122"],
                    ["Bird tweet", "123"],
                    ["Phone call Ring", "124"],
                    ["Helicopter helicopter", "125"],
                    ["Applause from Applause", "126"],
                    ["Shot", "127"]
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
            "tooltip": "Catch the music.",
            "message0": "%1",
            "args0": [{
                "name": "value",
                "options": [
                    ["Acoustic drum Bas Drum", "35"],
                    ["Bass_Drum_1 Bass", "36"],
                    ["Side_Stick border-strike", "37"],
                    ["Acoustic_Snare Drum (album)", "38"],
                    ["Hand_CLap Hands slap", "39"],
                    ["Elestric_Snarre drums (nearer)", "40"],
                    ["Low_Floor_Tom Drum (minimum)", "41"],
                    ["Closed_HiHat_E1Little (closed)", "42"],
                    ["High_Floor_Tom (low-key)", "43"],
                    ["Pedal_Hihat_E1 Step", "44"],
                    ["Low_Tom Drum (low-level)", "45"],
                    ["Open_HiHatLine (open-minded)", "46"],
                    ["Average low volume", "47"],
                    ["High_Mid_Tom Drum (mid-range)", "48"],
                    ["Crash_Cymbal Drum (middle-level)", "49"],
                    ["Tom Tom (High Tom)", "50"],
                    ["Ride_Cymbal_1 Thick Hanging (low-key)", "51"],
                    ["Chinese: Cymbal Turn", "52"],
                    ["Ride_Bell Fat Zip (C)", "53"],
                    ["Drummer with Tamburina bell", "54"],
                    ["Splash_Cymbal, slutty.", "55"],
                    ["Cow bell, Cow bell tower.", "56"],
                    ["Crash_Cymbal_2 Thin-Standing (high-end)", "57"],
                    ["Vibraslap", "58"],
                    ["Ride_Cymbal_2 Hicked Scrap (Tall)", "59"],
                    ["High_Bongo Bongo (high-end)", "60"],
                    ["Low_Bongo Bongo (low-level)", "61"],
                    ["Mute_Hi_Conga Concand (closed)", "62"],
                    ["Open_Hi_Conga Concorm (high-open)", "63"],
                    ["Low_Conga Concorm (low-level)", "64"],
                    ["High_Timbale Side Drum (album)", "65"],
                    ["Low_Timbale Side Drum (low-key)", "66"],
                    ["High_Agogo Latin bell (high-end)", "67"],
                    ["Low_Agogo Latin bell (low-key)", "68"],
                    ["Kabasa, Casca.", "69"],
                    ["Maracas.", "70"],
                    ["Short_Whistle_E2 (short-form)", "71"],
                    ["Long_Whistle_E2 (Long time)", "72"],
                    ["Short_Guiro_E3 Scratch (short-form)", "73"],
                    ["Long_Guiro_E3 Scratch (Long time)", "74"],
                    ["Claves Scrambling sticks", "75"],
                    ["Hi_Wood_Block Box (high-end)", "76"],
                    ["Low_Wood_Block Box (low-key)", "77"],
                    ["Mute_Cuica_E4 La Drum (closed)", "78"],
                    ["Open_Cuica_E4 Raden (open-minded)", "79"],
                    ["Mute_Triangle_E5 (closed)", "80"],
                    ["Open_Triangle_E5 (open-minded)", "81"]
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
            "tooltip": "Script",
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
            "tooltip": "Sound signs",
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
            "tooltip": "16 in 1-channel, 2-j, 3-vol",
            "message0": "MIDI %5 Send the Canal %1 scripture %2 Sound symbols %3 Loudness %4 "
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
            "tooltip": "16 in 1-channel, 2-j, 3-vol",
            "message0": "MIDI %3 Channel settings %1 Sounds like it %2 "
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
            "tooltip": "16 in 1-channel, 2-j, 3-vol",
            "message0": "MIDI %3 Send Strike %1 Loudness %2 "
        });
    }
};