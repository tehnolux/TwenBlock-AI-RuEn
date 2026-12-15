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
			"tooltip": "Iot отправляет строку на устройство для противодействия адресам Mac",
			"message0": "IoT — строку %2 на MAC %1 "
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
			"tooltip": "Iot отправляет числовой код на устройство для противодействия адресам Mac",
			"message0": "IoT — число %2 на MAC %1  "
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
			"tooltip": "IoT отправляет переменные на устройство для противодействия адресам Mac",
			"message0": "IoT - Отправить переменные %2 = %3 до MAC Адрес %1"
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
			"tooltip": "IoT отправляет переменные на сайт",
			"message0": "IoT — передать переменную %1 = %2 "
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
			"tooltip": "Iot отправляет номера на сайт",
			"message0": "IoT — передать число %1 "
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
			"tooltip": "Iot загружает сообщения на сайт",
			"message0": "IoT — передать строку %1 "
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
			"tooltip": "Устройство обнаружило сообщение от Iot",
			"message0": "IoT — есть сообщение"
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
			"tooltip": "Устройство читает сообщения Iot",
			"message0": "IoT — читать сообщение"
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
			"tooltip": "Перехват номеров из сообщений",
			"message0": "IoT — число из сообщения %1"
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
			"tooltip": "Прочитайте значение переменной из сообщения",
			"message0": "IoT — из сообщения %2 прочитать переменную %1"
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
					["Сетевое время", "time"],
					["MAC-адрес", "mac"],
					["Версия", "version"]
				],
				"type": "field_dropdown"
			}],
			"colour": wifi_colorSet,
			"inputsInline": true,
			"tooltip": "Устройство для чтения информации о спросе от Iot",
			"message0": "IoT — читать %1"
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
			"tooltip": "Сеть товаров wifi",
			"message0": "IoT - настройки wifi Имя %1 wifi Пароль %2 "
		});
	}
};