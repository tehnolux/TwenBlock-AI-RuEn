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
			"tooltip": "物联网发送字符串到mac地址对应设备",
			"message0": "物联网-发送字符串 %2 到MAC地址 %1 "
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
			"tooltip": "物联网发送数字到mac地址对应设备",
			"message0": "物联网-发送数值 %2 到MAC地址 %1  "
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
			"tooltip": "物联网发送变量到mac地址对应设备",
			"message0": "物联网-发送变量 %2 = %3 到MAC地址 %1"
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
			"tooltip": "物联网发送变量到网站",
			"message0": "物联网-上传变量 %1 = %2 "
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
			"tooltip": "物联网发送数字到网站",
			"message0": "物联网-上传数值 %1 "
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
			"tooltip": "物联网上传消息到网站",
			"message0": "物联网-上传字符串 %1 "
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
			"tooltip": "设备从物联网检测到消息",
			"message0": "物联网-检测到消息"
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
			"tooltip": "设备从物联网读取消息",
			"message0": "物联网-读取消息"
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
			"tooltip": "从消息中截取数字",
			"message0": "物联网-从消息 %1 中读取数值"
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
			"tooltip": "从消息中读取变量的值",
			"message0": "物联网-从消息 %2 中读取变量 %1 的值"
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
					["网络时间", "time"],
					["MAC地址", "mac"],
					["版本", "version"]
				],
				"type": "field_dropdown"
			}],
			"colour": wifi_colorSet,
			"inputsInline": true,
			"tooltip": "设备从物联网读取需求信息",
			"message0": "物联网-读取%1"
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
			"tooltip": "物联网连接wifi",
			"message0": "物联网-设置wifi名称 %1 wifi密码 %2 "
		});
	}
};