'use strict';

goog.provide('Blockly.Blocks.colour');
goog.require('Blockly.Blocks');
goog.require('Blockly.constants');

Blockly.Blocks['haodabit_DELAY'] = {
    init: function() {
        this.jsonInit({
            "inputsInline": true,
            "nextStatement": null,
            "previousStatement": null,
            "helpUrl": "http://haohaodada.com/",
            "colour": 120,
            "tooltip": "Задержка на некоторое время.",
            "message0": "Задержка %1 %2 ",
            "args0": [{ "check": "Number", "type": "input_value", "name": "ioinput" }, {
                "name": "state",
                "options": [
                    ["мс", "delay"],
                    ["мкс", "delayMicroseconds"]
                ],
                "type": "field_dropdown"
            }]
        });
    }
};
Blockly.Blocks['haodabit_millis'] = {
    init: function() {
        this.jsonInit({
            "output": "Number",
            "helpUrl": "http://haohaodada.com/",
            "colour": 120,
            "args0": [{
                "name": "ioinput",
                "options": [
                    ["мс", "millis"],
                    ["мкс", "micros"]
                ],
                "type": "field_dropdown"
            }],
            "inputsInline": true,
            "tooltip": "таймер",
            "message0": "Таймер (%1)"
        });
    }
};