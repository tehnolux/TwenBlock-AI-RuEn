'use strict';

goog.provide('Blockly.Blocks.colour');
goog.require('Blockly.Blocks');
goog.require('Blockly.constants');

var wifi_colorSet = '#176C9D';
Blockly.Blocks['haodabit_wifi_publish'] = {
	init: function () {
		this.jsonInit({
			"nextStatement": null,
			"previousStatement": null,
			"helpUrl": "",
			"colour": wifi_colorSet,
			"args0": [{
				"check": "String",
				"type": "input_value",
				"name": "mac"
			}, {
				"check": "String",
				"type": "input_value",
				"name": "string"
			}],
			"inputsInline": true,
			"tooltip": "Iot sends a string to the device to counteract addresses Mac",
			"message0": "IoT — line %2 on MAC %1 "
		});
	}
};
Blockly.Blocks['haodabit_wifi_publish_number'] = {
	init: function () {
		this.jsonInit({
			"nextStatement": null,
			"previousStatement": null,
			"helpUrl": "",
			"colour": wifi_colorSet,
			"args0": [{
				"check": "String",
				"type": "input_value",
				"name": "mac"
			}, {
				"check": "Number",
				"type": "input_value",
				"name": "string"
			}],
			"inputsInline": true,
			"tooltip": "Iot sends numerical code to the device to counteract addresses Mac",
			"message0": "IoT — number %2 on MAC %1  "
		});
	}
};
Blockly.Blocks['haodabit_wifi_publish_name'] = {
	init: function () {
		this.jsonInit({
			"nextStatement": null,
			"previousStatement": null,
			"helpUrl": "",
			"colour": wifi_colorSet,
			"args0": [{
				"check": "String",
				"type": "input_value",
				"name": "mac"
			}, {
				"check": "String",
				"type": "input_value",
				"name": "string"
			}, {
				"check": "Number",
				"type": "input_value",
				"name": "num"
			}],
			"inputsInline": true,
			"tooltip": "IoT sends variables to the device to counteract addresses Mac",
			"message0": "IoT - Send variables %2 = %3 to MAC Address %1"
		});
	}
};
Blockly.Blocks['haodabit_wifi_upload_name'] = {
	init: function () {
		this.jsonInit({
			"nextStatement": null,
			"previousStatement": null,
			"helpUrl": "",
			"colour": wifi_colorSet,
			"args0": [{
					"check": "String",
					"type": "input_value",
					"name": "string"
				},
				{
					"check": "Number",
					"type": "input_value",
					"name": "num"
				}
			],
			"inputsInline": true,
			"tooltip": "IoT sends variables to the site",
			"message0": "IoT — variable %1 = %2 "
		});
	}
};
Blockly.Blocks['haodabit_wifi_upload_number'] = {
	init: function () {
		this.jsonInit({
			"nextStatement": null,
			"previousStatement": null,
			"helpUrl": "",
			"colour": wifi_colorSet,
			"args0": [{
				"check": "Number",
				"type": "input_value",
				"name": "string"
			}],
			"inputsInline": true,
			"tooltip": "Iot sends numbers to the site",
			"message0": "IoT — pass %1 "
		});
	}
};
Blockly.Blocks['haodabit_wifi_upload'] = {
	init: function () {
		this.jsonInit({
			"nextStatement": null,
			"previousStatement": null,
			"helpUrl": "",
			"colour": wifi_colorSet,
			"args0": [{
				"check": "String",
				"type": "input_value",
				"name": "string"
			}],
			"inputsInline": true,
			"tooltip": "Iot uploading messages to the site",
			"message0": "IoT — line %1 "
		});
	}
};

Blockly.Blocks['haodabit_wifi_available'] = {
	init: function () {
		this.jsonInit({
			"output": "Boolean",
			"helpUrl": "",
			"colour": wifi_colorSet,
			"inputsInline": true,
			"tooltip": "The device detected a message from Iot",
			"message0": "IoT — There’s a message"
		});
	}
};
Blockly.Blocks['haodabit_wifi_reads'] = {
	init: function () {
		this.jsonInit({
			"output": "String",
			"helpUrl": "",
			"colour": wifi_colorSet,
			"inputsInline": true,
			"tooltip": "The device reads messages Iot",
			"message0": "IoT — read"
		});
	}
};
Blockly.Blocks['haodabit_wifi_read_number'] = {
	init: function () {
		this.jsonInit({
			"output": "Number",
			"helpUrl": "",
			"colour": wifi_colorSet,
			"args0": [{
				"check": "String",
				"type": "input_value",
				"name": "string"
			}],
			"inputsInline": true,
			"tooltip": "Interception of numbers from messages",
			"message0": "IoT — number %1"
		});
	}
};
Blockly.Blocks['haodabit_wifi_read_name'] = {
	init: function () {
		this.jsonInit({
			"output": "Number",
			"helpUrl": "",
			"colour": wifi_colorSet,
			"args0": [{
				"check": "String",
				"type": "input_value",
				"name": "string"
			}, {
				"check": "String",
				"type": "input_value",
				"name": "STR"
			}],
			"inputsInline": true,
			"tooltip": "Read the variable value from the message",
			"message0": "IoT — message %2 variable %1"
		});
	}
};
Blockly.Blocks['haodabit_wifi_read'] = {
	init: function () {
		this.jsonInit({
			"output": "String",
			"helpUrl": "",
			"args0": [{
				"name": "state",
				"options": [
					["Network time", "time"],
					["MAC-address", "mac"],
					["Version", "version"]
				],
				"type": "field_dropdown"
			}],
			"colour": wifi_colorSet,
			"inputsInline": true,
			"tooltip": "Device for reading information about demand from Iot",
			"message0": "IoT — read %1"
		});
	}
};
Blockly.Blocks['haodabit_setwifi'] = {
	init: function () {
		this.jsonInit({
			"nextStatement": null,
			"previousStatement": null,
			"helpUrl": "",
			"colour": wifi_colorSet,
			"args0": [{
				"check": "String",
				"type": "input_value",
				"name": "SSID"
			}, {
				"check": "String",
				"type": "input_value",
				"name": "password"
			}],
			"inputsInline": true,
			"tooltip": "Goods network wifi",
			"message0": "IoT - setting wifi Name %1 wifi Password %2 "
		});
	}
};