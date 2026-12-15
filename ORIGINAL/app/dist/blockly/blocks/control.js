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
            "tooltip": "延时一段时间。",
            "message0": "延时 %1 %2 ",
            "args0": [{ "check": "Number", "type": "input_value", "name": "ioinput" }, {
                "name": "state",
                "options": [
                    ["毫秒", "delay"],
                    ["微秒", "delayMicroseconds"]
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
                    ["毫秒", "millis"],
                    ["微秒", "micros"]
                ],
                "type": "field_dropdown"
            }],
            "inputsInline": true,
            "tooltip": "计时器",
            "message0": "计时器( %1)"
        });
    }
};