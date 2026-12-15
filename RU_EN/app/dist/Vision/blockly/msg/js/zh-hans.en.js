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

Blockly.Msg.GPIO_Initialization_TOOLTIP = "Setting up output GPIO, regime, driver";
Blockly.Msg.GPIO_Initialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#FZJP8";

Blockly.Msg.GPIO_set_digital_MESSAGE0 = "Configure pin %2 Number value %1";
Blockly.Msg.GPIO_set_digital_TOOLTIP = "level out";
Blockly.Msg.GPIO_set_digital_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#tIeMP";

Blockly.Msg.GPIO_read_digital_MESSAGE0 = "Read pin %1 Numerical values";
Blockly.Msg.GPIO_read_digital_TOOLTIP = "GPIO PIN logic";
Blockly.Msg.GPIO_read_digital_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#OAe4P";

Blockly.Msg.GPIO_toggle_MESSAGE0 = "Configure pin %1 Level inversion";
Blockly.Msg.GPIO_toggle_TOOLTIP = "Setting up output GPIO logic level flip";
Blockly.Msg.GPIO_toggle_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#Xo2ns";

Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_FALLING = "drop-off";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_RISING = "front-break";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_ON_CHANGE = "Interrupt at both drops";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_LOW_LEVEL = "low-level interrupt";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_HIGH_LEVEL = "high-level interrupt";

Blockly.Msg.wulinkpython_Interrupt_pin_init_MESSAGE0 = "Initiate withdrawal GPIO %1 %2";
Blockly.Msg.wulinkpython_Interrupt_pin_init_TOOLTIP =
    "Front — low-level transition.\nDecline — high-level.\nBilateral trigger: from high level journal to low level journal or low level to high level\nLow Logical Level of Trigger: GPS-low-pin-trig\nHigh-level login trigger: GPS-pin-trig at a high logical level\n";
Blockly.Msg.wulinkpython_Interrupt_pin_init_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#imSz9";

Blockly.Msg.wulinkpython_Interrupt_pin_MESSAGE0 = "Definition of conclusion GPIO %1 %2";
Blockly.Msg.wulinkpython_Interrupt_pin_TOOLTIP =
    "Front — low-level transition.\nDecline — high-level.\nBilateral trigger: from high level journal to low level journal or low level to high level\nLow Logical Level of Trigger: GPS-low-pin-trig\nHigh-level login trigger: GPS-pin-trig at a high logical level\n";
Blockly.Msg.wulinkpython_Interrupt_pin_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#xWsEw";

Blockly.Msg.time_pulse_us_MESSAGE0 = "Measurement of output GPIO %1 Top %2 Pulse duration, Waiting time is up %3 µs";
Blockly.Msg.time_pulse_us_TOOLTIP = "Measures the duration of the pulse (microsecond) herein GPIO.";
Blockly.Msg.time_pulse_us_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#iZJq3";

Blockly.Msg.GPIO_Setpinsinputmodeupanddownpull_TOOLTIP = "Setting up output GPIO, input, pulling"; // 弃用
Blockly.Msg.GPIO_Setpinsinputmodeupanddownpull_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#zCa7w"; // 弃用

// ADC
// Blockly.Msg.ADC__TOOLTIP="";
// Blockly.Msg.ADC__HELPURL="";

Blockly.Msg.ESP32_SETS_PIN_MODE_ADC_MESSAGE0 = "Configure pin %1 Function ADC Mode";
Blockly.Msg.GPIO_Setpinsinputmodeadc_TOOLTIP = "Install GPS-pin-in ADC";
Blockly.Msg.GPIO_Setpinsinputmodeadc_HELPURL = "https://www.yuque.com/twen51/esp32c3/rrmtipv9kt01wv1v#SI6PR";

Blockly.Msg.ADC_Readpinanalogvalues_TOOLTIP = "See also. significance GPIO PIN-simulation";
Blockly.Msg.ADC_Readpinanalogvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/rrmtipv9kt01wv1v#V9vGw";

Blockly.Msg.ADC_Readpinvoltagevalues_TOOLTIP = "Read the tension GPS-pin (uV)";
Blockly.Msg.ADC_Readpinvoltagevalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/rrmtipv9kt01wv1v#GOOTO";

// 串口,Serialport
// Blockly.Msg.Serialport__TOOLTIP="";
// Blockly.Msg.Serialport__HELPURL="";

Blockly.Msg.Serialport_Printstring_TOOLTIP = "String printing (autobrow)";
Blockly.Msg.Serialport_Printstring_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#a0D4O";

Blockly.Msg.Serialport_Printstring_INLINE_TOOLTIP = "The Stroke seal";
Blockly.Msg.Serialport_Printstring_INLINE_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#R9zPS";

Blockly.Msg.Serialport_Serialportinitialization_TOOLTIP = "Initialization UART";
Blockly.Msg.Serialport_Serialportinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#CqoHF";

Blockly.Msg.Serialport_uart_init_TOOLTIP = "Set up the port UART, bits, parity and stop-bit.";
Blockly.Msg.Serialport_uart_init_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#CqoHF";

Blockly.Msg.Serialport_Serialportwritingtext_TOOLTIP = "SMS WRITE SUPPLEMENT";
Blockly.Msg.Serialport_Serialportwritingtext_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#I6AmA";

Blockly.Msg.Serialport_Serialportwritingtextwithreturnvalue_TOOLTIP = "UART Writing Text (return)";
Blockly.Msg.Serialport_Serialportwritingtextwithreturnvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#Iv48C";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.uart_init_MESSAGE0 = "Initialization UART %1 Speed, baud %2 Data bits %3 parity-bit %4 Stop bits %5"; // 弃用
Blockly.Msg.uart_init_TOOLTIP = "Set up the port UART, bits, parity and stop-bit."; // 弃用
Blockly.Msg.uart_init_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#D2ITw"; // 弃用

Blockly.Msg.Serialport_Serialportwritingsinglebyte_TOOLTIP = "UART Write Bites (byte)";
Blockly.Msg.Serialport_Serialportwritingsinglebyte_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#hP2x4";

Blockly.Msg.Serialport_Serialportwritingsinglebytewithreturnvalue_TOOLTIP = "UART Write Bytes (return)";
Blockly.Msg.Serialport_Serialportwritingsinglebytewithreturnvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#woqmR";

Blockly.Msg.Serialport_Serialportwritingbytearray_TOOLTIP = "UART — byte-plate";
Blockly.Msg.Serialport_Serialportwritingbytearray_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#n27qK";

Blockly.Msg.Serialport_Serialportwritingbytearraywithreturnvalue_TOOLTIP = "UART Write Bytes (return)";
Blockly.Msg.Serialport_Serialportwritingbytearraywithreturnvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#GBNHo";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.ESP32_UART_WRITE_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#Pw56P";
Blockly.Msg.ESP32_UART_WRITE_MESSAGE0 = "UART %1 Write it down %2";
Blockly.Msg.ESP32_UART_WRITE_TOOLTIP = "Recording data on the bus.\nReturns value: bytes, time-out.";

Blockly.Msg.Serialport_Determineifthereisreadabledataontheserialport_TOOLTIP = "Defining, whether UART readable";
Blockly.Msg.Serialport_Determineifthereisreadabledataontheserialport_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#VHmR0";

Blockly.Msg.Serialport_Serialportreadsonelineofdata_TOOLTIP = "UART line-reader";
Blockly.Msg.Serialport_Serialportreadsonelineofdata_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#K9lWl";

Blockly.Msg.Serialport_Serialportreadingdata_TOOLTIP = "ART Read Data (linkless)";
Blockly.Msg.Serialport_Serialportreadingdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#aE1u4";

Blockly.Msg.Serialport_Serialportreadingdatalength_TOOLTIP = "UART — byte count";
Blockly.Msg.Serialport_Serialportreadingdatalength_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#aE1u4";

Blockly.Msg.Serialport_Closeport_TOOLTIP = "Close the port";
Blockly.Msg.Serialport_Closeport_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#UDQJF";

// 定时器,Timer
// Blockly.Msg.Timer__TOOLTIP="";
// Blockly.Msg.Timer__HELPURL="";

// Blockly.Msg.wulinkpython_Timer_MESSAGE0 ='定时器 %1 周期 %2 毫秒 模式 %3 回调函数 %4';
Blockly.Msg.wulinkpython_Timer_MESSAGE0 = "Start the timer %1 %2 period %3 ms";
Blockly.Msg.wulinkpython_Timer_TOOLTIP =
    "Create a timer n, n=1-14.\nMax, create simultaneously 4 Timer, If there is a conflict,, Try a new number..\n3 For internal procedures,\n5/6 for the server system and ADC,\n11 For swing detection,\n12 sensory-key,\n13 temporary (general) radio-values DHT11/DHT22.\n14 detectable OneNET tilt (jointly),\nThe rest of the port is shared with user events.";
Blockly.Msg.Timer_Settimer_TOOLTIP = "Configure timer";
Blockly.Msg.Timer_Settimer_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#PGR4N";

Blockly.Msg.wulinkpython_Timer_callback_MESSAGE0 = "Determine the timer %1 ";
Blockly.Msg.Timer_Settimer_TOOLTIP = "Determine the timer Callback";
Blockly.Msg.Timer_Settimer_callback_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#FyBTw";

Blockly.Msg.Timer_ClearTimerEvent_TOOLTIP = "Reset the timer";
Blockly.Msg.Timer_ClearTimerEvent_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#Hjoma";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Timer_Thecountvalueofthetimer_TOOLTIP = "Timer schedule";
Blockly.Msg.Timer_Thecountvalueofthetimer_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#s43cv";

Blockly.Msg.Timer_EventExecution_TOOLTIP = "Enforcement";
Blockly.Msg.Timer_EventExecution_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#ZLC2P";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

// PWM
// Blockly.Msg.PWM__TOOLTIP="";
// Blockly.Msg.PWM__HELPURL="";

Blockly.Msg.ESP32_SETS_PIN_MODE_PWM_MESSAGE0 = "Configure pin %2 Function PWM Frequency mode %1 duty cycle %3";
Blockly.Msg.GPIO_Setpinsinputmodepwm_TOOLTIP = "Install GPIO-pin-in PWM";
Blockly.Msg.GPIO_Setpinsinputmodepwm_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#k3w8L";

Blockly.Msg.wulinkpython_set_freq_MESSAGE0 = "Configure pin %2 frequency %1";
Blockly.Msg.PWM_Setpinfreq_TOOLTIP = "Set the frequency GPIO";
Blockly.Msg.PWM_Setpinfreq_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#OAe4P";

Blockly.Msg.PWM_Setpinsimulationvalues_TOOLTIP = "Setting up output GPIO range-size 0-1023";
Blockly.Msg.PWM_Setpinsimulationvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#AV5sV";

Blockly.Msg.PWM_PWMinitialization_TOOLTIP = "Configure PWM";
Blockly.Msg.PWM_PWMinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#oO0Af";

Blockly.Msg.PWM_DEINIT_MESSAGE0 = "Configure pin %1 PWM remove";
Blockly.Msg.PWM_DEINIT_TOOLTIP = "PWM remove";
Blockly.Msg.PWM_DEINIT_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#Hn3UZ";

// 板载OLED
// Blockly.Msg.OLED__TOOLTIP="";
// Blockly.Msg.OLED__HELPURL="";

Blockly.Msg.OLED_OLEDinitialization_TOOLTIP = "Configure OLED";
Blockly.Msg.OLED_OLEDinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#aczWp";

Blockly.Msg.OLED_ROTATION_TOOLTIP = "OLED screen orientation";
Blockly.Msg.OLED_ROTATION_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#aczWp";

Blockly.Msg.OLED_OLEDdisplaysettings_TOOLTIP = "OLED Show the settings";
Blockly.Msg.OLED_OLEDdisplaysettings_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#fuZBO";

Blockly.Msg.OLED_OLEDdisplaytakeseffect_TOOLTIP = "OLED Show the effect";
Blockly.Msg.OLED_OLEDdisplaytakeseffect_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#OAe4P";

Blockly.Msg.OLED_OnwhichlinedoesOLEDdisplaythestring_TOOLTIP = "OLED Show the lines in the lines";
Blockly.Msg.OLED_OnwhichlinedoesOLEDdisplaythestring_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#bD0sM";

Blockly.Msg.OLED_WhatlineshouldOLEDclear_TOOLTIP = "OLED Clear lines";
Blockly.Msg.OLED_WhatlineshouldOLEDclear_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#EHrVp";

Blockly.Msg.OLED_OLEDdisplaysstringsincoordinates_TOOLTIP = "OLED line";
Blockly.Msg.OLED_OLEDdisplaysstringsincoordinates_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#b3NWD";

Blockly.Msg.OLED_OLEDincoordinatetracingpoints_TOOLTIP = "OLED In coordinates";
Blockly.Msg.OLED_OLEDincoordinatetracingpoints_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#gZU8y";

Blockly.Msg.OLED_OLEDSettingsProgressBar_TOOLTIP = "OLED Set the progress bar";
Blockly.Msg.OLED_OLEDSettingsProgressBar_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#zNC10";

Blockly.Msg.OLED_OLEDsettingcolumnarbar_TOOLTIP = "OLED Columns to be set up";
Blockly.Msg.OLED_OLEDsettingcolumnarbar_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#t1bLZ";

Blockly.Msg.OLED_OLEDdrawinganderasinglines_TOOLTIP = "OLED Paint, Wash the lines";
Blockly.Msg.OLED_OLEDdrawinganderasinglines_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#Dg7Vh";

Blockly.Msg.OLED_OLEDdrawinganderasinglinesbetweentwocoordinatepoints_TOOLTIP = "OLED paint, blurring the lines between two coordinates.";
Blockly.Msg.OLED_OLEDdrawinganderasinglinesbetweentwocoordinatepoints_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#h9gGk";

Blockly.Msg.OLED_OLEDdrawinganderasingrectangles_TOOLTIP = "OLED Draw, Erase Rectangle (rectangle)";
Blockly.Msg.OLED_OLEDdrawinganderasingrectangles_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#z4INJ";

Blockly.Msg.OLED_OLEDdrawingerasingarccornerborders_TOOLTIP = "OLED paint, arch-block";
Blockly.Msg.OLED_OLEDdrawingerasingarccornerborders_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#STI9x";

Blockly.Msg.OLED_OLEDdrawinganderasingcircles_TOOLTIP = "OLED paint, lap-dress";
Blockly.Msg.OLED_OLEDdrawinganderasingcircles_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#zOTen";

Blockly.Msg.OLED_OLEDdrawinganderasingtriangles_TOOLTIP = "OLED paint, triangulate";
Blockly.Msg.OLED_OLEDdrawinganderasingtriangles_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#x5UeO";

Blockly.Msg.OLED_OLEDdrawinganderasingimages_TOOLTIP = "OLED Draw, erasure";
Blockly.Msg.OLED_OLEDdrawinganderasingimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#emKKs";

Blockly.Msg.OLED_Getbuiltinimages_TOOLTIP =
    "Gets an internal image. Supports monochrome image file in format *.pbm or *,bmp, receives image file data for the specified path and returns the metagroup object.";
Blockly.Msg.OLED_Getbuiltinimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#Xz8CJ";

Blockly.Msg.OLED_Getcustomimages_TOOLTIP =
    "Receives a user image. Supports monochrome image file in format *.pbm or *,bmp, receives image file data for the specified path and returns the metagroup object.";
Blockly.Msg.OLED_Getcustomimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#Xz8CJ";

Blockly.Msg.OLED_Displayimageincoordinates_TOOLTIP = "Displays the image by coordinates. Supports monochrome image file in format *.pbm or *.bmp.";
Blockly.Msg.OLED_Displayimageincoordinates_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#J3Oqk";

Blockly.Msg.OLED_Displaybuiltinimages_TOOLTIP = "Show the built-in image";
Blockly.Msg.OLED_Displaybuiltinimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#wXMHK";

Blockly.Msg.OLED_Imitationdigitaldisplaytime_TOOLTIP = "Simulate display time LED";
Blockly.Msg.OLED_Imitationdigitaldisplaytime_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#fY1ll";

Blockly.Msg.OLED_Displaytimeinfont_TOOLTIP = "Time of display in print";
Blockly.Msg.OLED_Displaytimeinfont_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#fY1ll";

Blockly.Msg.OLED_OLEDdrawingQRcode_TOOLTIP = "OLED — paint QR-code";
Blockly.Msg.OLED_OLEDdrawingQRcode_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#exKdG";

Blockly.Msg.wulinkpython_def_clock_MESSAGE0 = "clock-set %1 x %2 y %3 radius %4";
Blockly.Msg.wulinkpython_def_clock_TOOLTIP = "clock-set";
Blockly.Msg.wulinkpython_def_clock_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#GdNmy";

Blockly.Msg.wulinkpython_settime_clock_MESSAGE0 = "Tactile %1 Time to read";
Blockly.Msg.wulinkpython_settime_clock_TOOLTIP = "Time to read the clock";
Blockly.Msg.wulinkpython_settime_clock_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#i6hec";

Blockly.Msg.wulinkpython_draw_clear_clock_MESSAGE0 = "%1 Tactile %2";
Blockly.Msg.wulinkpython_draw_clear_clock_TOOLTIP = "Draw it, clock-piece";
Blockly.Msg.wulinkpython_draw_clear_clock_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#NDNSr";

// Wi-Fi,WiFi
// Blockly.Msg.WiFi__TOOLTIP="";
// Blockly.Msg.WiFi__HELPURL="";

Blockly.Msg.WiFi_SetthenameandpasswordforconnectingtoWiFi_TOOLTIP = "Set a name and password to connect Wi-Fi";
Blockly.Msg.WiFi_SetthenameandpasswordforconnectingtoWiFi_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#OHKYQ";

Blockly.Msg.WiFi_DisconnectWiFiconnection_TOOLTIP = "Remove Wi-Fi Add";
Blockly.Msg.WiFi_DisconnectWiFiconnection_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#B50LV";

Blockly.Msg.WiFi_ConnectedtoWiFi_TOOLTIP = "Connected to Wi-Fi";
Blockly.Msg.WiFi_ConnectedtoWiFi_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#GBiwG";

Blockly.Msg.WiFi_WiFiconfigurationinformation_TOOLTIP = "Configuration information Wi-Fi";
Blockly.Msg.WiFi_WiFiconfigurationinformation_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#zRVFY";

Blockly.Msg.WiFi_WiFiconfigurationinformationIPnetmaskgatewayDNS_TOOLTIP =
    "Settings Wi-Fi (IP, netmask, gateway, DNS)";
Blockly.Msg.WiFi_WiFiconfigurationinformationIPnetmaskgatewayDNS_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#zRVFY";

Blockly.Msg.WiFi_EnableAPmodeandsetnamepasswordandchannel_TOOLTIP = "Turn on the mode AP and set a name, password, channel";
Blockly.Msg.WiFi_EnableAPmodeandsetnamepasswordandchannel_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#kajzj";

// Blockly.Msg.WiFi_WiFAPiconfigurationinformation_TOOLTIP = "AP模式 配置信息";
Blockly.Msg.WiFi_WiFAPiconfigurationinformation_TOOLTIP =
    "Receives or sets parameters of the network interface IP-level: IP-address, subnet, gateway DNS-server.";
Blockly.Msg.WiFi_WiFAPiconfigurationinformation_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#sBkNy";

Blockly.Msg.WiFi_WiFiAPconfigurationinformation_TOOLTIP = "Return configuration information AP Mode";
Blockly.Msg.WiFi_WiFiAPconfigurationinformation_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#QTIDp";

Blockly.Msg.WiFi_WiFiAPconfigurationinformationIPnetmaskgatewayDNS_TOOLTIP =
    "AP Setup mode (IP、netmask、gateway、DNS)";
Blockly.Msg.WiFi_WiFiAPconfigurationinformationIPnetmaskgatewayDNS_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#QTIDp";

Blockly.Msg.WiFi_TurnoffAPmode_TOOLTIP = "Close AP Mode";
Blockly.Msg.WiFi_TurnoffAPmode_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#b4OX7";

Blockly.Msg.WiFi_MACAddress_TOOLTIP = "MAC-address";
Blockly.Msg.WiFi_MACAddress_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#Qh2v7";

// // 自定义代码,Customcode
// Blockly.Msg.Customcode__TOOLTIP="";
// Blockly.Msg.Customcode__HELPURL="";

Blockly.Msg.Customcode_Writeregister_TOOLTIP = "Grant module";
Blockly.Msg.Customcode_Writeregister_HELPURL = "https://www.yuque.com/twen51/esp32c3/hu5iqua227pgaagy#FIj6d";

Blockly.Msg.Customcode_ReadRegister_TOOLTIP = "Let’s take a value module";
Blockly.Msg.Customcode_ReadRegister_HELPURL = "https://www.yuque.com/twen51/esp32c3/hu5iqua227pgaagy#jydQC";

Blockly.Msg.Customcode_CODE_TOOLTIP = "User code module";
Blockly.Msg.Customcode_CODE_HELPURL = "https://www.yuque.com/twen51/esp32c3/hu5iqua227pgaagy#ItT4H";

// 控制,Control
// Blockly.Msg.Control__TOOLTIP="";
// Blockly.Msg.Control__HELPURL="";

Blockly.Msg.Control_Delayinstruction_TOOLTIP = "Delay command";
Blockly.Msg.Control_Delayinstruction_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Sb6ai";

Blockly.Msg.Control_Repeatexecution_TOOLTIP = "Repeat";
Blockly.Msg.Control_Repeatexecution_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Ufvfw";

Blockly.Msg.Control_Repeatafixednumberoftimes_TOOLTIP = "Repeating fixed time";
Blockly.Msg.Control_Repeatafixednumberoftimes_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Y3tAR";

Blockly.Msg.Control_Repeatwhenrepeatuntilexecuted_TOOLTIP = "Repeat until you execute";
Blockly.Msg.Control_Repeatwhenrepeatuntilexecuted_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#NTUBv";

Blockly.Msg.Control_Repeatloopstatement_TOOLTIP = "Repeat time zone"; //弃用
Blockly.Msg.Control_Repeatloopstatement_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#oJmqB"; //弃用

Blockly.Msg.CONTROLS_FOR_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#oJmqB";
Blockly.Msg.CONTROLS_FOR_TITLE = "cycle %1 from %2 to %3 step-by-step %4";
Blockly.Msg.CONTROLS_FOR_TOOLTIP = "Assigns variables '%1' the value from the initial to the final with a given step and executes the specified commands.";

Blockly.Msg.Control_Executeeachprojectinthelist_TOOLTIP = "We perform for each item in the list"; //弃用
Blockly.Msg.Control_Executeeachprojectinthelist_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#zZqTb"; //弃用

Blockly.Msg.CONTROLS_FOREACH_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#zZqTb";
Blockly.Msg.CONTROLS_FOREACH_TITLE = "for each element %1 list %2";
Blockly.Msg.CONTROLS_FOREACH_TOOLTIP = "For each item in the list, variableize '%1' the value of the element and performs the specified commands.";

Blockly.Msg.Control_breakloop_TOOLTIP = "Break the cycle"; //弃用
Blockly.Msg.Control_breakloop_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Gg7pv"; //弃用

Blockly.Msg.CONTROLS_FLOW_STATEMENTS_TOOLTIP = "Break the cycle";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Gg7pv";

// Blockly.Msg.Control_Startthread_TOOLTIP = "启动线程";
Blockly.Msg.Control_Startthread_TOOLTIP = "Start a new thread to run a specific function.";
Blockly.Msg.Control_Startthread_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#OqgsW";

// Blockly.Msg.Control_Definethreads_TOOLTIP = "定义线程";
// Blockly.Msg.Control_Definethreads_TOOLTIP = "定义一个将在新线程中运行的函数。";
Blockly.Msg.Control_Definethreads_TOOLTIP = "Determine, fun";
Blockly.Msg.Control_Definethreads_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#zmy9a";

Blockly.Msg.Control_runtime_TOOLTIP = "Time of execution of the system";
Blockly.Msg.Control_runtime_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#wbIQF";

Blockly.Msg.Control_Returnthedifferenceinrunningtime_TOOLTIP = "Time difference";
Blockly.Msg.Control_Returnthedifferenceinrunningtime_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#w44dr";

Blockly.Msg.Control_reset_TOOLTIP = "Reset";
Blockly.Msg.Control_reset_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#hXxxw";

Blockly.Msg.run_garbage_collection_MESSAGE0 = "Waste management";
Blockly.Msg.run_garbage_collection_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#k7HLv";
Blockly.Msg.run_garbage_collection_TOOLTIP = "Starts a garbage collector Python, to release unused memory.";

Blockly.Msg.get_used_memory_MESSAGE0 = "Use the memory capacity (Bytes)";
Blockly.Msg.get_used_memory_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#hyQtv";
Blockly.Msg.get_used_memory_TOOLTIP = "(c) Receive assigned internal stock (byte).";

Blockly.Msg.get_free_memory_MESSAGE0 = "Getting unused memory (byte)";
Blockly.Msg.get_free_memory_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#kfT9y";
Blockly.Msg.get_free_memory_TOOLTIP = "(c) Receive unused inventory (byte).";

Blockly.Msg.bytes_to_hex_MESSAGE0 = "Bytes are converted into 16 Progressive character %1 ";
Blockly.Msg.bytes_to_hex_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#abjoQ";
Blockly.Msg.bytes_to_hex_TOOLTIP = "Converts bytes into 16-signifier.";

Blockly.Msg.get_device_id_MESSAGE0 = "Acquisition of equipment ID";
Blockly.Msg.get_device_id_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#abjoQ";
Blockly.Msg.get_device_id_TOOLTIP = "The only thing, receiver. ID.";

Blockly.Msg.Control_Copytheterminaltothespecifiedstreamobject_TOOLTIP =
    "Copying the terminal output to the specified flow object will be disabled when entering Nunes.";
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
Blockly.Msg.Logic_Ifexecuted_TOOLTIP = "If — fulfill"; //弃用
Blockly.Msg.Logic_Ifexecuted_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#F9rQl"; //弃用

Blockly.Msg.Logic_Ifexecutedotherwise_TOOLTIP = "If — fulfill, otherwise";
Blockly.Msg.Logic_Ifexecutedotherwise_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#pmq38";

Blockly.Msg.Logic_DigitalCompare_TOOLTIP = "Comparison of numbers";
Blockly.Msg.Logic_DigitalCompare_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#bfcdy";

Blockly.Msg.Logic_logiccomparison_TOOLTIP = "Logical comparison";
Blockly.Msg.Logic_logiccomparison_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#ALAF4";

Blockly.Msg.Logic_Logicisnot_TOOLTIP = "Logical NOT";
Blockly.Msg.Logic_Logicisnot_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#ahUCQ";

Blockly.Msg.Logic_Logicaltruthandfalsehood_TOOLTIP = "It’s not logical";
Blockly.Msg.Logic_Logicaltruthandfalsehood_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#K9pvH";

Blockly.Msg.Logic_Logicalemptiness_TOOLTIP = "Logical void";
Blockly.Msg.Logic_Logicalemptiness_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#TWb0V";

Blockly.Msg.Logic_Ifthetestistrueifitisfalse_TOOLTIP = "Check the condition and choose the result for the truth or lies";
Blockly.Msg.Logic_Ifthetestistrueifitisfalse_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#SJggt";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.Logic_return_TOOLTIP = "Back up";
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
Blockly.Msg.Logic_throwinganexceptionerrormessage_TOOLTIP = "Throw out a certain anomaly.";
Blockly.Msg.Logic_throwinganexceptionerrormessage_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#lTCy0";

Blockly.Msg.Logic_TypeofValue_TOOLTIP = "Type of value";
Blockly.Msg.Logic_TypeofValue_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#KtpPw";

Blockly.Msg.Logic_Typeconversionofvalues_TOOLTIP = "Type of conversion";
Blockly.Msg.Logic_Typeconversionofvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#y8Cxj";

Blockly.Msg.Logic_Calculatetheresultoftheexpression_TOOLTIP = "Calculates the result of the expression";
Blockly.Msg.Logic_Calculatetheresultoftheexpression_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#hLBTd";

// 数学,Maths
// Blockly.Msg.Maths__TOOLTIP="";
// Blockly.Msg.Maths__HELPURL="";

// Blockly.Msg.Maths_digit_TOOLTIP = "数字";
Blockly.Msg.Maths_digit_TOOLTIP = "Number";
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

Blockly.Msg.Maths_Keepafewdecimalplaces_TOOLTIP = "Keep a few decimal places";
Blockly.Msg.Maths_Keepafewdecimalplaces_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#bfvqI";

Blockly.Msg.Maths_Taketheintegerpartofthequotient_TOOLTIP = "Whole commercial portion";
Blockly.Msg.Maths_Taketheintegerpartofthequotient_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#T2tq4";

// 限制数字介于两个数之间
Blockly.Msg.MATH_CONSTRAIN_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#O09um";

Blockly.Msg.Maths_mapping_TOOLTIP = "mapping";
Blockly.Msg.Maths_mapping_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#swX7B";

// 获取指定区间内的随机整数
Blockly.Msg.MATH_RANDOM_INT_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#jdkhi";

Blockly.Msg.Maths_Randomnumbersgrowstepbystepfromanincreasinginterval_TOOLTIP = "The random number increases step by step from the incremental zone.";
Blockly.Msg.Maths_Randomnumbersgrowstepbystepfromanincreasinginterval_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#m8BON";

// 随机小数
Blockly.Msg.MATH_RANDOM_FLOAT_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#RvKFb";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Maths_Commonmathematicaloperations_TOOLTIP = "General mathematical operations";
Blockly.Msg.Maths_Commonmathematicaloperations_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#gdI4H";

Blockly.Msg.Maths_Complexmathematicaloperations_TOOLTIP = "Complex mathematical operations";
Blockly.Msg.Maths_Complexmathematicaloperations_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#tqTxf";

Blockly.Msg.Maths_Trigonometricfunctionoperation_TOOLTIP = "Triangular mixing";
Blockly.Msg.Maths_Trigonometricfunctionoperation_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#f4Oms";

Blockly.Msg.Maths_Mathematicalconstant_TOOLTIP = "The mathematical constant";
Blockly.Msg.Maths_Mathematicalconstant_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#zcwl9";

Blockly.Msg.Maths_Numbertypejudgment_TOOLTIP = "Model solution";
Blockly.Msg.Maths_Numbertypejudgment_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#kGZYX";

Blockly.Msg.Maths_Choosetheroundingfunction_TOOLTIP = "Choose the whole";
Blockly.Msg.Maths_Choosetheroundingfunction_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#lplOc";

Blockly.Msg.Maths_Listvalue_TOOLTIP = "List of lists, accept values";
Blockly.Msg.Maths_Listvalue_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#HPXfc";

Blockly.Msg.Maths_Takeremainder_TOOLTIP = "Ratio of drawings";
Blockly.Msg.Maths_Takeremainder_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#y723N";

Blockly.Msg.Maths_Limitthenumberbetweentwodigits_TOOLTIP = "Limit the numbers between two numbers";
Blockly.Msg.Maths_Limitthenumberbetweentwodigits_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#O09um";

Blockly.Msg.Maths_Getrandomintegerswithinthespecifiedinterval_TOOLTIP = "Give random integers in the specified compartment";
Blockly.Msg.Maths_Getrandomintegerswithinthespecifiedinterval_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#jdkhi";

Blockly.Msg.Maths_Randomdecimals_TOOLTIP = "Random decimal";
Blockly.Msg.Maths_Randomdecimals_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#RvKFb";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.Maths_Convertnumberstointegersfloatingpointnumbers_TOOLTIP = "Number of digital shifts, floating-point";
Blockly.Msg.Maths_Convertnumberstointegersfloatingpointnumbers_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#xg51G";

Blockly.Msg.Maths_Bitoperation_TOOLTIP = "Bit operations";
Blockly.Msg.Maths_Bitoperation_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#w0yGm";

Blockly.Msg.Maths_Binaryinversion_TOOLTIP = "Binary counterfeits";
Blockly.Msg.Maths_Binaryinversion_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#NGSGh";

Blockly.Msg.Maths_Convertdecimalintegerstobinaryoctalorhexadecimalstrings_TOOLTIP =
    "10-binary, octa-decimal and six-decisive";
Blockly.Msg.Maths_Convertdecimalintegerstobinaryoctalorhexadecimalstrings_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#CPAH0";

Blockly.Msg.Maths_Convertbinaryoctalandhexadecimalstringstodecimalintegers_TOOLTIP =
    "Binary, octagonal, Sixtieth string rotation 10 base-piece";
Blockly.Msg.Maths_Convertbinaryoctalandhexadecimalstringstodecimalintegers_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#cugo8";

Blockly.Msg.Maths_Convertdecimalintegersto2or4bytes_TOOLTIP = "10-digit 2 and 4 byte";
Blockly.Msg.Maths_Convertdecimalintegersto2or4bytes_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#kuNPO";

Blockly.Msg.Maths_ConvertintegertoASCIIsinglecharacter_TOOLTIP = "Integrated transliterated ASCII single-signature";
Blockly.Msg.Maths_ConvertintegertoASCIIsinglecharacter_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#dU6fZ";

Blockly.Msg.Maths_ASCIIsinglecharactertointegerconversion_TOOLTIP = "ASCII - transformation of one character";
Blockly.Msg.Maths_ASCIIsinglecharactertointegerconversion_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#GV3bN";

Blockly.Msg.Maths_Convertstringtohexadecimalbyte_TOOLTIP = "Sixtieth byte line";
Blockly.Msg.Maths_Convertstringtohexadecimalbyte_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#EUlDL";

Blockly.Msg.Maths_Hexadecimalstringtobinarybyteconversion_TOOLTIP = "Hexadecimal string binary byte";
Blockly.Msg.Maths_Hexadecimalstringtobinarybyteconversion_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#fKMsH";

Blockly.Msg.Maths_Encodethestringinbase64formattoreturnabyteobject_TOOLTIP = "String, coded Base64 byte-return";
Blockly.Msg.Maths_Encodethestringinbase64formattoreturnabyteobject_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#aKDKz";

Blockly.Msg.Maths_Decodingbase64datastringandreturningbyteobject_TOOLTIP = "Decoding a data line base64 bytes";
Blockly.Msg.Maths_Decodingbase64datastringandreturningbyteobject_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#A4Jv4";

Blockly.Msg.Maths_Initializechartcolumnheadings_TOOLTIP = "Converting the input data list into a byte array";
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
Blockly.Msg.Text_characterstring_TOOLTIP = "String";
Blockly.Msg.Text_characterstring_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HhuwV";

Blockly.Msg.Text_ConvertText_TOOLTIP = "In the text";
Blockly.Msg.Text_ConvertText_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#CiE1G";

Blockly.Msg.Text_Connecttextorconverttext_TOOLTIP = "Connect text or transtext";
Blockly.Msg.Text_Connecttextorconverttext_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#f8mJ7";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.Text_Formatstring_TOOLTIP = "Line formatting %";
Blockly.Msg.Text_Formatstring_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#dBb2V";

Blockly.Msg.Text_Formatstringformat_TOOLTIP = "Formatted string format";
Blockly.Msg.Text_Formatstringformat_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#hy3k4";

Blockly.Msg.Text_AppendText_TOOLTIP = "add";
Blockly.Msg.Text_AppendText_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#lWz3N";

Blockly.Msg.Text_Stringisjudgedbynumbersandletters_TOOLTIP = "Check it out, is a string of numbers or letters";
Blockly.Msg.Text_Stringisjudgedbynumbersandletters_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#cbAtP";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Text_Getthelengthofthestring_TOOLTIP = "Get the length of the line";
Blockly.Msg.Text_Getthelengthofthestring_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#WT6tc";

Blockly.Msg.Text_Thestringisempty_TOOLTIP = "Line empty";
Blockly.Msg.Text_Thestringisempty_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Vlr6E";

Blockly.Msg.Text_Retrieveacertaincharacterfromtext_TOOLTIP = "Get a paragraph out of the text";
Blockly.Msg.Text_Retrieveacertaincharacterfromtext_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mO5Vr";

Blockly.Msg.Text_Convertbytes_TOOLTIP = "Bytes";
Blockly.Msg.Text_Convertbytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#mlZLQ";

Blockly.Msg.Text_Capitalizationconversionofletters_TOOLTIP = "The letter-writing case";
Blockly.Msg.Text_Capitalizationconversionofletters_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mByf7";

Blockly.Msg.Text_Eliminatespaces_TOOLTIP = "Remove space";
Blockly.Msg.Text_Eliminatespaces_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HMqrY";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

// 获取字符串的长度
Blockly.Msg.TEXT_LENGTH_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#WT6tc";

// 字符串是空的
Blockly.Msg.TEXT_ISEMPTY_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Vlr6E";

Blockly.Msg.Text_Findthefirstandlastpositionsofastringinthetext_TOOLTIP = "The first and last line in the text is found";
Blockly.Msg.Text_Findthefirstandlastpositionsofastringinthetext_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#UkqgB";

Blockly.Msg.Text_Obtainacertainitemfromthetext_TOOLTIP = "Get specific information from the text";
Blockly.Msg.Text_Obtainacertainitemfromthetext_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Hub62";
Blockly.Msg.Text_get_index_TOOLTIP = "Gets a paragraph of text, specifies the index.";
Blockly.Msg.Text_get_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Hub62";

// 从文本获得某段字符
Blockly.Msg.TEXT_GET_SUBSTRING_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mO5Vr";
Blockly.Msg.Text_get_slice_TOOLTIP = "Returns the subtext of a certain range of indexes in the text.";
Blockly.Msg.Text_get_slice_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#zNhnz";

Blockly.Msg.text_replace_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#axWb7";

Blockly.Msg.text_split_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mO5Vr";

// 字母大小写转换
Blockly.Msg.TEXT_CHANGECASE_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mByf7";

// 消除空格
Blockly.Msg.TEXT_TRIM_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HMqrY";

Blockly.Msg.Text_Bytetostringconversion_TOOLTIP = "Byte-tourne-line";
Blockly.Msg.Text_Bytetostringconversion_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#i6rmp";

Blockly.Msg.Text_InitializedictionarytoJSONstring_TOOLTIP = "Original: Transferjson String";
Blockly.Msg.Text_InitializedictionarytoJSONstring_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#PkIwe";

Blockly.Msg.Text_ParseJSONstringandreturnobject_TOOLTIP = "Parsing Johnson line returns object";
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
Blockly.Msg.LOCAL_VARIABLES_SET = "Local variables %1 ask %2";
Blockly.Msg.LOCAL_VARIABLES_SET_TOOLTIP = "It sets this local variable, to align it with the input value.";
Blockly.Msg.LOCAL_VARIABLES_SET_HELPURL = "";

Blockly.Msg.LOCAL_VARIABLES = "Local variables";
Blockly.Msg.LOCAL_VARIABLES_GET_TOOLTIP = "Returns the value of this local variable.";
Blockly.Msg.LOCAL_VARIABLES_GET_HELPURL = "";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Variable_CreateVariables_TOOLTIP = "Create a variable";
Blockly.Msg.Variable_CreateVariables_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#AJz75";

Blockly.Msg.Variable_Setthevariableto_TOOLTIP = "Variable for";
Blockly.Msg.Variable_Setthevariableto_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#k8ptp";

Blockly.Msg.Variable_Increasethevalueofthevariable_TOOLTIP = "Add the value of the variable";
Blockly.Msg.Variable_Increasethevalueofthevariable_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#wN0De";

Blockly.Msg.Variable_variable_TOOLTIP = "Variables";
Blockly.Msg.Variable_variable_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#QvWzo";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

// 高级-函数,AdvancedFunctions
// Blockly.Msg.AdvancedFunctions__TOOLTIP="";
// Blockly.Msg.AdvancedFunctions__HELPURL="";

Blockly.Msg.AdvancedFunctions_Createafunctionwithoutanoutputvalue_TOOLTIP = "Create a non-graduate fun";
Blockly.Msg.AdvancedFunctions_Createafunctionwithoutanoutputvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#TrLE9";

Blockly.Msg.AdvancedFunctions_Createafunctionwithanoutputvalue_TOOLTIP = "Create a bypass of output value";
Blockly.Msg.AdvancedFunctions_Createafunctionwithanoutputvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#dO9Fz";

Blockly.Msg.AdvancedFunctions_return_TOOLTIP = "Back up";
Blockly.Msg.AdvancedFunctions_return_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#wsSbV";

Blockly.Msg.AdvancedFunctions_ifreturn_TOOLTIP = "If you come back";
Blockly.Msg.AdvancedFunctions_ifreturn_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#iMDtA";

// 高级-列表,AdvancedList
// Blockly.Msg.AdvancedList__TOOLTIP="";
// Blockly.Msg.AdvancedList__HELPURL="";

// 创建空列表
Blockly.Msg.LISTS_CREATE_WITH_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#JkJtz";

// 初始化列表，建立一个具有任意数量项目的列表

// 初始化列表
Blockly.Msg.AdvancedList_Initializethelist_TOOLTIP = "list";
Blockly.Msg.AdvancedList_Initializethelist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#FBgs6";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.AdvancedList_Createanemptylist_TOOLTIP = "Create an empty list";
Blockly.Msg.AdvancedList_Createanemptylist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#JkJtz";

Blockly.Msg.AdvancedList_Initializethelistandcreatealistwithanynumberofitems_TOOLTIP =
    "Initialize the list, Create a list of items with any number of items.";
Blockly.Msg.AdvancedList_Initializethelistandcreatealistwithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dQa2m";

Blockly.Msg.AdvancedList_definitionlist_TOOLTIP = "Define the list";
Blockly.Msg.AdvancedList_definitionlist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#FIKSc";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.AdvancedList_Whatistheiteminthelist_TOOLTIP = "Number of the list";
Blockly.Msg.AdvancedList_Whatistheiteminthelist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dpFpB";

Blockly.Msg.AdvancedList_Additemsattheendofthelist_TOOLTIP = "Add a note at the end of the list";
Blockly.Msg.AdvancedList_Additemsattheendofthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#z0QQ4";

Blockly.Msg.AdvancedList_Listcontainsitems_TOOLTIP = "The list contains elements";
Blockly.Msg.AdvancedList_Listcontainsitems_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#VV1x1";

Blockly.Msg.AdvancedList_ListAddList_TOOLTIP = "Add a list";
Blockly.Msg.AdvancedList_ListAddList_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#X5iws";

Blockly.Msg.AdvancedList_ClearList_TOOLTIP = "Clean list";
Blockly.Msg.AdvancedList_ClearList_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#xtsih";

Blockly.Msg.AdvancedList_Createalistofvaluescontainingthespecifiednumberofrepetitions_TOOLTIP =
    "Create a list of values, number-of-repeat";
Blockly.Msg.AdvancedList_Createalistofvaluescontainingthespecifiednumberofrepetitions_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#AtFvc";

Blockly.Msg.AdvancedList_Returnthelengthofthelist_TOOLTIP = "Returns the length of the list";
Blockly.Msg.AdvancedList_Returnthelengthofthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dWrNc";

Blockly.Msg.AdvancedList_Ifthelistisemptyreturntrue_TOOLTIP = "If the list is returned to the true";
Blockly.Msg.AdvancedList_Ifthelistisemptyreturntrue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#Tax86";

Blockly.Msg.AdvancedList_Thefirstandlastappearanceoftheiteminthelist_TOOLTIP = "Item in the first and last place in the list";
Blockly.Msg.AdvancedList_Thefirstandlastappearanceoftheiteminthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#DamjC";

Blockly.Msg.AdvancedList_Setlistitemvalues_TOOLTIP = "Determine the values of the list elements";
Blockly.Msg.AdvancedList_Setlistitemvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#LQ3sW";

Blockly.Msg.AdvancedList_Insertlistitemvalue_TOOLTIP = "Insert the meaning of the item on the list";
Blockly.Msg.AdvancedList_Insertlistitemvalue_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#Phclw";

Blockly.Msg.AdvancedList_Incrementalorderitemretrieval_TOOLTIP = "ascendingly";
Blockly.Msg.AdvancedList_Incrementalorderitemretrieval_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#o7PXq";

Blockly.Msg.AdvancedList_Removeitemsfromthespecifiedpositioninthelist_TOOLTIP = "Remove a item from the list in the specified position";
Blockly.Msg.AdvancedList_Removeitemsfromthespecifiedpositioninthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rB6oZ";

Blockly.Msg.AdvancedList_Removeandreturntheitematthespecifiedpositioninthelist_TOOLTIP =
    "Remove and return a location in the list";
Blockly.Msg.AdvancedList_Removeandreturntheitematthespecifiedpositioninthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#SZznd";

Blockly.Msg.AdvancedList_Splittextintoatextlistsplittingbyeachdelimiter_TOOLTIP =
    "Divide text into a list of texts, divide";
Blockly.Msg.AdvancedList_Splittextintoatextlistsplittingbyeachdelimiter_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#P9qSg";

Blockly.Msg.AdvancedList_Sortacopyofalist_TOOLTIP = "Make a copy of the list";
Blockly.Msg.AdvancedList_Sortacopyofalist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rwcOW";

// 高级-字节串,Bytestring
// Blockly.Msg.Bytestring__TOOLTIP="";
// Blockly.Msg.Bytestring__HELPURL="";

Blockly.Msg.Bytestring_bytes_create_empty_TOOLTIP = "Creates empty bytes.";
Blockly.Msg.Bytestring_bytes_create_empty_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#qCCoy";

Blockly.Msg.Bytestring_bytes_create_length_TOOLTIP = "Create a byte string of a certain length, Initiate all elements in 0.";
Blockly.Msg.Bytestring_bytes_create_length_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#ZGb0L";

Blockly.Msg.Bytestring_create_bytes_TOOLTIP = "Build a game action to create bytes using byte().";
Blockly.Msg.Bytestring_create_bytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#g0TQK";

Blockly.Msg.Bytestring_create_bytes_with_encoding_TOOLTIP = "Creates bytes using bytes() for construction of bypass and clarification of coding.";
Blockly.Msg.Bytestring_create_bytes_with_encoding_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#JeOj9";

// Blockly.Msg.Bytestring__TOOLTIP="字节串字符串";
// Blockly.Msg.Bytestring__HELPURL="https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#CE2hU";

// Blockly.Msg.Bytestring__TOOLTIP="字节串列表";
// Blockly.Msg.Bytestring__HELPURL="https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#pLUPM";

// Blockly.Msg.Bytestring__TOOLTIP="字节串元组";
// Blockly.Msg.Bytestring__HELPURL="https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#gJLge";

Blockly.Msg.Bytestring_create_bytes_literal_TOOLTIP = "Creates bytes using a byte volume (fixed b).";
Blockly.Msg.Bytestring_create_bytes_literal_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#Znh0d";

Blockly.Msg.Bytestring_encode_string_TOOLTIP = "Encoding a string into bytes using the method encode().";
Blockly.Msg.Bytestring_encode_string_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#Dbaow";

Blockly.Msg.Bytestring_decode_bytes_TOOLTIP = "Use it decode() decoding bytes or bytes into strings.";
Blockly.Msg.Bytestring_decode_bytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#ogsA9";

Blockly.Msg.Bytestring_bytes_get_index_TOOLTIP = "Receives the specified index in bytes.";
Blockly.Msg.Bytestring_bytes_get_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#vvXYe";

Blockly.Msg.Bytestring_bytes_get_slice_to_end_TOOLTIP = "Returns the subbyte to bytes, Starting from the index to the end.";
Blockly.Msg.Bytestring_bytes_get_slice_to_end_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#MpK41";

Blockly.Msg.Bytestring_bytes_get_slice_TOOLTIP = "Returns subbytes of a certain range of indexes in bytes.";
Blockly.Msg.Bytestring_bytes_get_slice_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#oxAYy";

Blockly.Msg.Bytestring_bytes_to_int_TOOLTIP = "Converts bytes into integers, Determining bytes and the presence of symbols.";
Blockly.Msg.Bytestring_bytes_to_int_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#bmOSl";

// 高级-字节数组,ByteArray
// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

Blockly.Msg.ByteArray_byte_array_create_empty_TOOLTIP = "Creates an empty byte array.";
Blockly.Msg.ByteArray_byte_array_create_empty_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#qCCoy";

Blockly.Msg.ByteArray_byte_array_create_length_TOOLTIP = "Create a byte array of specific lengths, Initiate all elements in 0.";
Blockly.Msg.ByteArray_byte_array_create_length_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#ZGb0L";

Blockly.Msg.ByteArray_byte_array_TOOLTIP = "Creates bytes with the help of Bytearray() byte.";
Blockly.Msg.ByteArray_byte_array_HELPURL = "";

Blockly.Msg.ByteArray_byte_array_create_HELPURL="https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#pLUPM";

Blockly.Msg.ByteArray_byte_array_with_encoding_TOOLTIP = "Creates bytes bytearray() with the construction of bytarmaktion and a given code.";
Blockly.Msg.ByteArray_byte_array_with_encoding_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#JeOj9";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

Blockly.Msg.Bytearraydecode_bytes_TOOLTIP = "Use it decode() decoding bytes or bytes into strings.";
Blockly.Msg.Bytearray_decode_bytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#M8xDH";

Blockly.Msg.ByteArray_byte_array_get_index_TOOLTIP = "Returns the value of the byte of this index to the byte array.";
Blockly.Msg.ByteArray_byte_array_get_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#vvXYe";

Blockly.Msg.ByteArray_byte_array_get_slice_to_end_TOOLTIP = "Returns the byte array sub-array from the index to the end.";
Blockly.Msg.ByteArray_byte_array_get_slice_to_end_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#MpK41";

Blockly.Msg.ByteArray_byte_array_get_slice_TOOLTIP = "Returns the sub-array of a given index range in a byte array.";
Blockly.Msg.ByteArray_byte_array_get_slice_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#oxAYy";

Blockly.Msg.ByteArray_byte_array_set_index_TOOLTIP = "Set the value of a specific index in a byte array.";
Blockly.Msg.ByteArray_byte_array_set_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#bmOSl";

// 高级-元组,AdvancedTuple
// Blockly.Msg.AdvancedTuple__TOOLTIP="";
// Blockly.Msg.AdvancedTuple__HELPURL="";

Blockly.Msg.AdvancedTuple_Initializeatupleandcreateatuplewithanynumberofitems_TOOLTIP =
    "Initialize cells to create a group of elements with any number of elements";
Blockly.Msg.AdvancedTuple_Initializeatupleandcreateatuplewithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#O8SyM";

Blockly.Msg.AdvancedTuple_Initializeatuple_TOOLTIP = "cortege";
Blockly.Msg.AdvancedTuple_Initializeatuple_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#B4r0m";

Blockly.Msg.AdvancedTuple_Definetuples_TOOLTIP = "Identify a group of bars";
Blockly.Msg.AdvancedTuple_Definetuples_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#zMW7q";

Blockly.Msg.AdvancedTuple_Returnthetuplesitemnumber_TOOLTIP = "Return to the first cell element";
Blockly.Msg.AdvancedTuple_Returnthetuplesitemnumber_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#QTyDW";

Blockly.Msg.AdvancedTuple_Returntheminimummaximumandlengthofatuple_TOOLTIP = "Returns the minimum, maximum, length";
Blockly.Msg.AdvancedTuple_Returntheminimummaximumandlengthofatuple_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#dS4gq";

Blockly.Msg.AdvancedTuple_Tuplescontain_TOOLTIP = "Organization";
Blockly.Msg.AdvancedTuple_Tuplescontain_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#AWIJf";

Blockly.Msg.AdvancedTuple_Returnthetupleandselectthefirsttolastitem_TOOLTIP = "Back in the group, pick the first one to the end";
Blockly.Msg.AdvancedTuple_Returnthetupleandselectthefirsttolastitem_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#yxcRy";

Blockly.Msg.AdvancedTuple_Returnthetupleandselectfromwhichitemtowhichitem_TOOLTIP = "Return to the first element";
Blockly.Msg.AdvancedTuple_Returnthetupleandselectfromwhichitemtowhichitem_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#g5IGI";

Blockly.Msg.AdvancedTuple_Listtotupleconversion_TOOLTIP = "List of convertible groups";
Blockly.Msg.AdvancedTuple_Listtotupleconversion_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#jaLfQ";

// 高级-集合,AdvancedSet
// Blockly.Msg.AdvancedSet__TOOLTIP="";
// Blockly.Msg.AdvancedSet__HELPURL="";

Blockly.Msg.AdvancedSet_Initializethesetandcreateasetwithanynumberofitems_TOOLTIP =
    "Initialize a pool of projects with any number of projects";
Blockly.Msg.AdvancedSet_Initializethesetandcreateasetwithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#O8SyM";

Blockly.Msg.AdvancedSet_Initializetheset_TOOLTIP = "multiplicate";
Blockly.Msg.AdvancedSet_Initializetheset_HELPURL = "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#B4r0m";

Blockly.Msg.AdvancedSet_Definitioncollection_TOOLTIP = "Define the set";
Blockly.Msg.AdvancedSet_Definitioncollection_HELPURL = "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#zMW7q";

Blockly.Msg.AdvancedSet_Updatethesettoitsintersectionunionanddifferencewiththeset_TOOLTIP =
    "* Get your act together, to be updated as cross-sectional, cluster, gap-set*";
Blockly.Msg.AdvancedSet_Updatethesettoitsintersectionunionanddifferencewiththeset_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#QTyDW";

Blockly.Msg.AdvancedSet_CollectionAdd_TOOLTIP = "Panel Add";
Blockly.Msg.AdvancedSet_CollectionAdd_HELPURL = "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#dS4gq";

Blockly.Msg.AdvancedSet_Asetisasubsetorsupersetofaset_TOOLTIP = "Collection of subsets, superset.";
Blockly.Msg.AdvancedSet_Asetisasubsetorsupersetofaset_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#AWIJf";

Blockly.Msg.AdvancedSet_Taketheintersectionunionanddifferenceoftwosets_TOOLTIP = "Take two sets of intersections, single-set, collection, segment.";
Blockly.Msg.AdvancedSet_Taketheintersectionunionanddifferenceoftwosets_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#yxcRy";

Blockly.Msg.AdvancedSet_Returnthelengthofthecollection_TOOLTIP = "Returns the length of the collection";
Blockly.Msg.AdvancedSet_Returnthelengthofthecollection_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#g5IGI";

Blockly.Msg.AdvancedSet_Returnrandomitemsandremovethemfromtheset_TOOLTIP = "Return random items and remove them from the collection";
Blockly.Msg.AdvancedSet_Returnrandomitemsandremovethemfromtheset_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#jaLfQ";

// 高级-字典,AdvancedDictionary
// Blockly.Msg.AdvancedDictionary__TOOLTIP="";
// Blockly.Msg.AdvancedDictionary__HELPURL="";

Blockly.Msg.AdvancedDictionary_Initializethedictionaryandcreateadictionarywithanynumberofitems_TOOLTIP =
    "Initialize the dictionary, Create a dictionary with any number of objects.";
Blockly.Msg.AdvancedDictionary_Initializethedictionaryandcreateadictionarywithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#O8SyM";

Blockly.Msg.AdvancedDictionary_Initializethedictionary_TOOLTIP = "dictionary";
Blockly.Msg.AdvancedDictionary_Initializethedictionary_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#B4r0m";

Blockly.Msg.AdvancedDictionary_DefinitionDictionary_TOOLTIP = "Define the dictionary";
Blockly.Msg.AdvancedDictionary_DefinitionDictionary_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#zMW7q";

Blockly.Msg.AdvancedDictionary_Addkeyvaluestodictionary_TOOLTIP = "Adding Key Values to the Dictionary";
Blockly.Msg.AdvancedDictionary_Addkeyvaluestodictionary_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#QTyDW";

Blockly.Msg.AdvancedDictionary_Returnthevalueofthedictionarykey_TOOLTIP = "Returns the meaning of the dictionary key";
Blockly.Msg.AdvancedDictionary_Returnthevalueofthedictionarykey_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#dS4gq";

Blockly.Msg.AdvancedDictionary_Returndictionarylength_TOOLTIP = "Return of the length dictionary";
Blockly.Msg.AdvancedDictionary_Returndictionarylength_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#AWIJf";

Blockly.Msg.AdvancedDictionary_Dictionarycontainskeys_TOOLTIP = "The dictionary contains keys";
Blockly.Msg.AdvancedDictionary_Dictionarycontainskeys_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#yxcRy";

Blockly.Msg.AdvancedDictionary_Listofdictionarykeysandvalues_TOOLTIP = "List of dictionary keys, value";
Blockly.Msg.AdvancedDictionary_Listofdictionarykeysandvalues_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#g5IGI";

// I2C
// Blockly.Msg.I2C__TOOLTIP="";
// Blockly.Msg.I2C__HELPURL="";

Blockly.Msg.I2C_HardwareI2Cinitialization_TOOLTIP = "Configure hardware I²C";
Blockly.Msg.I2C_HardwareI2Cinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#kc9sm";

Blockly.Msg.I2C_HardwareI2Cdatawriting_TOOLTIP = "Hardware I2C Recording of data";
Blockly.Msg.I2C_HardwareI2Cdatawriting_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#J01g1";

Blockly.Msg.I2C_HardwareI2Cdatareading_TOOLTIP = "Hardware I2C Read the data";
Blockly.Msg.I2C_HardwareI2Cdatareading_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#glp5e";

Blockly.Msg.I2C_HardwareI2Cscanresults_TOOLTIP = "Hardware I2C search";
Blockly.Msg.I2C_HardwareI2Cscanresults_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#ZgzyN";

Blockly.Msg.I2C_SoftwareI2Cinitialization_TOOLTIP = "Set up a software setup I²C";
Blockly.Msg.I2C_SoftwareI2Cinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#cDtFc";

Blockly.Msg.I2C_SoftwareI2CWritingData_TOOLTIP = "Software I2C Recording of data";
Blockly.Msg.I2C_SoftwareI2CWritingData_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#RpL2L";

Blockly.Msg.I2C_SoftwareI2Cdatareading_TOOLTIP = "Software I2C Read the data";
Blockly.Msg.I2C_SoftwareI2Cdatareading_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#A2z3f";

Blockly.Msg.I2C_SoftwareI2Cscanresults_TOOLTIP = "Software I2C search";
Blockly.Msg.I2C_SoftwareI2Cscanresults_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#YmMh2";

// SPI
// Blockly.Msg.SPI__TOOLTIP="";
// Blockly.Msg.SPI__HELPURL="";

Blockly.Msg.SPI_HardwareSPIinitialization_TOOLTIP = "Configure hardware SPI";
Blockly.Msg.SPI_HardwareSPIinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#A9nCZ";

Blockly.Msg.SPI_HardwareSPIinitializationParams_TOOLTIP = "Hardware SPI initialize the belt parameters";
Blockly.Msg.SPI_HardwareSPIinitializationParams_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#A9nCZ";

// Blockly.Msg.SPI_HardwareSPIreadsdata_TOOLTIP = "硬件SPI读取数据";
Blockly.Msg.SPI_HardwareSPIreadsdata_TOOLTIP = "Read the specified number of bytes from the hardware SPI";
Blockly.Msg.SPI_HardwareSPIreadsdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#sSWjy";

// Blockly.Msg.SPI_HardwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "硬件SPI读取数据同时输出";
Blockly.Msg.SPI_HardwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "Read bytes of specified values and output specified values from the hardware SPI";
Blockly.Msg.SPI_HardwareSPIreadsdataandoutputsitsimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#sSWjy";

Blockly.Msg.SPI_SPIcreatesbuffer_TOOLTIP = "SPI buffer";
Blockly.Msg.SPI_SPIcreatesbuffer_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#OJZC5";

// Blockly.Msg.SPI_HardwareSPIreadstobuffer_TOOLTIP = "硬件SPI读取到缓冲区";
Blockly.Msg.SPI_HardwareSPIreadstobuffer_TOOLTIP = "Read the data from the hardware SPI Keep them in the buffer zone";
Blockly.Msg.SPI_HardwareSPIreadstobuffer_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#nVug7";

// Blockly.Msg.SPI_HardwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP = "硬件SPI读取到缓冲区同时输出";
Blockly.Msg.SPI_HardwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP =
    "Read the data from the hardware SPI Keep them in the buffer zone, and also provide the specified value";
Blockly.Msg.SPI_HardwareSPIreadsfrombufferandoutputssimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#nVug7";

Blockly.Msg.SPI_HardwareSPIwritesdata_TOOLTIP = "Write the data down in HardSPI";
Blockly.Msg.SPI_HardwareSPIwritesdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#uxpM1";

Blockly.Msg.SPI_HardwareSPIwritesdataandreadsittothebufferatthesametime_TOOLTIP =
    "Record the data in the hardware SPI and store reading data in the specified buffer zone";
Blockly.Msg.SPI_HardwareSPIwritesdataandreadsittothebufferatthesametime_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#h1RyA";

// Blockly.Msg.SPI_SoftwareSPIinitialization_TOOLTIP = "软件SPI初始化";
Blockly.Msg.SPI_SoftwareSPIinitialization_TOOLTIP = "Initialization software SPI interface";
Blockly.Msg.SPI_SoftwareSPIinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#qZtUm";

// Blockly.Msg.SPI_SoftwareSPIinitializationParams_TOOLTIP = "软件SPI初始化带参数";
Blockly.Msg.SPI_SoftwareSPIinitializationParams_TOOLTIP = "Initialize program interfaces SPI parameterized";
Blockly.Msg.SPI_SoftwareSPIinitializationParams_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#qZtUm";

// Blockly.Msg.SPI_SoftwareSPIreadsdata_TOOLTIP = "软件SPI读取数据";
Blockly.Msg.SPI_SoftwareSPIreadsdata_TOOLTIP = "Read the number of bytes from the software SPI";
Blockly.Msg.SPI_SoftwareSPIreadsdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#V9Fpo";

// Blockly.Msg.SPI_SoftwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "软件SPI读取数据同时输出";
Blockly.Msg.SPI_SoftwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "Read bytes of specified values from software SPI and output";
Blockly.Msg.SPI_SoftwareSPIreadsdataandoutputsitsimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#V9Fpo";

Blockly.Msg.SPI_SPIcreatesbuffer2_TOOLTIP = "SPI buffer";
Blockly.Msg.SPI_SPIcreatesbuffer2_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#CcDuS";

// Blockly.Msg.SPI_SoftwareSPIreadsintobuffer_TOOLTIP = "软件SPI读取到缓冲区";
Blockly.Msg.SPI_SoftwareSPIreadsintobuffer_TOOLTIP = "Read the data from the software SPI Keep them in the buffer zone.";
Blockly.Msg.SPI_SoftwareSPIreadsintobuffer_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#zPKRe";

// Blockly.Msg.SPI_SoftwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP = "软件SPI读取到缓冲区同时输出";
Blockly.Msg.SPI_SoftwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP =
    "Read the data from the software SPI And keep them in the buffer, and then output the specified value.";
Blockly.Msg.SPI_SoftwareSPIreadsfrombufferandoutputssimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#zPKRe";

Blockly.Msg.SPI_SoftwareSPIwritesdata_TOOLTIP = "Write the data into the software SPI";
Blockly.Msg.SPI_SoftwareSPIwritesdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#f0xz2";

// Blockly.Msg.SPI_SoftwareSPIwritesdatawhilereadingitintothebuffer_TOOLTIP = "软件SPI写入数据同时读取到缓冲区";
Blockly.Msg.SPI_SoftwareSPIwritesdatawhilereadingitintothebuffer_TOOLTIP =
    "Write the data into the software SPI and store the reading data in the specified buffer";
Blockly.Msg.SPI_SoftwareSPIwritesdatawhilereadingitintothebuffer_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#k84uJ";

// --------------------------------------------【结束】----------------------------------------------------------

/**
 *原生start
 */
Blockly.Msg.TEXT_IS_NUMBER_HELPURL = "";
Blockly.Msg.TEXT_IS_NUMBER_TOOLTIP = "";
Blockly.Msg.TEXT_IS_NUMBER_MESSAGE0 = "%1 %2";

Blockly.Msg.TEXT_IS_DIGIT = "That number";
Blockly.Msg.TEXT_IS_ALPHA = "This letter";
Blockly.Msg.TEXT_IS_ALNUM = "It’s a combination of numbers and letters.";

Blockly.Msg.TEXT_LIST_START = "List initiated [T]";
Blockly.Msg.TEXT_LIST_END = "]";
Blockly.Msg.TEXT_TUPLE_START = "Byte initiation ()";
Blockly.Msg.TEXT_TUPLE_END = ")";
Blockly.Msg.TEXT_DICT_START = "Dictionary of initialization {";
Blockly.Msg.TEXT_DICT_END = "}";
Blockly.Msg.TEXT_SET_START = "Initiate collection {";
Blockly.Msg.TEXT_SET_END = "}";
Blockly.Msg.TEXT_SET_HELPURL = "";
Blockly.Msg.ADD_COMMENT = "Add a comment";
Blockly.Msg.CHANGE_VALUE_TITLE = "Change the meaning:";
Blockly.Msg.CLEAN_UP = "Remove the blocks";
Blockly.Msg.COLLAPSE_ALL = "Crack the blocks";
Blockly.Msg.COLLAPSE_BLOCK = "Crash the block";
Blockly.Msg.COLOUR_BLEND_COLOUR1 = "color 1";
Blockly.Msg.COLOUR_BLEND_COLOUR2 = "color 2";
Blockly.Msg.COLOUR_BLEND_HELPURL = "http://meyerweb.com/eric/tools/color-blend/"; // untranslated
Blockly.Msg.COLOUR_BLEND_RATIO = "colour 1";
Blockly.Msg.COLOUR_BLEND_TITLE = "mix";
Blockly.Msg.COLOUR_BLEND_TOOLTIP = "Mixes two colors in a given ratio (0.0 - 1.0).";
Blockly.Msg.COLOUR_PICKER_HELPURL = "";
Blockly.Msg.COLOUR_PICKER_TOOLTIP = "Choose a color from the palette.";
Blockly.Msg.COLOUR_RANDOM_HELPURL = "http://randomcolour.com"; // untranslated
Blockly.Msg.COLOUR_RANDOM_TITLE = "random";
Blockly.Msg.COLOUR_RANDOM_TOOLTIP = "Chooses color randomly.";
Blockly.Msg.COLOUR_RGB_BLUE = "blue";
Blockly.Msg.COLOUR_RGB_GREEN = "green";
Blockly.Msg.COLOUR_RGB_HELPURL = "http://www.december.com/html/spec/colorper.html"; // untranslated
Blockly.Msg.COLOUR_RGB_RED = "red-haired";
Blockly.Msg.COLOUR_RGB_TITLE = "colour";
Blockly.Msg.COLOUR_RGB_TOOLTIP = "Creates a color with the specified proportion of red, green and blue.  All the values must be between 0 and 100.";
// Blockly.Msg.CONTROLS_FLOW_STATEMENTS_HELPURL = "https://github.com/google/blockly/wiki/Loops#loop-termination-blocks"; // untranslated
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_OPERATOR_BREAK = "loop out";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_OPERATOR_CONTINUE = "proceed to the next step of the cycle";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_TOOLTIP_BREAK = "Interrupts this cycle.";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_TOOLTIP_CONTINUE = "Skips the rest of the cycle and moves on to the next step.";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_WARNING = "Warning: This unit can only be used within the cycle.";
// Blockly.Msg.CONTROLS_FOREACH_HELPURL = "https://github.com/google/blockly/wiki/Loops#for-each"; // untranslated
// Blockly.Msg.CONTROLS_FOREACH_TITLE = "for each element %1 list %2";
// Blockly.Msg.CONTROLS_FOREACH_TOOLTIP = "For each item in the list, variableize '%1' the value of the element and performs the specified commands.";
// Blockly.Msg.CONTROLS_FOR_HELPURL = "https://github.com/google/blockly/wiki/Loops#count-with"; // untranslated
// Blockly.Msg.CONTROLS_FOR_TITLE = "cycle %1 from %2 to %3 step-by-step %4";
// Blockly.Msg.CONTROLS_FOR_TOOLTIP = "Assigns variables '%1' the value from the initial to the final with a given step and executes the specified commands.";
Blockly.Msg.CONTROLS_IF_ELSEIF_TOOLTIP = "Adds a condition to the block \"if\"";
Blockly.Msg.CONTROLS_IF_ELSE_TOOLTIP = "Add a final sub-block for the occasion, when all conditions are false.";
// Blockly.Msg.CONTROLS_IF_HELPURL = "https://github.com/google/blockly/wiki/IfElse"; // untranslated
Blockly.Msg.TRY_EXCEPT_HELPURL = "";
Blockly.Msg.CONTROLS_IF_IF_TOOLTIP = "Add in, remove, Transform fragments to remake the block \"if\".";
Blockly.Msg.CONTROLS_IF_MSG_ELSE = "otherwise";

Blockly.Msg.CONTROLS_IF_MSG_ELSEIF = "otherwise";

Blockly.Msg.TRY_EXCEPT_FINALLY = "finally";
Blockly.Msg.TRY_EXCEPT_FINALLY_TOOLTIP = "";
Blockly.Msg.TRY_EXCEPT_EXCEPT = "except";
Blockly.Msg.TRY_EXCEPT_EXCEPT_TOOLTIP = "";
Blockly.Msg.TRY_EXCEPT_TRY = "try";
Blockly.Msg.TRY_EXCEPT_TRY_TOOLTIP = "";

Blockly.Msg.CONTROLS_IF_MSG_IF = "if";
Blockly.Msg.CONTROLS_IF_TOOLTIP_1 = "If the condition is true, perform.";
Blockly.Msg.CONTROLS_IF_TOOLTIP_2 = "If the condition is true, performs the first block of commands. Otherwise, the second block of commands is executed.";
Blockly.Msg.CONTROLS_IF_TOOLTIP_3 =
    "If the first condition is true, performs the first block of commands. Otherwise, If the second condition is true, performs the second block of commands.";
Blockly.Msg.CONTROLS_IF_TOOLTIP_4 =
    "If the first condition is true, performs the first block of commands.  Otherwise, If the second condition is true, performs the second block of commands.  If none of the conditions are true, perform the last block of commands.";
Blockly.Msg.CONTROLS_REPEAT_FOREVER = "Repeat";
Blockly.Msg.CONTROLS_REPEAT_FOREVER_TOOLTIP = "Some of the statements were implemented.";
Blockly.Msg.CONTROLS_REPEAT_HELPURL = "";
Blockly.Msg.CONTROLS_REPEAT_INPUT_DO = "fulfill";
Blockly.Msg.CONTROLS_REPEAT_TITLE = "repeat %1 once";
Blockly.Msg.CONTROLS_REPEAT_TOOLTIP = "He performs some commands several times.";
Blockly.Msg.CONTROLS_WHILEUNTIL_HELPURL = "https://github.com/google/blockly/wiki/Loops#repeat"; // untranslated
Blockly.Msg.CONTROLS_WHILEUNTIL_OPERATOR_UNTIL = "repeat, yet";
Blockly.Msg.CONTROLS_WHILEUNTIL_OPERATOR_WHILE = "repeat, while";
Blockly.Msg.CONTROLS_WHILEUNTIL_TOOLTIP_UNTIL = "Until the value is false, perform";
Blockly.Msg.CONTROLS_WHILEUNTIL_TOOLTIP_WHILE = "Until the meaning is true, perform.";
Blockly.Msg.DELETE_ALL_BLOCKS = "Delete all blocks (%1)?";
Blockly.Msg.DELETE_BLOCK = "Remove the block";
Blockly.Msg.DELETE_VARIABLE = "Delete the variable '%1'";
Blockly.Msg.DELETE_VARIABLE_CONFIRMATION = "Delete %1 variable-use '%2'?";
Blockly.Msg.DELETE_X_BLOCKS = "Remove the block"; //"删除 %1 块";
Blockly.Msg.DISABLE_BLOCK = "Disable the block";
Blockly.Msg.DUPLICATE_BLOCK = "Duplicate";
Blockly.Msg.ENABLE_BLOCK = "Enable the block";
Blockly.Msg.EXPAND_ALL = "Deploy the blocks";
Blockly.Msg.EXPAND_BLOCK = "Deploy the block";
Blockly.Msg.EXTERNAL_INPUTS = "Inserts outside";
Blockly.Msg.HELP = "Reference";
Blockly.Msg.INLINE_INPUTS = "Inserts inside";
Blockly.Msg.LISTS_CREATE_EMPTY_HELPURL = "https://github.com/google/blockly/wiki/Lists#create-empty-list";
Blockly.Msg.LISTS_CREATE_EMPTY_TITLE = "blank-list";
Blockly.Msg.TUPLE_CREATE_EMPTY_TITLE = "Create an empty session";
Blockly.Msg.DICT_CREATE_EMPTY_TITLE = "Create an empty dictionary";
Blockly.Msg.SET_CREATE_EMPTY_TITLE = "Create empty collections";
Blockly.Msg.LISTS_CREATE_EMPTY_TOOLTIP = "Returns the length list 0, data-free";
Blockly.Msg.LISTS_CREATE_WITH_CONTAINER_TITLE_ADD = "list";
Blockly.Msg.TUPLE_CREATE_WITH_CONTAINER_TITLE_ADD = "Motorcade";
Blockly.Msg.DICT_CREATE_WITH_CONTAINER_TITLE_ADD = "Dictionary";
Blockly.Msg.SET_CREATE_WITH_CONTAINER_TITLE_ADD = "Plenty of people";
Blockly.Msg.LISTS_CREATE_WITH_CONTAINER_TOOLTIP = "Add in, remove, Replace elements to remake the list block.";
Blockly.Msg.TUPLE_CREATE_WITH_CONTAINER_TOOLTIP = "Add, remove or rearrange sections, reconfigure the block.";
Blockly.Msg.DICT_CREATE_WITH_CONTAINER_TOOLTIP = "Add, remove or rearrange sections, reconfigure the dictionary.";
Blockly.Msg.SET_CREATE_WITH_CONTAINER_TOOLTIP = "Add, remove or rearrange sections, to reconfigure this assembly block.";
// Blockly.Msg.LISTS_CREATE_WITH_HELPURL = "https://github.com/google/blockly/wiki/Lists#create-list-with";
/* Blockly.Msg.LISTS_CREATE_WITH_INPUT_WITH = "list"; */
Blockly.Msg.LISTS_CREATE_WITH_INPUT_WITH = "list";
Blockly.Msg.TUPLE_CREATE_WITH_INPUT_WITH = "cortege";
Blockly.Msg.DICT_CREATE_WITH_INPUT_WITH = "dictionary";
Blockly.Msg.SET_CREATE_WITH_INPUT_WITH = "multiplicate";
Blockly.Msg.LISTS_CREATE_WITH_ITEM_TOOLTIP = "Adds an item to the list.";
Blockly.Msg.TUPLE_CREATE_WITH_ITEM_TOOLTIP = "Adds an element to a group of blocks.";
Blockly.Msg.DICT_CREATE_WITH_ITEM_TOOLTIP = "Adds a paragraph to the dictionary.";
Blockly.Msg.SET_CREATE_WITH_ITEM_TOOLTIP = "Adds an object in the pool.";
Blockly.Msg.LISTS_CREATE_WITH_TOOLTIP = "Create a list with any number of elements.";
Blockly.Msg.LISTS_GET_INDEX_FIRST = "first";
// Blockly.Msg.LISTS_GET_INDEX_FROM_END = "№ downward";
Blockly.Msg.LISTS_GET_INDEX_FROM_END = "№ downward";
// Blockly.Msg.LISTS_GET_INDEX_FROM_START = "#";
Blockly.Msg.LISTS_GET_INDEX_FROM_START = "№";
Blockly.Msg.LISTS_GET_INDEX_GET = "take";
Blockly.Msg.LISTS_GET_INDEX_GET_REMOVE = "remove";
Blockly.Msg.LISTS_GET_INDEX_LAST = "last";
Blockly.Msg.LISTS_GET_INDEX_RANDOM = "arbitrary";
Blockly.Msg.LISTS_GET_INDEX_REMOVE = "remove";

Blockly.Msg.LISTS_POP_HELPURL = "";
Blockly.Msg.LISTS_POP_TOOLTIP = "";
Blockly.Msg.LISTS_POP_MESSAGE0 = "In the list %1 Delete %2 component";

Blockly.Msg.LISTS_GET_INDEX_TAIL = "";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_FIRST = "Returns the first item of the list.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_FROM = "Returns an item in the specified list position.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_LAST = "Returns the last item of the list.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_RANDOM = "Returns a random item of the list.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_FIRST = "Remove and return the first item of the list.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_FROM = "Remove and return an item in the specified list position.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_LAST = "Remove and return the last item in the list.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_RANDOM = "Remove and return a random item from the list.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_FIRST = "Remove the first item of the list.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_FROM = "Remove an item in the specified list position.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_LAST = "Remove the last item of the list.";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_RANDOM = "Remove random list element.";
Blockly.Msg.LISTS_GET_SUBLIST_END_FROM_END = "by № downward";
Blockly.Msg.LISTS_GET_SUBLIST_END_FROM_START = "by №";
Blockly.Msg.LISTS_GET_SUBLIST_END_LAST = "last";
Blockly.Msg.LISTS_GET_SUBLIST_HELPURL = "https://github.com/google/blockly/wiki/Lists#getting-a-sublist"; // untranslated
Blockly.Msg.LISTS_GET_SUBLIST_START_FIRST = "sublist";
Blockly.Msg.LISTS_GET_SUBLIST_START_FROM_END = "sublist № downward";
Blockly.Msg.LISTS_GET_SUBLIST_START_FROM_START = "sublist №";
Blockly.Msg.LISTS_GET_SUBLIST_TAIL = "";
Blockly.Msg.LISTS_GET_SUBLIST_TOOLTIP = "Creates a copy of the specified part of the list.";
Blockly.Msg.LISTS_INDEX_FROM_END_TOOLTIP = "%1 - last.";
Blockly.Msg.LISTS_INDEX_FROM_START_TOOLTIP = "%1 - first.";
Blockly.Msg.LISTS_INDEX_OF_FIRST = "find the first entry of the element";
Blockly.Msg.LISTS_INDEX_OF_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rB6oZ"; // untranslated
Blockly.Msg.LISTS_INDEX_OF_LAST = "find the last entry of the element";
/* Blockly.Msg.LISTS_INDEX_OF_TOOLTIP = "Returns the first position number/the last item on the list. Returns %1, if the element is not found."; */
Blockly.Msg.LISTS_INDEX_OF_TOOLTIP = "Returns the value of the index of the first/last item. If the element is not found, return 0";
Blockly.Msg.LISTS_INLIST = "list";
Blockly.Msg.LISTS_ISEMPTY_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#Tax86"; // untranslated
Blockly.Msg.LISTS_ISEMPTY_TITLE = "%1 flat";
Blockly.Msg.LISTS_ISEMPTY_TOOLTIP = "Returns the meaning of truth, if the list is empty.";
Blockly.Msg.LISTS_LENGTH_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dWrNc"; // untranslated
Blockly.Msg.LISTS_LENGTH_TITLE = "length %1";
Blockly.Msg.LISTS_LENGTH_TOOLTIP = "Returns the length of the list.";
Blockly.Msg.LISTS_REPEAT_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#AtFvc"; // untranslated
/* Blockly.Msg.LISTS_REPEAT_TITLE = "list out an element %1, repetitive %2 once"; */
Blockly.Msg.LISTS_REPEAT_TITLE = "list out an element %1, repetitive %2 once";
Blockly.Msg.LISTS_REPEAT_TOOLTIP = "Create a list, copy-in.";
Blockly.Msg.LISTS_SET_INDEX_HELPURL = "https://github.com/google/blockly/wiki/Lists#in-list--set"; // untranslated
Blockly.Msg.LISTS_SET_INDEX_INPUT_TO = "=";
Blockly.Msg.LISTS_SET_INDEX_INSERT = "insert";
Blockly.Msg.LISTS_SET_INDEX_SET = "appropriate";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_FIRST = "Inserts an item at the beginning of the list.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_FROM = "Insert an item in the specified position of the list.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_LAST = "Add an item to the end of the list.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_RANDOM = "Inserts an item in a random place in the list.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_FIRST = "Assigns value to the first element of the list.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_FROM = "Assigns value to an item in the specified list position.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_LAST = "Assigns value to the last item in the list.";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_RANDOM = "Assigns value to a random list element.";
Blockly.Msg.LISTS_SORT_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rwcOW";
Blockly.Msg.LISTS_SORT_ORDER_ASCENDING = "ascendingly";
Blockly.Msg.LISTS_SORT_ORDER_DESCENDING = "descendingly";
Blockly.Msg.LISTS_SORT_TITLE = "sort %1 %2 %3";
Blockly.Msg.LISTS_SORT_TOOLTIP = "Sort a copy of the list.";
Blockly.Msg.LISTS_SORT_TYPE_IGNORECASE = "alphabetically, registerless";
Blockly.Msg.LISTS_SORT_TYPE_NUMERIC = "numerical";
Blockly.Msg.LISTS_SORT_TYPE_TEXT = "alphabetically";
Blockly.Msg.LISTS_SPLIT_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#P9qSg";
Blockly.Msg.LISTS_SPLIT_LIST_FROM_TEXT = "list";
Blockly.Msg.LISTS_SPLIT_TEXT_FROM_LIST = "compile";
Blockly.Msg.LISTS_SPLIT_TOOLTIP_JOIN = "Connect the list of texts in one text with the separators.";
Blockly.Msg.LISTS_SPLIT_TOOLTIP_SPLIT = "Breaking up text into a list of texts, divider.";
Blockly.Msg.LISTS_SPLIT_WITH_DELIMITER = "divider";
Blockly.Msg.LOGIC_BOOLEAN_FALSE = "lie";
// Blockly.Msg.LOGIC_BOOLEAN_HELPURL = "https://github.com/google/blockly/wiki/Logic#values"; // untranslated
Blockly.Msg.LOGIC_BOOLEAN_TOOLTIP = "Returns the meaning of truth or falsehood.";
Blockly.Msg.LOGIC_BOOLEAN_TRUE = "truth";
// Blockly.Msg.LOGIC_COMPARE_HELPURL = "";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_EQ = "Returns positive value, equal.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_GT = "Returns the meaning of truth, If the first insert is larger than the second.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_GTE = "Returns the meaning of truth, If the first insert is greater than or equal to the second.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_LT = "Returns positive value, if the first input is less than the second.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_LTE = "Returns the meaning of truth, If the first insert is less than or equal to the second.";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_NEQ = "Returns positive value, if the inputs are not equal.";
// Blockly.Msg.LOGIC_NEGATE_HELPURL = "https://github.com/google/blockly/wiki/Logic#not";
Blockly.Msg.LOGIC_NEGATE_TITLE = "not %1";
Blockly.Msg.LOGIC_NEGATE_TOOLTIP = "Returns the meaning of truth, if the insertion is false. It brings back the meaning of lies, if the insertion is true.";
Blockly.Msg.LOGIC_NULL = "nothing";
// Blockly.Msg.LOGIC_NULL_HELPURL = "https://en.wikipedia.org/wiki/Nullable_type"; // untranslated
Blockly.Msg.LOGIC_NULL_TOOLTIP = "Brings nothing back.";
Blockly.Msg.LOGIC_OPERATION_AND = "and";
// Blockly.Msg.LOGIC_OPERATION_HELPURL = "https://github.com/google/blockly/wiki/Logic#logical-operations"; // untranslated
Blockly.Msg.LOGIC_OPERATION_OR = "or";
Blockly.Msg.LOGIC_OPERATION_TOOLTIP_AND = "Returns the meaning of truth, If both insertions are true.";
Blockly.Msg.LOGIC_OPERATION_TOOLTIP_OR = "Returns the meaning of truth, If at least one of the inserts is true.";
Blockly.Msg.LOGIC_TERNARY_CONDITION = "pick up";
// Blockly.Msg.LOGIC_TERNARY_HELPURL = "";
Blockly.Msg.LOGIC_TERNARY_IF_FALSE = "if";
Blockly.Msg.LOGIC_TERNARY_IF_TRUE = "if";
Blockly.Msg.LOGIC_TERNARY_TOOLTIP =
    "Checking the condition of choice. If the condition is true, return, Otherwise, it will return the second value.";
Blockly.Msg.MATH_ADDITION_SYMBOL = "+"; // untranslated
// Blockly.Msg.MATH_ARITHMETIC_HELPURL = "";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_ADD = "Returns the sum of two numbers.";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_DIVIDE = "Returns the private from dividing the first number by the second.";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_MINUS = "Returns the difference of two numbers.";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_MULTIPLY = "Returns the product of two numbers.";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_POWER = "Returns the first number, second-degree.";
// Blockly.Msg.MATH_CHANGE_HELPURL = "";
Blockly.Msg.MATH_CHANGE_TITLE = "increase %1 on %2";
Blockly.Msg.MATH_CHANGE_TOOLTIP = "Adds a number to a variable '%1'.";
// Blockly.Msg.MATH_CONSTANT_HELPURL = "";
Blockly.Msg.MATH_CONSTANT_TOOLTIP =
    "Returns one of the most common constants: π (3.141...), e (2.718...), φ (1.618...), sqrt(2) (1.414...), sqrt(½) (0.707...) or ∞ (infinite).";
// Blockly.Msg.MATH_CONSTRAIN_HELPURL = "https://en.wikipedia.org/wiki/Clamping_%28graphics%29"; // untranslated
Blockly.Msg.MATH_CONSTRAIN_TITLE = "limit %1 bottom %2 top-up %3";
Blockly.Msg.MATH_CONSTRAIN_TOOLTIP = "Limits the number of lower and upper boundaries (inclusively).";
Blockly.Msg.MATH_CONVERT_HELPURL = "";
Blockly.Msg.MATH_CONVERT_MESSAGE0 = "%1 %2";
Blockly.Msg.MATH_CONVERT_TOOLTIP = "Power conversion of data type";
Blockly.Msg.MATH_DIVISION_CONSULT_HELPURL = "";
Blockly.Msg.MATH_DIVISION_CONSULT_TITLE = "%1 ÷ %2 A whole lot of business";
Blockly.Msg.MATH_DIVISION_CONSULT_TOOLTIP = "";
Blockly.Msg.MATH_DIVISION_SYMBOL = "÷"; // untranslated
Blockly.Msg.MATH_IS_DIVISIBLE_BY = "split";
Blockly.Msg.MATH_IS_EVEN = "even";
Blockly.Msg.MATH_IS_NEGATIVE = "negative";
Blockly.Msg.MATH_IS_ODD = "odd";
Blockly.Msg.MATH_IS_POSITIVE = "positive";
Blockly.Msg.MATH_IS_PRIME = "simple";
Blockly.Msg.MATH_IS_TOOLTIP = "Checking, is the number even, odd, simple, whole, positive, or a number of the number of the.  Returns the meaning of truth or falsehood.";
Blockly.Msg.MATH_IS_WHOLE = "whole";
// Blockly.Msg.MATH_MODULO_HELPURL = "";
Blockly.Msg.MATH_MODULO_TITLE = "leftover %1 : %2";
Blockly.Msg.MATH_MODULO_TOOLTIP = "Returns the remainder of the division of two numbers.";
Blockly.Msg.MATH_MULTIPLICATION_SYMBOL = "×"; // untranslated
Blockly.Msg.MATH_NUMBER_BITS_OPS_HELPURL = "";
Blockly.Msg.MATH_NUMBER_BITS_OPS_MESSAGE0 = "%1 %2 %3";
Blockly.Msg.MATH_NUMBER_BITS_OPS_TOOLTIP = "Bite the numbers";
Blockly.Msg.MATH_NUMBER_HELPURL = "";
Blockly.Msg.MATH_NUMBER_TOOLTIP = "Number.";
// Blockly.Msg.MATH_ONLIST_HELPURL = ""; // untranslated
Blockly.Msg.MATH_ONLIST_OPERATOR_AVERAGE = "numerical";
Blockly.Msg.MATH_ONLIST_OPERATOR_MAX = "list-high";
Blockly.Msg.MATH_ONLIST_OPERATOR_MEDIAN = "median";
Blockly.Msg.MATH_ONLIST_OPERATOR_MIN = "least-listed";
Blockly.Msg.MATH_ONLIST_OPERATOR_MODE = "fashion";
Blockly.Msg.MATH_ONLIST_OPERATOR_RANDOM = "random";
Blockly.Msg.MATH_ONLIST_OPERATOR_STD_DEV = "standard deviation";
Blockly.Msg.MATH_ONLIST_OPERATOR_SUM = "list";
Blockly.Msg.MATH_ONLIST_TOOLTIP_AVERAGE = "Returns the arithmetic average list.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MAX = "Returns the largest number of the list.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MEDIAN = "Returns the list median.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MIN = "Returns the smallest number of the list.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MODE = "Returns the list of the most frequently encountered items in the list.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_RANDOM = "Returns a random item of the list.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_STD_DEV = "Returns the standard deviation of the list.";
Blockly.Msg.MATH_ONLIST_TOOLTIP_SUM = "Returns the sum of all the numbers in the list.";
Blockly.Msg.MATH_POWER_SYMBOL = "**"; // untranslated
Blockly.Msg.MATH_RANDOM_SEED_HELPURL = "";
Blockly.Msg.MATH_RANDOM_SEED_TITLE = "Initialization of a Random Number Generator %1 ";
Blockly.Msg.MATH_RANDOM_SEED_TOOLTIP = "Initiates a random number of seeds.";
// Blockly.Msg.MATH_RANDOM_FLOAT_HELPURL = "";
Blockly.Msg.MATH_RANDOM_FLOAT_TITLE_RANDOM = "random 0 (inclusively) to 1";
Blockly.Msg.MATH_RANDOM_FLOAT_TOOLTIP = "Returns a random number from 0.0 (inclusively) to 1.0.";
// Blockly.Msg.MATH_RANDOM_INT_HELPURL = "";
Blockly.Msg.MATH_RANDOM_INT_TITLE = "random %1 for %2";
Blockly.Msg.MATH_RANDOM_INT_TOOLTIP = "Returns a random number between two predefined limits (including).";
// Blockly.Msg.MATH_ROUND_HELPURL = "";
Blockly.Msg.MATH_ROUND_OPERATOR_ROUND = "round";
Blockly.Msg.MATH_ROUND_OPERATOR_ROUNDDOWN = "round off";
Blockly.Msg.MATH_ROUND_OPERATOR_ROUNDUP = "round up";
Blockly.Msg.MATH_ROUND_TOOLTIP = "Rounding the number to more or less.";
// Blockly.Msg.MATH_SINGLE_HELPURL = "";
Blockly.Msg.MATH_SINGLE_OP_ABSOLUTE = "module";
Blockly.Msg.MATH_SINGLE_OP_ROOT = "square-root";
Blockly.Msg.MATH_SINGLE_TOOLTIP_ABS = "Returns the number module";
Blockly.Msg.MATH_SINGLE_TOOLTIP_EXP = "Returns to the extent indicated.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_LN = "Returns the natural logarithm of a number.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_LOG10 = "Returns the decimal logarithm of a number.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_NEG = "Returns the opposite number.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_POW10 = "Returns 10 to the extent.";
Blockly.Msg.MATH_SINGLE_TOOLTIP_ROOT = "Returns the square root of a number.";
Blockly.Msg.MATH_SUBTRACTION_SYMBOL = "-"; // untranslated
Blockly.Msg.MATH_TRIG_ACOS = "acos"; // untranslated
Blockly.Msg.MATH_TRIG_ASIN = "asin"; // untranslated
Blockly.Msg.MATH_TRIG_ATAN = "atan"; // untranslated
Blockly.Msg.MATH_TRIG_COS = "cos"; // untranslated
// Blockly.Msg.MATH_TRIG_HELPURL = "";
Blockly.Msg.MATH_TRIG_SIN = "sin"; // untranslated
Blockly.Msg.MATH_TRIG_TAN = "tan"; // untranslated
Blockly.Msg.MATH_TRIG_TOOLTIP_ACOS = "Brings back the arkosine (degree).";
Blockly.Msg.MATH_TRIG_TOOLTIP_ASIN = "Brings back the arxine (degree).";
Blockly.Msg.MATH_TRIG_TOOLTIP_ATAN = "Brings back the arctangent (degree)";
Blockly.Msg.MATH_TRIG_TOOLTIP_COS = "Returns the cosine of the angle in degrees.";
Blockly.Msg.MATH_TRIG_TOOLTIP_SIN = "Returns the sine of the angle in degrees.";
Blockly.Msg.MATH_TRIG_TOOLTIP_TAN = "Returns the tangent of the angle in degrees.";
Blockly.Msg.NEW_VARIABLE = "Create a variable…";
Blockly.Msg.NEW_VARIABLE_TITLE = "Name of the new variable:";
Blockly.Msg.ORDINAL_NUMBER_SUFFIX = "";
Blockly.Msg.PROCEDURES_ALLOW_STATEMENTS = "permit";
Blockly.Msg.PROCEDURES_BEFORE_PARAMS = "s:";
Blockly.Msg.PROCEDURES_CALLNORETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_CALLNORETURN_TOOLTIP = "Performs a user-defined procedure '%1'.";
Blockly.Msg.PROCEDURES_CALLRETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_CALLRETURN_TOOLTIP = "Performs a user-defined procedure '%1' and returns the calculated value.";
Blockly.Msg.PROCEDURES_CALL_BEFORE_PARAMS = "s:";
Blockly.Msg.PROCEDURES_CREATE_DO = "Create a challenge '%1'";
Blockly.Msg.PROCEDURES_DEFNORETURN_COMMENT = ""; //"描述该功能...";
Blockly.Msg.PROCEDURES_DEFNORETURN_DO = "";
// Blockly.Msg.PROCEDURES_DEFNORETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_DEFNORETURN_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#TrLE9";
Blockly.Msg.PROCEDURES_DEFNORETURN_PROCEDURE = "my_func";
Blockly.Msg.PROCEDURES_DEFNORETURN_TITLE = "where";
Blockly.Msg.PROCEDURES_DEFNORETURN_TOOLTIP = "Creates a procedure, non-returning.";
// Blockly.Msg.PROCEDURES_DEFRETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_DEFRETURN_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#dO9Fz";
Blockly.Msg.PROCEDURES_DEFRETURN_RETURN = "return";
Blockly.Msg.PROCEDURES_DEFRETURN_TOOLTIP = "Creates a procedure, return-value.";
Blockly.Msg.PROCEDURES_DEF_DUPLICATE_WARNING = "Warning: This function has repetitive parameters.";
Blockly.Msg.PROCEDURES_HIGHLIGHT_DEF = "Definition of procedure";
Blockly.Msg.PROCEDURES_IFRETURN_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#iMDtA";
Blockly.Msg.PROCEDURES_IFRETURN_TOOLTIP = "If the first value is true, return.";
Blockly.Msg.PROCEDURES_IFRETURN_WARNING = "Warning: This block can only be used within the function definition.";
Blockly.Msg.PROCEDURES_MUTATORARG_TITLE = "parameter:";
Blockly.Msg.PROCEDURES_MUTATORARG_TOOLTIP = "Add the input parameter to the function.";
Blockly.Msg.PROCEDURES_MUTATORCONTAINER_TITLE = "parameters";
Blockly.Msg.PROCEDURES_MUTATORCONTAINER_TOOLTIP = "Add, Remove or change the order of input parameters for this function.";
Blockly.Msg.REDO = "Redo";

Blockly.Msg.CONTROLS_REPEAT_TITLE1 = "Repeat";
Blockly.Msg.setup_title = "Initialization";
Blockly.Msg.creat_function_title = "Functions";

Blockly.Msg.REMOVE_COMMENT = "Delete the comment";
Blockly.Msg.RENAME_VARIABLE = "Rename the variable…";
Blockly.Msg.RENAME_VARIABLE_TITLE = "Rename all variables '%1' in:";
Blockly.Msg.TEXT_APPEND_APPENDTEXT = "add";
Blockly.Msg.TEXT_APPEND_HELPURL = "https://github.com/google/blockly/wiki/Text#text-modification"; // untranslated
/* Blockly.Msg.TEXT_APPEND_TO = "在"; */
Blockly.Msg.TEXT_APPEND_TO = "";
Blockly.Msg.TEXT_APPEND_TOOLTIP = "Add text to the variable «%1».";
// Blockly.Msg.TEXT_CHANGECASE_HELPURL = "https://github.com/google/blockly/wiki/Text#adjusting-text-case"; // untranslated
Blockly.Msg.TEXT_CHANGECASE_OPERATOR_LOWERCASE = "lowercase";
Blockly.Msg.TEXT_CHANGECASE_OPERATOR_TITLECASE = "c Capital Initial Letters";
Blockly.Msg.TEXT_CHANGECASE_OPERATOR_UPPERCASE = "CHAPTERS";
Blockly.Msg.TEXT_CHANGECASE_TOOLTIP = "Returns a copy of the text with the title or lowercase letters.";
Blockly.Msg.TEXT_CHARAT_FIRST = "first-letter";
Blockly.Msg.TEXT_CHARAT_FROM_END = "letter № downward";
Blockly.Msg.TEXT_CHARAT_FROM_START = "letter №";
Blockly.Msg.TEXT_CHARAT_HELPURL = "https://github.com/google/blockly/wiki/Text#extracting-text"; // untranslated
/* Blockly.Msg.TEXT_CHARAT_INPUT_INTEXT = "于文本中"; */
Blockly.Msg.TEXT_CHARAT_INPUT_INTEXT = "textual";
Blockly.Msg.TEXT_CHARAT_LAST = "last-letter";
Blockly.Msg.TEXT_CHARAT_RANDOM = "randomize";
Blockly.Msg.TEXT_CHARAT_TAIL = "component";
Blockly.Msg.TEXT_CHARAT_TOOLTIP = "Returns the letter in the specified position.";
Blockly.Msg.TEXT_CREATE_JOIN_ITEM_TOOLTIP = "Add an element to the text.";
Blockly.Msg.TEXT_CREATE_JOIN_TITLE_JOIN = "connect";
Blockly.Msg.TEXT_CREATE_JOIN_TOOLTIP = "Add in, remove, Transform fragments to remake the text block.";
Blockly.Msg.TEXT_GET_SUBSTRING_END_FROM_END = "letter-by-word № downward";
Blockly.Msg.TEXT_GET_SUBSTRING_END_FROM_START = "letter-by-word №";
Blockly.Msg.TEXT_GET_SUBSTRING_END_LAST = "last-letter";
// Blockly.Msg.TEXT_GET_SUBSTRING_HELPURL = "https://github.com/google/blockly/wiki/Text#extracting-a-region-of-text"; // untranslated
/* Blockly.Msg.TEXT_GET_SUBSTRING_INPUT_IN_TEXT = "textually"; */
Blockly.Msg.TEXT_GET_SUBSTRING_INPUT_IN_TEXT = "textually";
Blockly.Msg.TEXT_GET_SUBSTRING_START_FIRST = "first-letter";
Blockly.Msg.TEXT_GET_SUBSTRING_START_FROM_END = "letter № downward";
Blockly.Msg.TEXT_GET_SUBSTRING_START_FROM_START = "letter №";
Blockly.Msg.TEXT_GET_SUBSTRING_TAIL = "";
Blockly.Msg.TEXT_GET_SUBSTRING_TOOLTIP = "Returns the part of the text specified.";
Blockly.Msg.TEXT_INDEXOF_HELPURL = "https://github.com/google/blockly/wiki/Text#finding-text"; // untranslated
/* Blockly.Msg.TEXT_INDEXOF_INPUT_INTEXT = "自文本"; */
Blockly.Msg.TEXT_INDEXOF_INPUT_INTEXT = "In the text";
Blockly.Msg.TEXT_INDEXOF_OPERATOR_FIRST = "first-input";
Blockly.Msg.TEXT_INDEXOF_OPERATOR_LAST = "finalize";
Blockly.Msg.TEXT_INDEXOF_TAIL = "Location";
Blockly.Msg.TEXT_INDEXOF_TOOLTIP = "Returns the first position number/The last entry of the first text in the second.  Returns %1, if the text is not found.";
// Blockly.Msg.TEXT_ISEMPTY_HELPURL = "https://github.com/google/blockly/wiki/Text#checking-for-empty-text"; // untranslated
Blockly.Msg.TEXT_ISEMPTY_TITLE = "%1 flat";
Blockly.Msg.TEXT_ISEMPTY_TOOLTIP = "Returns the meaning of truth, if the text provided is empty.";
// Blockly.Msg.TEXT_JOIN_HELPURL = "https://github.com/google/blockly/wiki/Text#text-creation"; // untranslated
/* Blockly.Msg.TEXT_JOIN_TITLE_CREATEWITH = "text out"; */
Blockly.Msg.TEXT_JOIN_TITLE_CREATEWITH = "text out";
Blockly.Msg.TEXT_JOIN_TOOLTIP = "Creates a piece of text, combining any number of elements";
// Blockly.Msg.TEXT_LENGTH_HELPURL = "https://github.com/google/blockly/wiki/Text#text-modification"; // untranslated
Blockly.Msg.TEXT_LENGTH_TITLE = "length %1";
Blockly.Msg.TEXT_LENGTH_TOOLTIP = "Returns the number of symbols (including gaps) predefined.";
Blockly.Msg.TEXT_PRINT_HELPURL = "https://github.com/google/blockly/wiki/Text#printing-text"; // untranslated
Blockly.Msg.TEXT_PRINT_TITLE = "print out %1";
Blockly.Msg.TEXT_PRINT_INLINE_TITLE = "Pin %1";
Blockly.Msg.ESP32_INPUT_MESSAGE0 = "Input %1";
Blockly.Msg.TEXT_PRINT_TOOLTIP = "Printing text, number.";
Blockly.Msg.TEXT_PROMPT_HELPURL = "https://github.com/google/blockly/wiki/Text#getting-input-from-the-user"; // untranslated
Blockly.Msg.TEXT_PROMPT_TOOLTIP_NUMBER = "Ask the user for a number.";
Blockly.Msg.TEXT_PROMPT_TOOLTIP_TEXT = "Request text from the user.";
Blockly.Msg.TEXT_PROMPT_TYPE_NUMBER = "prompt";
Blockly.Msg.TEXT_PROMPT_TYPE_TEXT = "prompt";
// Blockly.Msg.TEXT_TEXT_HELPURL = "";
Blockly.Msg.TEXT_TEXT_TOOLTIP = "Letter, word-line.";
// Blockly.Msg.TEXT_TRIM_HELPURL = "https://github.com/google/blockly/wiki/Text#trimming-removing-spaces"; // untranslated
Blockly.Msg.TEXT_TRIM_OPERATOR_BOTH = "cut the gaps on both sides";
Blockly.Msg.TEXT_TRIM_OPERATOR_LEFT = "prune";
Blockly.Msg.TEXT_TRIM_OPERATOR_RIGHT = "cut off the spaces on the right";
Blockly.Msg.TEXT_TRIM_TOOLTIP = "Returns a copy of text with spaces, squandered.";
Blockly.Msg.TODAY = "Today";
Blockly.Msg.UNDO = "Undo";
Blockly.Msg.VARIABLES_DEFAULT_NAME = "item";
Blockly.Msg.VARIABLES_GET_CREATE_SET = "Create a block \"appropriate\" for %1";
// Blockly.Msg.VARIABLES_GET_HELPURL = "https://github.com/google/blockly/wiki/Variables#get"; // untranslated
Blockly.Msg.VARIABLES_GET_TOOLTIP = "Returns the value of this variable.";
Blockly.Msg.VARIABLES_SET = "appropriate %1 = %2";
Blockly.Msg.VARIABLES_SET_CREATE_GET = "Create a insert %1";
// Blockly.Msg.VARIABLES_SET_HELPURL = "https://github.com/google/blockly/wiki/Variables#set"; // untranslated
Blockly.Msg.VARIABLES_SET_TOOLTIP = "Assigns a variable value to the insert.";
Blockly.Msg.VARIABLE_ALREADY_EXISTS = "Name variable '%1' already exists.";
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

Blockly.Msg.ESP32_OPEN = "Enable";
Blockly.Msg.ESP32_CLOSE = "Close";

Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_GRAYSCALE = "Shades of gray";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_RAINBOW = "Rainbow";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_NEGATE = "Digital reverse";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_INVERT = "Flip Black & White";

Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_DESCARTES_LINPOLAR = "Linear polar";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_DESCARTES_LOGPOLAR = "Logarithmic";

Blockly.Msg.ESP32_AI_SENSOR_PATTERN_GRAYSCALE = "Shades of gray";
Blockly.Msg.ESP32_AI_SENSOR_PATTERN_COLOR = "Colour";

Blockly.Msg.ESP32_AI_SENSOR_ENABLE_START = "Start the hegap";
Blockly.Msg.ESP32_AI_SENSOR_ENABLE_STOP = "Stop the seizure";

Blockly.Msg.ESP32_AI_SENSOR_LEVEL_MI_H = "The mirror is horizontal";
Blockly.Msg.ESP32_AI_SENSOR_LEVEL_MI_V = "Slip vertically";

Blockly.Msg.ESP32_AI_SENSOR_SETS_CONTRAST = "Contrast";
Blockly.Msg.ESP32_AI_SENSOR_SETS_BRIGHTNESS = "Brightness";
Blockly.Msg.ESP32_AI_SENSOR_SETS_SATURATION = "Saturation";

Blockly.Msg.ESP32_AI2_FACE_YOLO = "Facial recognition";
Blockly.Msg.ESP32_AI2_CLASS_20_YOLO = "20 Class identification";
Blockly.Msg.ESP32_AI2_MNIST_NET = "Identification of the number";

Blockly.Msg.ESP32_AI2_PHOTOGRAPH_FACE_YOLO = "Face";
Blockly.Msg.ESP32_AI2_PHOTOGRAPH_CLASS_20_YOLO = "20 Category";

Blockly.Msg.ESP32_AI_TRACE_COLOR_RECTANGLE = "rectangle";
Blockly.Msg.ESP32_AI_TRACE_COLOR_CROSS = "Cross";

/*文本- 开始 */
Blockly.Msg.TEXT_APPEND_TEXT_HELPURL = "";
Blockly.Msg.TEXT_APPEND_TEXT_TOOLTIP = "";
Blockly.Msg.TEXT_APPEND_TEXT_MESSAGE0 = "%1 add %2";

/*文本 - 结束 */

Blockly.Msg.CHINA_CITY_MESSAGE0 = "%1 %2";
Blockly.Msg.CHINA_CITY_TOWN_MESSAGE0 = "%1 %2 %3 Back up %4";
Blockly.Msg.CHINA_CITY_CNNAME = "Abbreviations";
Blockly.Msg.CHINA_CITY_PINYIN = "Orthographical";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_LANGUAGE_1 = "Loans from China";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_LANGUAGE_2 = "Chinese";

Blockly.Msg.ESP32_SENIVERSE_CITY_WEATHER_HELPURL = "";
Blockly.Msg.ESP32_SENIVERSE_CITY_WEATHER_TOOLTIP = "";
Blockly.Msg.ESP32_SENIVERSE_CITY_WEATHER_MESSAGE0 =
    "Seniverse %1 data %2 place %3 key API %4 %5 tongue %6 %7 temperature-unit %8";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_API_1 = "Weather facts";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_API_2 = "3 Weather forecast";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_API_3 = "6 Life indicators";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_UNIT_1 = "Degree Celsius";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_UNIT_2 = "Ferrenheit";

Blockly.Msg.ESP32_DEFINE_SENIVERSE_WEATHER_HELPURL = "";
Blockly.Msg.ESP32_DEFINE_SENIVERSE_WEATHER_TOOLTIP = "";
Blockly.Msg.ESP32_DEFINE_SENIVERSE_WEATHER_MESSAGE0 = "Setup %1 equals %2";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO_TOOLTIP = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO_MESSAGE0 = "%1 [ Seniverse ] Common fields %2";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO1_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO1_TOOLTIP = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO1_MESSAGE0 = "%1 [ Seniverse ] Weather facts %2";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO2_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO2_TOOLTIP =
    "Wind angle, range 0~360\nWind speed, kilometre/h (unit = c), miles/h(unit = f)";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO2_MESSAGE0 = "%1 [ Seniverse ] 3 Weather forecast %2 for %3";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO3_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO3_TOOLTIP = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO3_MESSAGE0 = "%1 [ Seniverse ] 6 Life indicators %2";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_city_name = "Name of town";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_city_id = "City ID";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_country = "Country code";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_path = "Administrative attribution";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_timezone = "Time zone";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_timezone_offset = "UTC Offset";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_last_update_date = "Data update date";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_last_update = "Time for updating data";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_object = "Original Dictionary Object";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_text = "Weather phenomena";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_code = "Weather code";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_temperature = "Temperature";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_today = "Today";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_tomorrow = "Tomorrow";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_the_day_after_tomorrow = "The day after tomorrow";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_date = "Date";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_text_day = "Daytime weather events";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_code_day = "Daytime weather code";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_text_night = "Night weather is a phenomenon";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_code_night = "Night weather code";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_high = "Highest temperature on the day.";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_low = "Minimum temperature of the day";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_direction = "Wind direction";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_direction_degree = "Wind angle";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_speed = "Fan speed";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_scale = "Wind energy levels";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_car_washing = "Car wash index";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_dressing = "Clothing index";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_flu = "Cold Index";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_sport = "Sports index";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_travel = "Tourism Index";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_uv = "UV index";

/*
Blockly.Msg.ESP32_SENIVERSE_WEATHER_CODE = '天气现象代码';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEMP_C = '气温（摄氏度）';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEMP_F = '气温（华氏度）';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEXT_ZHS = '天气现象文字';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEXT_ZHT = '天氣現象文字';*/

Blockly.Msg.ESP32_RED = "red";
Blockly.Msg.ESP32_GREEN = "green";
Blockly.Msg.ESP32_BLUE = "blue-colored";

Blockly.Msg.MIDI_PIANO = "Royalty"; //ACOUSTIC GRAND PIANO
Blockly.Msg.MIDI_BRIGHTACOUSTICPIANO = "Bright piano";
Blockly.Msg.MIDI_ELECTRICGRANDPIANO = "piano";
Blockly.Msg.MIDI_HARPSICHORD = "Harpsichord";
Blockly.Msg.MIDI_CELESTA = "celesta";
Blockly.Msg.MIDI_GLOCKENSPIEL = "pellet";
Blockly.Msg.MIDI_MUSICALBOX = "Music box";
Blockly.Msg.MIDI_MARIMBA = "Marimba";
Blockly.Msg.MIDI_XYLOPHONE = "xylophone";
Blockly.Msg.MIDI_TUBULARBELL = "tubular";
Blockly.Msg.MIDI_DULCIMER = "Cymbals";
Blockly.Msg.MIDI_VIBRAPHONE = "vibraphone"; //VIBRAPHONE
Blockly.Msg.MIDI_ORGAN = "Authority"; //DRAWBAR ORGAN
Blockly.Msg.MIDI_ACOUSTIC_GUITAR = "Acoustic guitar"; //ACOUSTIC GUITAR
Blockly.Msg.MIDI_ELECTRIC_GUITAR = "Electric guitar"; //ELECTRIC GUITAR
Blockly.Msg.MIDI_ACOUSTIC_BASS = "Acoustic bass"; //ACOUSTIC BASS
Blockly.Msg.MIDI_STRING_ENSEMBLE = "String ensemble"; //STRING ENSEMBLE
Blockly.Msg.MIDI_VIOLIN = "violin"; //VIOLIN
Blockly.Msg.MIDI_TRUMPET = "pipe"; //TRUMPET
Blockly.Msg.MIDI_SAX = "Saxophone"; //SAX
Blockly.Msg.MIDI_STEEL_DRUMS = "steel-drum"; //STEEL DRUMS
Blockly.Msg.MIDI_LEAD = "Synthesizer, tune"; //LEAD
Blockly.Msg.MIDI_PAD = "Synthesizer, background"; //PAD

Blockly.Msg.ESP32_PLUS_1 = "Add 1";
Blockly.Msg.ESP32_MINUS_1 = "Subtract 1";

Blockly.Msg.ESP32_LCD_OBJECT_HELPURL = "";
Blockly.Msg.ESP32_LCD_OBJECT_MESSAGE0 = "LCD1602 initialization";
Blockly.Msg.ESP32_LCD_OBJECT_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_PRINT_HELPURL = "";
Blockly.Msg.ESP32_LCD_PRINT_MESSAGE0 = "LCD1602 Display %1";
Blockly.Msg.ESP32_LCD_PRINT_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_HOME_HELPURL = "";
Blockly.Msg.ESP32_LCD_HOME_MESSAGE0 = "LCD1602 Courier, let’s get back to the first";
Blockly.Msg.ESP32_LCD_HOME_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_CURSOR_HELPURL = "";
Blockly.Msg.ESP32_LCD_CURSOR_MESSAGE0 = "LCD1602 Courier %1";
Blockly.Msg.ESP32_LCD_CURSOR_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_SET_CURSOR_HELPURL = "";
Blockly.Msg.ESP32_LCD_SET_CURSOR_MESSAGE0 = "LCD1602 Start point line %2 column %1";
Blockly.Msg.ESP32_LCD_SET_CURSOR_TOOLTIP = "Line off line 0 Start counting";

Blockly.Msg.ESP32_LCD_CLEAR_HELPURL = "";
Blockly.Msg.ESP32_LCD_CLEAR_MESSAGE0 = "Clear LCD1602";
Blockly.Msg.ESP32_LCD_CLEAR_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_CURSOR_BLINK = "Flash";
Blockly.Msg.ESP32_LCD_CURSOR_NO_BLINK = "Don’t blink";

Blockly.Msg.ESP32_LEFT_TO_RIGHT = "Left to right";
Blockly.Msg.ESP32_RIGHT_TO_LEFT = "Right left";

Blockly.Msg.ESP32_LCD_TEXT_DIRECTION_HELPURL = "";
Blockly.Msg.ESP32_LCD_TEXT_DIRECTION_MESSAGE0 = "LCD1602 Textual direction %1";
Blockly.Msg.ESP32_LCD_TEXT_DIRECTION_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_MOVE_HELPURL = "";
Blockly.Msg.ESP32_LCD_MOVE_MESSAGE0 = "LCD1602 ce %1 Scroll one";
Blockly.Msg.ESP32_LCD_MOVE_TOOLTIP = "";

Blockly.Msg.ESP32_IR_TRANS_HELPURL = "";
Blockly.Msg.ESP32_IR_TRANS_MESSAGE0 = "IR transmission One-byte string %1 tx Pin %2";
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
    "MQTT Network interaction of telecommunication elements %1 server %2 Port %3 AppId %4 Device %5 -- Arguing -- %6 ReportTopic %7 ControlTopic %8";
Blockly.Msg.MQTT_TENCENT_SETUP_TOOLTIP = "";

Blockly.Msg.MQTT_TENCENT_SETUPS_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient";
Blockly.Msg.MQTT_TENCENT_SETUPS_MESSAGE0 =
    "MQTT Network interaction of telecommunication elements %1 server %2 Port %3 AppId %4 Device %5 -- Arguing -- %6 ReportTopic %7 ControlTopic %8";
Blockly.Msg.MQTT_TENCENT_SETUPS_TOOLTIP = "";

Blockly.Msg.MQTT_SETUP_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_SETUP_MESSAGE0 = "MQTT-Easy IoT %1 server %2 Client ID %5 Iot_id %3 Iot_pwd %4";
Blockly.Msg.MQTT_SETUP_TOOLTIP = "";

Blockly.Msg.MQTT_CONNECT_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_CONNECT_MESSAGE0 = "Add MQTT";
Blockly.Msg.MQTT_CONNECT_TOOLTIP = "";

Blockly.Msg.MQTT_PUBLISH_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_PUBLISH_MESSAGE0 = "Release %1 topic %2";
Blockly.Msg.MQTT_PUBLISH_TOOLTIP = "";

Blockly.Msg.MQTT_REC_FROM_TOPIC_HELPURL =
    "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_REC_FROM_TOPIC_MESSAGE0 = "when receiving %1 receiver %2 h";
Blockly.Msg.MQTT_REC_FROM_TOPIC_TOOLTIP = "";

Blockly.Msg.MQTT_RECEIVE_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_RECEIVE_MESSAGE0 = "when receiving %1 receiver %2 h";
Blockly.Msg.MQTT_RECEIVE_TOOLTIP = "Parameter «Topics» accepts only variables";

Blockly.Msg.MQTT_WAIT_MSG_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_WAIT_MSG_MESSAGE0 = "MQTT Waiting for thematic communication as %1 Mode";
Blockly.Msg.MQTT_WAIT_MSG_TOOLTIP = "I suggest you run to \"Run again and again\"";

Blockly.Msg.MQTT_DISCONNECT_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_DISCONNECT_MESSAGE0 = "Remove MQTT";
Blockly.Msg.MQTT_DISCONNECT_TOOLTIP = "";

Blockly.Msg.MQTT_LAST_WILL_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient.set_last_will";
Blockly.Msg.MQTT_LAST_WILL_MESSAGE0 = "Settings MQTT topic %2 Offline message %1";
Blockly.Msg.MQTT_LAST_WILL_TOOLTIP = "Set up MQTT last-minute. It should be called before connecting().";

Blockly.Msg.MQTT_LAST_WILL_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient.set_last_will";
Blockly.Msg.MQTT_LAST_WILL_MESSAGE0 = "Settings MQTT topic %2 Offline message %1";
Blockly.Msg.MQTT_LAST_WILL_TOOLTIP = "Set up MQTT last-minute. It should be called before connecting().";

Blockly.Msg.ESP32_IR_RECV_HELPURL = "";
Blockly.Msg.ESP32_IR_RECV_MESSAGE0 = "Infrared reception Total rx Pin %1";
Blockly.Msg.ESP32_IR_RECV_TOOLTIP = "The first reception is always empty.";

/*掌控板 - 扩展 - 结束 */

Blockly.Msg.wulinkpython_bme280_hum_tem_pre_MESSAGE0 = "%1";
Blockly.Msg.wulinkpython_bme280_hum_tem_pre_TOOLTIP = "Papa, temperature, centigrade, humidity, %";

Blockly.Msg.LIST_FIRST_INDEX_HELPURL = "";
Blockly.Msg.LIST_FIRST_INDEX_MESSAGE0 = "Element %1 In the list %2 %3 Location of appearance";
Blockly.Msg.LIST_FIRST_INDEX_TOOLTIP = "";

Blockly.Msg.FIRST = "First time";
Blockly.Msg.LAST = "Last time";

Blockly.Msg.ESP32_USOCKET_BLOCK = "Lockdown";
Blockly.Msg.ESP32_USOCKET_UNBLOCK = "non-blocking";

Blockly.Msg.ESP32_USOCKET_SETSOCKOPT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket";
Blockly.Msg.ESP32_USOCKET_SETSOCKOPT_MESSAGE0 = "setting socket %1 Address %2 Type %3";
Blockly.Msg.ESP32_USOCKET_SETSOCKOPT_TOOLTIP =
    "Set the value for the selected patch. The required symbol constant is determined in the packet module (SO_* ot.ed.). This value can be an integer or byte object for the buffer zone.";

Blockly.Msg.ESP32_USOCKET_READLINE_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.accept";
Blockly.Msg.ESP32_USOCKET_READLINE_MESSAGE0 = "Socket %1 Get a string of data, End of line break and return to data recipient";
Blockly.Msg.ESP32_USOCKET_READLINE_TOOLTIP = " Get a string of data, end of the line to break and return to the recipient";

Blockly.Msg.ESP32_USOCKET_SETBLOCKING_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.setblocking";
Blockly.Msg.ESP32_USOCKET_SETBLOCKING_MESSAGE0 = "Setup socket %1 equals %2 Mode";
Blockly.Msg.ESP32_USOCKET_SETBLOCKING_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_READ_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.read";
Blockly.Msg.ESP32_USOCKET_READ_MESSAGE0 = "Isa socket %1 Read %2 Bytes and return objects";
Blockly.Msg.ESP32_USOCKET_READ_TOOLTIP = "If the amount of reading is not indicated, run in the same mode, how socket.readall()";

Blockly.Msg.ESP32_ESC_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.setblocking";
Blockly.Msg.ESP32_ESC_MESSAGE0 = "Setup socket %1 equals %2 Mode";
Blockly.Msg.ESP32_ESC_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_SETTIMEOUT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.settimeout";
Blockly.Msg.ESP32_USOCKET_SETTIMEOUT_MESSAGE0 = "Socket %1 Set time-out %2 s";
Blockly.Msg.ESP32_USOCKET_SETTIMEOUT_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_SENDALL_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.send";
Blockly.Msg.ESP32_USOCKET_SENDALL_MESSAGE0 = "Socket %1 Send sequentially %2 and returns sent bytes";
Blockly.Msg.ESP32_USOCKET_SENDALL_TOOLTIP =
    "Sends all data to the patch. The patch must be connected to the remote patch. Unlike sending() method, It will attempt to send all data through consecutive blocks of data.";

Blockly.Msg.ESP32_USOCKET_SENDS_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.send";
Blockly.Msg.ESP32_USOCKET_SENDS_MESSAGE0 = "Socket %1 Send %2 and returns sent bytes";
Blockly.Msg.ESP32_USOCKET_SENDS_TOOLTIP =
    "Sends data to the patch. The patch must be connected to the remote patch. Returns the number of bytes sent, which may be less than the length of the data (\"shorthand\").";

Blockly.Msg.ESP32_USOCKET_SEND_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.send";
Blockly.Msg.ESP32_USOCKET_SEND_MESSAGE0 = "Socket %1 Send %2 and returns sent bytes";
Blockly.Msg.ESP32_USOCKET_SEND_TOOLTIP =
    "Send data to the socket. The socket must be connected to a remote socket. Returns number of bytes sent, which may be smaller than the length of data (“short write”).";

Blockly.Msg.ESP32_USOCKET_SENDTO_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.sendto";
Blockly.Msg.ESP32_USOCKET_SENDTO_MESSAGE0 = "socket %1 Send %2 at address %3";
Blockly.Msg.ESP32_USOCKET_SENDTO_TOOLTIP =
    "Send data to the socket. The socket should not be connected to a remote socket, since the destination socket is specified by address.";

Blockly.Msg.ESP32_USOCKET_RECV_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.recv";
Blockly.Msg.ESP32_USOCKET_RECV_MESSAGE0 = "Socket %1 Receive and return the received data objects Maximum amount of data %2";
Blockly.Msg.ESP32_USOCKET_RECV_TOOLTIP = "";

Blockly.Msg.ESP32_TEXT_ESC_HELPURL = "";
Blockly.Msg.ESP32_TEXT_ESC_MESSAGE0 = "Text transliterating symbols %1";
Blockly.Msg.ESP32_TEXT_ESC_TOOLTIP = "Text transliterating symbols";

Blockly.Msg.ESP32_USOCKET_RECVFROM_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.recvfrom";
Blockly.Msg.ESP32_USOCKET_RECVFROM_MESSAGE0 = "Socket %1 Received and returned the received metagroup data Maximum amount of data %2";
Blockly.Msg.ESP32_USOCKET_RECVFROM_TOOLTIP = "Metagroup format (byte, address)";

Blockly.Msg.ESP32_USOCKET_CONNECT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.connect";
Blockly.Msg.ESP32_USOCKET_CONNECT_MESSAGE0 = "socket %1 Add host %2 Port %3";
Blockly.Msg.ESP32_USOCKET_CONNECT_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_GETADDRINFO_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.getaddrinfo";
Blockly.Msg.ESP32_USOCKET_GETADDRINFO_MESSAGE0 = "Disassemble host %1 Port %2 And back and forth ip";
Blockly.Msg.ESP32_USOCKET_GETADDRINFO_TOOLTIP = "Networking requirements";

Blockly.Msg.ESP32_USOCKET_ACCEPT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.accept";
Blockly.Msg.ESP32_USOCKET_ACCEPT_MESSAGE0 = "Socket %1 Receive a connection and return request socket Motorcade";
Blockly.Msg.ESP32_USOCKET_ACCEPT_TOOLTIP =
    "Gets a connection request. Socket must provide an address and listen to the connection, return (conn, address).\ncon: socket-built, which can be used to receive and send messages\nAddress: client, server-connected";

Blockly.Msg.ESP32_USOCKET_LISTEN_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.listen";
Blockly.Msg.ESP32_USOCKET_LISTEN_MESSAGE0 = "Listen socket %1 backlog Number %2";
Blockly.Msg.ESP32_USOCKET_LISTEN_TOOLTIP = "Reserve: The maximum number of receivers is not less than 0, unless stated, reasonableness is not fulfilled.";

Blockly.Msg.ESP32_USOCKET_BIND_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.bind";
Blockly.Msg.ESP32_USOCKET_BIND_MESSAGE0 = "Socket %1 _Other organizers %2 Port %3";
Blockly.Msg.ESP32_USOCKET_BIND_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_CLOSE_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.close";
Blockly.Msg.ESP32_USOCKET_CLOSE_MESSAGE0 = "socket %1 Close";
Blockly.Msg.ESP32_USOCKET_CLOSE_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_INIT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket";
Blockly.Msg.ESP32_USOCKET_INIT_MESSAGE0 = "create socket %1 Address %2 Type %3";
Blockly.Msg.ESP32_USOCKET_INIT_TOOLTIP =
    "AF_INET:=2 — TCP/IP – IPv4\nAF_INET6:=10 — TCP/IP – IPv6\nSOCK_STREAM:=1 — TCP flow\nSOCK_DGRAM:=2 — UDP Presentation of data\nSOCK_RAW:=3 — Original Socket\nSO_REUSEADDR: =4 — reusable\n";

Blockly.Msg.ESP32_GET_POST_HELPURL = "";
Blockly.Msg.ESP32_GET_POST_MESSAGE0 = "%1 URL request %2 field %3";
//Blockly.Msg.ESP32_GET_POST_TOOLTIP = '*data*（可选）在请求正文中发送的字典或元组列表[（键，值）]（将是表单编码的），字节或类文件对象。\n*json*（可选）在请求正文中发送的json数据。\n*headers*（可选）要与请求一起发送的HTTP标头字典。';
Blockly.Msg.ESP32_GET_POST_TOOLTIP = "";

Blockly.Msg.ESP32_UREQUESTS_GET_POST_HELPURL = "";
Blockly.Msg.ESP32_UREQUESTS_GET_POST_TOOLTIP = "";
Blockly.Msg.ESP32_UREQUESTS_GET_POST_MESSAGE0 = "%1 URL request %2 field %3";

Blockly.Msg.ESP32_UREQUESTS_POST_FILE_HELPURL = "";
Blockly.Msg.ESP32_UREQUESTS_POST_FILE_TOOLTIP = "";
Blockly.Msg.ESP32_UREQUESTS_POST_FILE_MESSAGE0 = "Post Submission of documents %1 URL request %2 fileway %3 Mime Type %4 Attach fields %5";

Blockly.Msg.ESP32_RESPONSE_HELPURL = "";
Blockly.Msg.ESP32_RESPONSE_MESSAGE0 = "Contents of the response Form %1";
Blockly.Msg.ESP32_RESPONSE_TOOLTIP = "";

Blockly.Msg.STRING = "String";
Blockly.Msg._BYTE = "binary";
Blockly.Msg.BYTES = "Byte";
Blockly.Msg.TEXT = "Text";

Blockly.Msg.ESP32_RESPONSE_ATTRIBUTE_HELPURL = "";
Blockly.Msg.ESP32_RESPONSE_ATTRIBUTE_MESSAGE0 = "response %1";
Blockly.Msg.ESP32_RESPONSE_ATTRIBUTE_TOOLTIP = "";

Blockly.Msg.ESP32_SETS_PIN_MODE_HELPURL = "";
Blockly.Msg.ESP32_SETS_PIN_MODE_TOOLTIP = "Right-button assistance, cm. pin GPIO statement";
Blockly.Msg.ESP32_SETS_PIN_MODE_MESSAGE0 = "Configure pin %1 Function %2 load-ability %3";
Blockly.Msg.ESP32_SETS_PIN_MODE_MESSAGE1 = "Configure pin %1 Function %2 Mode %3";

Blockly.Msg.ESP32_SET_PIN_IN = "Input";
Blockly.Msg.ESP32_SET_PIN_PUSH_PULL_OUT = "Push-pull output";
Blockly.Msg.ESP32_SET_PIN_LEAKY_OUT = "Open drain";
Blockly.Msg.ESP32_SET_PIN_PWM = "PWM";
Blockly.Msg.ESP32_SET_PIN_ANALOG = "analog";

Blockly.Msg.ESP32_SET_PIN_NO_PULL = "No lifts";
Blockly.Msg.ESP32_SET_PIN_DOWN_PULL = "Pull-down";
Blockly.Msg.ESP32_SET_PIN_UP_PULL = "Pull-up";

Blockly.Msg.ESP32_SET_PIN_DRIVE_NONE = "No";
Blockly.Msg.ESP32_SET_PIN_DRIVE_5MA = "5mA";
Blockly.Msg.ESP32_SET_PIN_DRIVE_10MA = "10mA";
Blockly.Msg.ESP32_SET_PIN_DRIVE_20MA = "20mA";
Blockly.Msg.ESP32_SET_PIN_DRIVE_40MA = "40mA";

Blockly.Msg.ESP32_LOCK_OBJECT_ACQUIRE_LOCK_HELPURL = "";
Blockly.Msg.ESP32_LOCK_OBJECT_ACQUIRE_LOCK_MESSAGE0 = "Thread Lock Object (linkless) %1 Request Lock";
Blockly.Msg.ESP32_LOCK_OBJECT_ACQUIRE_LOCK_TOOLTIP = "";

Blockly.Msg.ESP32_START_NEW_THREAD_HELPURL = "";
Blockly.Msg.ESP32_START_NEW_THREAD_MESSAGE0 = "Subprogramme %1";
Blockly.Msg.ESP32_START_NEW_THREAD_TOOLTIP = "";

Blockly.Msg.ESP32_UART_INIT_HELPURL = "";
Blockly.Msg.ESP32_UART_INIT_MESSAGE0 = "UART %4 Initialization Speed, baud %1 tx %2 rx %3";
Blockly.Msg.ESP32_UART_INIT_MESSAGE1 =
    "UART %4 Initialization Speed, baud %1 tx %2 rx %3 Data bits %5 parity-bit %6 Stop bits %7 Timeout (ms) %8";
Blockly.Msg.ESP32_UART_INIT_TOOLTIP =
    "mPython supportive 3 group UART.0 for REPL, leave out 1-2 group UART. All conclusions GPIO can be used as UART entrance RX, except P2, P3, P4, P10 only as an entrance, and all the other pins Gpio used as a conclusion TX theoretically.";

Blockly.Msg.ESP32_UART_DEINIT_HELPURL = "";
Blockly.Msg.ESP32_UART_DEINIT_MESSAGE0 = "Close UART %1";
Blockly.Msg.ESP32_UART_DEINIT_TOOLTIP = "Close UART tire";

Blockly.Msg.ESP32_UART_WRITE_STR_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_STR_MESSAGE0 = "UART %1 Writing of text %2 %3";
Blockly.Msg.ESP32_UART_WRITE_STR_TOOLTIP = "Write a message on the bus.\nReturns value: bytes, time-out.";

Blockly.Msg.ESP32_UART_WRITE_HEX_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_HEX_MESSAGE0 = "UART %1 Send 16 _Other organizers %2 %3";
Blockly.Msg.ESP32_UART_WRITE_HEX_TOOLTIP = "";

Blockly.Msg.ESP32_UART_HAS_DATA_HELPURL = "";
Blockly.Msg.ESP32_UART_HAS_DATA_MESSAGE0 = "UART %1 Readable data?";
Blockly.Msg.ESP32_UART_HAS_DATA_TOOLTIP =
    "Returns the whole number, to calculate the number of symbols, readable.\nIf the characters are not available, He’ll be back 0, If there are characters, returns a positive number.\nThis way of returning 1 Even if there is more than one readable symbol.";

Blockly.Msg.ESP32_UART_READLINE_HELPURL = "";
Blockly.Msg.ESP32_UART_READLINE_MESSAGE0 = "UART %1 Read the data line";
Blockly.Msg.ESP32_UART_READLINE_TOOLTIP = "Reading a line, line-breaking.\nReturn of value: read the lines or not take time out.";

Blockly.Msg.ESP32_UART_READ_HELPURL = "";
Blockly.Msg.ESP32_UART_READ_MESSAGE0 = "UART %1 read";
Blockly.Msg.ESP32_UART_READ_TOOLTIP = "Read as much data as possible UART\nReturns values: bytelist, byte-reading. If you read overtime, return Noone.";

Blockly.Msg.ESP32_UART_READ_BYTES_HELPURL = "";
Blockly.Msg.ESP32_UART_READ_BYTES_MESSAGE0 = "UART %1 Read bytes";
Blockly.Msg.ESP32_UART_READ_BYTES_TOOLTIP =
    "Read as much data as possible UART\nReturns values: bytelist, byte-reading. If you read overtime, return Noone.";

Blockly.Msg.ESP32_UART_READ_LENGTH_HELPURL = "";
Blockly.Msg.ESP32_UART_READ_LENGTH_MESSAGE0 = "UART %1 read the length %2";
Blockly.Msg.ESP32_UART_READ_LENGTH_TOOLTIP =
    "Read the specified byte lengths\nReturns values: bytelist, byte-reading. If you read overtime, return Noone.";

Blockly.Msg.ESP32_UART_READ_BYTES_LENGTH_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#AcSwo";
Blockly.Msg.ESP32_UART_READ_BYTES_LENGTH_MESSAGE0 = "UART %1 Read bytes Length %2";
Blockly.Msg.ESP32_UART_READ_BYTES_LENGTH_TOOLTIP =
    "Read the specified byte lengths\nReturns values: bytelist, byte-reading. If you read overtime, return Noone.";

Blockly.Msg.ESP32_UART_WRITE_BYTE_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_BYTE_MESSAGE0 = "UART %1 Write bytes %2";
Blockly.Msg.ESP32_UART_WRITE_BYTE_TOOLTIP =
    "Value 0~255 whole-number\nWrites bytes on the bus.\nReturns value: bytes, time-out.";

Blockly.Msg.ESP32_UART_WRITE_BYTES_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_BYTES_MESSAGE0 = "UART %1 Writing byte arrays %2";
Blockly.Msg.ESP32_UART_WRITE_BYTES_TOOLTIP = "Writes byte arrays on the bus.\nReturns value: bytes, time-out.";

Blockly.Msg.ESP32_BAUDRATE_HELPURL = "";
Blockly.Msg.ESP32_BAUDRATE_MESSAGE0 = "%1";
Blockly.Msg.ESP32_BAUDRATE_TOOLTIP = "";

Blockly.Msg.ESP32_HIGH_LOW_HELPURL = "";
Blockly.Msg.ESP32_HIGH_LOW_MESSAGE0 = "%1";
Blockly.Msg.ESP32_HIGH_LOW_TOOLTIP = "";

Blockly.Msg.ESP32_TEN_CONVERT_TO_HELPURL = "";
Blockly.Msg.ESP32_TEN_CONVERT_TO_MESSAGE0 = "10 base-piece %1 transform %2 String";
Blockly.Msg.ESP32_TEN_CONVERT_TO_TOOLTIP = "";

Blockly.Msg.ESP32_BIN = "binary";
Blockly.Msg.ESP32_OCT = "octagonal";
Blockly.Msg.ESP32_HEX = "Hexadecimal";

Blockly.Msg.ESP32_CONVERT_TO_TEN_HELPURL = "";
Blockly.Msg.ESP32_CONVERT_TO_TEN_MESSAGE0 = "%1 String %2 in 10 base-piece";
Blockly.Msg.ESP32_CONVERT_TO_TEN_TOOLTIP = "";

Blockly.Msg.ESP32_TEN_CONVERTED_TO_BYTES_HELPURL = "";
Blockly.Msg.ESP32_TEN_CONVERTED_TO_BYTES_MESSAGE0 = "10 base-piece %2 in %1 Byte";
Blockly.Msg.ESP32_TEN_CONVERTED_TO_BYTES_TOOLTIP = "";

Blockly.Msg.ESP32_INT_TO_CHR_HELPURL = "";
Blockly.Msg.ESP32_INT_TO_CHR_MESSAGE0 = "wholesome %1 in ASCII character";
Blockly.Msg.ESP32_INT_TO_CHR_TOOLTIP = "ASCII — computer-system, Latin-based, which is used mainly to display modern English and other Western European languages.";

Blockly.Msg.ESP32_CHR_TO_INT_HELPURL = "";
Blockly.Msg.ESP32_CHR_TO_INT_MESSAGE0 = "ASCII character %1 whole-type";
Blockly.Msg.ESP32_CHR_TO_INT_TOOLTIP = "ASCII — It’s a computer coding system, Latin-based, which is used mainly to display modern English and other Western European languages.";

Blockly.Msg.ESP32_STR_TO_HEX_HELPURL = "";
Blockly.Msg.ESP32_STR_TO_HEX_MESSAGE0 = "String %1 at Hexadecimal Byte";
Blockly.Msg.ESP32_STR_TO_HEX_TOOLTIP = "The result contains two hexadecimal numbers through a space.";

Blockly.Msg.ESP32_HEX_TO_BIN_STR_HELPURL = "";
Blockly.Msg.ESP32_HEX_TO_BIN_STR_MESSAGE0 = "Sixtieth line %1 binary";
Blockly.Msg.ESP32_HEX_TO_BIN_STR_TOOLTIP = "";

Blockly.Msg.ESP32_DATA_TO_BASE64_HELPURL = "";
Blockly.Msg.ESP32_DATA_TO_BASE64_MESSAGE0 = "%1 how base64 Encoding format Return of bytes of objects";
Blockly.Msg.ESP32_DATA_TO_BASE64_TOOLTIP = "Base64 codes from binary to symbol";

Blockly.Msg.ESP32_BASE64_TO_DATA_HELPURL = "";
Blockly.Msg.ESP32_BASE64_TO_DATA_MESSAGE0 = "Decode base64 Data %1 Return of object bytes";
Blockly.Msg.ESP32_BASE64_TO_DATA_TOOLTIP = "Base64 codes from binary to symbol";

Blockly.Msg.ESP32_UJSON_DUMPS_HELPURL = "";
Blockly.Msg.ESP32_UJSON_DUMPS_MESSAGE0 = "%1 in json String";
Blockly.Msg.ESP32_UJSON_DUMPS_TOOLTIP =
    "Key to format JSON should be, The value may be a valid data type JSon (row, number, facility, strata, scholastic)";

Blockly.Msg.ESP32_UJSON_LOADS_HELPURL = "";
Blockly.Msg.ESP32_UJSON_LOADS_MESSAGE0 = "Disassemble json String %1 Returning object";
Blockly.Msg.ESP32_UJSON_LOADS_TOOLTIP =
    "Key to format JSON should be, The value may be a valid data type JSon (row, number, facility, strata, scholastic)";

Blockly.Msg.ESP32_CUSTOM_CODE_HELPURL = "";
Blockly.Msg.ESP32_CUSTOM_CODE_TOOLTIP = "";
Blockly.Msg.ESP32_CUSTOM_CODE_MESSAGE0 = "%1 Custom code %2 %3";
Blockly.Msg.ESP32_CUSTOM_TYPE_IMPORT = "top-up";
Blockly.Msg.ESP32_CUSTOM_TYPE_NORMAL = "common";

/* 掌控板_物联网 */
Blockly.Msg.ESP32_BLYNK_TERMINAL_WIDGET_VPIN_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_TERMINAL_WIDGET_VPIN_MESSAGE0 = "Terminal Blynk, virtualization V %1";
Blockly.Msg.ESP32_BLYNK_TERMINAL_WIDGET_VPIN_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_SYNC_VIRTUAL_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SYNC_VIRTUAL_MESSAGE0 = "Synchronize withdrawal V %1";
Blockly.Msg.ESP32_BLYNK_SYNC_VIRTUAL_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_ON_DISCONNECTED_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_ON_DISCONNECTED_MESSAGE0 = "When disconnected Blynk";
Blockly.Msg.ESP32_BLYNK_ON_DISCONNECTED_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_ON_CONNECTED_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_ON_CONNECTED_MESSAGE0 = "When connected Blynk";
Blockly.Msg.ESP32_BLYNK_ON_CONNECTED_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNKTIMER_RUN_HELPURL = "";
Blockly.Msg.ESP32_BLYNKTIMER_RUN_MESSAGE0 = "Processing timers Blynk";
Blockly.Msg.ESP32_BLYNKTIMER_RUN_TOOLTIP = "It is recommended to call in an infinite cycle.";

Blockly.Msg.ESP32_BLYNK_GET_TIMERS_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_GET_TIMERS_MESSAGE0 = "Available timers Blynk";
Blockly.Msg.ESP32_BLYNK_GET_TIMERS_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_STOP_TIMERS_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_STOP_TIMERS_MESSAGE0 = "Stop the timer Blynk %1";
Blockly.Msg.ESP32_BLYNK_STOP_TIMERS_TOOLTIP =
    "Timers are automatically numbered from top to bottom from 0 passless. Parameter no_timers_err=False Disables the exception when all timers stop.";

Blockly.Msg.ESP32_UART_INPUT_HELPURL = "";
Blockly.Msg.ESP32_UART_INPUT_MESSAGE0 = "Bring a text from the series Statement of the case %1";
Blockly.Msg.ESP32_UART_INPUT_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_SET_PROPERTY_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SET_PROPERTY_MESSAGE0 = "For virtual output, set the property %1 value %2";
Blockly.Msg.ESP32_BLYNK_SET_PROPERTY_TOOLTIP =
    "Use it inside the event read or write. The output number is determined by the event.";

Blockly.Msg.ESP32_BLYNK_EMAIL_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_EMAIL_MESSAGE0 = "Sending mail to pre-installed mailboxes %1 topic %2 Text %3";
Blockly.Msg.ESP32_BLYNK_EMAIL_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_RUN_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_RUN_MESSAGE0 = "Processing events Blynk";
Blockly.Msg.ESP32_BLYNK_RUN_TOOLTIP = "It is recommended to call in an infinite cycle.";

Blockly.Msg.ESP32_BLYNK_APP_NOTIFY_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_APP_NOTIFY_MESSAGE0 = "Blynk APP Show notifications %1";
Blockly.Msg.ESP32_BLYNK_APP_NOTIFY_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNKTIMER_HELPURL = "";
Blockly.Msg.ESP32_BLYNKTIMER_MESSAGE0 = "Timer Blynk %1 %2 period %3 s";
Blockly.Msg.ESP32_BLYNKTIMER_TOOLTIP =
    "Timers are automatically numbered from top to bottom from 0 passless. Parameter no_timers_err=False Disables the exception when all timers stop.";

Blockly.Msg.ESP32_BLYNK_SENSOR_DATA_TO_APP_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SENSOR_DATA_TO_APP_MESSAGE0 = "transmit %1 to Blynk APP virtualization V %2";
Blockly.Msg.ESP32_BLYNK_SENSOR_DATA_TO_APP_TOOLTIP = "Virtual conclusions V0–V255";

Blockly.Msg.ESP32_BLYNK_SETUP_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SETUP_MESSAGE0 = "Setup Blynk %1 server %2 port %3 authorization %4";
Blockly.Msg.ESP32_BLYNK_SETUP_TOOLTIP =
    "The servers can be filled in on blynk-cloud.com (network) or blyn k.mpython.cn (internal)\nPort by default 8080\nPort port APP mobile phones: 9443";

Blockly.Msg.ESP32_BLYNK_APP_DATA_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_APP_DATA_MESSAGE0 = "When Blynk APP Virtual withdrawal accepted V %1 value %2";
Blockly.Msg.ESP32_BLYNK_APP_DATA_TOOLTIP = "Virtual conclusions V0–V255";

Blockly.Msg.ESP32_ONENET_DISCONNECT_MESSAGE0 = "OneNET Remove";
Blockly.Msg.ESP32_ONENET_DISCONNECT_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_DISCONNECT_HELPURL = "";

Blockly.Msg.ESP32_ONENET_RECV_MESSAGE0 = "When receiving a communication %1 from OneNET";
Blockly.Msg.ESP32_ONENET_RECV_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_RECV_HELPURL = "";
Blockly.Msg.ESP32_ONENET_RECV_MSG_MESSAGE0 = "When OneNET I have a message. %1 h";
Blockly.Msg.ESP32_ONENET_RECV_MSG_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_RECV_MSG_HELPURL = "";

Blockly.Msg.ESP32_ONENET_PUB_VALUE_MESSAGE0 = "ce OneNET transmit the data stream Name %1 Value %2";
Blockly.Msg.ESP32_ONENET_PUB_VALUE_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_PUB_VALUE_HELPURL = "";
Blockly.Msg.ESP32_ONENET_PUB_DICT_MESSAGE0 = "ce OneNET stream %1";
Blockly.Msg.ESP32_ONENET_PUB_DICT_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_PUB_DICT_HELPURL = "";

Blockly.Msg.ESP32_ONENET_PUB_VALUE2_MESSAGE0 = "to the mini-application transfer the data stream Name %1 Value %2";
Blockly.Msg.ESP32_ONENET_PUB_VALUE2_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_PUB_VALUE2_HELPURL = "";

Blockly.Msg.INT_TO_CHR_HELPURL = "";
Blockly.Msg.INT_TO_CHR_MESSAGE0 = "Integer number %1 in ASCII character";
Blockly.Msg.INT_TO_CHR_TOOLTIP = "";

Blockly.Msg.ESP32_ONENET_ACCEPT_MESSAGE = "Message received";
Blockly.Msg.ESP32_ONENET = "OneNET setting";
Blockly.Msg.ESP32_ONENET_WECHAT_APP = "Settings Applet";
Blockly.Msg.ESP32_ONENET_OPTION_BOARDS = "Not necessarily mPython";
Blockly.Msg.ESP32_ONENET_TITLE = "OneNET";
Blockly.Msg.ESP32_SERVER = "server";
Blockly.Msg.ESP32_DEVICE_ID = "Equipment ID";
Blockly.Msg.ESP32_PRODUCT_ID = "Products ID";
Blockly.Msg.ESP32_API_KEY = "Products APIKey";
Blockly.Msg.ESP32_ONENET_CALLBACK = "Processor";
Blockly.Msg.ESP32_TOPIC = "topic";
Blockly.Msg.ESP32_ONENET_CALLBACK_TITLE = "OneNET Processor";

Blockly.Msg.ESP32_ONENET_OPTION_BOARDS_HELPURL = "";
Blockly.Msg.ESP32_ONENET_OPTION_BOARDS_MESSAGE0 = "Mini-app Select Control Board %1";
Blockly.Msg.ESP32_ONENET_OPTION_BOARDS_TOOLTIP = "";

Blockly.Msg.ESP32_HCSR04_DISTANCE_HELPURL = "https://mpython-lib.readthedocs.io/zh/master/hcsr04/index.html#hcsr04";
Blockly.Msg.ESP32_HCSR04_DISTANCE_MESSAGE0 = "%1 hcsr04 Ultrasonic distance Unit of measurement %2";
Blockly.Msg.ESP32_HCSR04_DISTANCE_TOOLTIP = "";

Blockly.Msg.ESP32_HCSR04_DISTANCE_MM_HELPURL = "https://mpython-lib.readthedocs.io/zh/master/hcsr04/index.html#hcsr04";
Blockly.Msg.ESP32_HCSR04_DISTANCE_MM_MESSAGE0 = "%1 hcsr04 Ultrasound (mm)";
Blockly.Msg.ESP32_HCSR04_DISTANCE_MM_TOOLTIP = "";

Blockly.Msg.ESP32_HCSR04_OBJ_HELPURL = "https://mpython-lib.readthedocs.io/zh/master/hcsr04/index.html#hcsr04";
Blockly.Msg.ESP32_HCSR04_OBJ_MESSAGE0 = "Hcsr04 Initiating ultrasound Name %1  trigger %2 echo %3";
Blockly.Msg.ESP32_HCSR04_OBJ_TOOLTIP = "";

Blockly.Msg.ESP32_PM2_5_MIC_HELPURL = "";
Blockly.Msg.ESP32_PM2_5_MIC_MESSAGE0 = "Rx Pin %1 PM Concentration %2";
Blockly.Msg.ESP32_PM2_5_MIC_TOOLTIP = "";

Blockly.Msg.ESP32_PM2_5_LitresAir_HELPURL = "";
Blockly.Msg.ESP32_PM2_5_LitresAir_MESSAGE0 = "Rx Pin %1 0.1 The diameter of the elevator is in %2 Number of particles";
Blockly.Msg.ESP32_PM2_5_LitresAir_TOOLTIP = "";

Blockly.Msg.ESP32_IR_REMOTE_RECV_MESSAGE0 = "Infrared reception %1 Callback address %2 Turn the teams around %3";
Blockly.Msg.ESP32_IR_REMOTE_RECV_HELPURL = "";
Blockly.Msg.ESP32_IR_REMOTE_RECV_TOOLTIP = "";

Blockly.Msg.ESP32_IR_REMOTE_SEND_MESSAGE0 = "IR transmission %1 Address %2 Command %3";
Blockly.Msg.ESP32_IR_REMOTE_SEND_HELPURL = "";
Blockly.Msg.ESP32_IR_REMOTE_SEND_TOOLTIP = "";

// 格式化字符串 % 方式
Blockly.Msg.TEXT_FORMAT_MESSAGE0 = "line-form %1 % %2";
Blockly.Msg.TEXT_FORMAT_TOOLTIP = "";
Blockly.Msg.TEXT_FORMAT_HELPURL = "";

// 格式化字符串 format 方式
Blockly.Msg.TEXT_FORMAT2_MESSAGE0 = "line-form %1 format %2";
Blockly.Msg.TEXT_FORMAT2_TOOLTIP = "";
Blockly.Msg.TEXT_FORMAT2_HELPURL = "";

// text转字节
Blockly.Msg.TEXT_TO_BYTE_MESSAGE0 = "bytes %1";
Blockly.Msg.TEXT_TO_BYTE_TOOLTIP = "Supporting data types: row, list, metagroup";
Blockly.Msg.TEXT_TO_BYTE_HELPURL = "";

Blockly.Msg.ESP32_BYTES_DECODE_HELPURL = "";
Blockly.Msg.ESP32_BYTES_DECODE_MESSAGE0 = "Byte %1 line";
Blockly.Msg.ESP32_BYTES_DECODE_TOOLTIP = "";

// 非文本转字节
Blockly.Msg.OTHER_TO_BYTE_MESSAGE0 = "Non-text trans bytes %1";
Blockly.Msg.OTHER_TO_BYTE_TOOLTIP = "";
Blockly.Msg.OTHER_TO_BYTE_HELPURL = "";

Blockly.Msg.ESP32_ONENET_TOOLTIP = "create OneNET Add";
Blockly.Msg.ESP32_ONENET_INIT_WIFI_MESSAGE0 = "IoT Make sure, that you’re connecting to Wi-Fi Name %1 Password %2";
Blockly.Msg.ESP32_ONENET_INIT_WIFI_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_INIT_WIFI_HELPURL = "";

Blockly.Msg.ESP32_ONENET_RECV_FROM_WECHAT_APP_HELPURL = "";
Blockly.Msg.ESP32_ONENET_RECV_FROM_WECHAT_APP_MESSAGE0 = "When it comes from an applet %1 and %2 h";
Blockly.Msg.ESP32_ONENET_RECV_FROM_WECHAT_APP_TOOLTIP = "";

/* 掌控板_物联网 */

/* 掌控板start */
Blockly.Msg.ESP32_MAC_ADDRESS_HELPURL = "";
Blockly.Msg.ESP32_MAC_ADDRESS_MESSAGE0 = "MAC Address";
Blockly.Msg.ESP32_MAC_ADDRESS_TOOLTIP = "";

Blockly.Msg.ESP32_RADIO_REC_HELPURL = "";
Blockly.Msg.ESP32_RADIO_REC_MESSAGE0 = "Radio broadcasting, take the message.";
Blockly.Msg.ESP32_RADIO_REC_TOOLTIP = "Received as bytes";

Blockly.Msg.ESP32_RADIO_SEND_HELPURL = "";
Blockly.Msg.ESP32_RADIO_SEND_MESSAGE0 = "broadcasting %1";
Blockly.Msg.ESP32_RADIO_SEND_TOOLTIP = "Channel 1–13";

Blockly.Msg.ESP32_RADIO_CHANNEL_HELPURL = "";
Blockly.Msg.ESP32_RADIO_CHANNEL_MESSAGE0 = "The radio broadcasting channels are %1";
Blockly.Msg.ESP32_RADIO_CHANNEL_TOOLTIP = "Channel 1–13";

Blockly.Msg.ESP32_RADIO_ON_OFF_HELPURL = "";
Blockly.Msg.ESP32_RADIO_ON_OFF_MESSAGE0 = "%1 radio";
Blockly.Msg.ESP32_RADIO_ON_OFF_TOOLTIP = "Channel 1–13";

Blockly.Msg.ESP32_RADIO_RECV_MESSAGE0 = "When you receive a radio message,";
Blockly.Msg.ESP32_RADIO_RECV_TOOLTIP = "Channel 1–13";
Blockly.Msg.ESP32_RADIO_RECV_HELPURL = "";

Blockly.Msg.ESP32_RADIO_RECV_MSG_MESSAGE0 = "When receiving radio messages %1";
Blockly.Msg.ESP32_RADIO_RECV_MSG_TOOLTIP = "Channel 1–13";
Blockly.Msg.ESP32_RADIO_RECV_MSG_HELPURL = "";

Blockly.Msg.ESP32_AUDIO_SET_VOLUME_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_SET_VOLUME_MESSAGE0 = "Discussion Audio Volume %1";
Blockly.Msg.ESP32_AUDIO_SET_VOLUME_TOOLTIP = "";

Blockly.Msg.ESP32_DISPCHAR_MODE_1 = "common";
Blockly.Msg.ESP32_DISPCHAR_MODE_2 = "Inversion";
Blockly.Msg.ESP32_DISPCHAR_MODE_3 = "Transparent";

Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_MESSAGE0 = "TTS Voice voice %1";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_TOOLTIP = "You need to open an online voice synthesis service on an open information platform www.xfyun.cn";

Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_CONFIG_HELPURL =
    "https://mpython.readthedocs.io/zh/master/extboard/tutorials/tutorials_parrot.html#id3";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_CONFIG_MESSAGE0 = "TTS Voice configuration APPID %1 APIKey %2";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_CONFIG_TOOLTIP =
    "Enter APPID and APIKey, which you can access on the platform Open Information Flight www.xfyun.cn\nNote: Create a whitelist IP";

Blockly.Msg.ESP32_AUDIO_PLAY_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_PLAY_MESSAGE0 = "play back %1";
Blockly.Msg.ESP32_AUDIO_PLAY_TOOLTIP =
    "I need a soundbox\nP8 Channel left\nP9 Channel right\nGND local\nPlay the parameters:\nURL network MP3 or MP3, loaded mPython, for example, 'music_1.mp3' ";

Blockly.Msg.ESP32_AUDIO_DEINIT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_DEINIT_MESSAGE0 = "Audio, free up the cache.";
Blockly.Msg.ESP32_AUDIO_DEINIT_TOOLTIP = "";

Blockly.Msg.ESP32_AUDIO_INIT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_INIT_MESSAGE0 = "Audio initialization";
Blockly.Msg.ESP32_AUDIO_INIT_TOOLTIP = "Create a cache for audio decoding";

Blockly.Msg.ESP32_AUDIO_CMD_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_CMD_MESSAGE0 = "sound %1";
Blockly.Msg.ESP32_AUDIO_CMD_TOOLTIP = "";

//测试 --
Blockly.Msg.ESP32_AUDIO_START_RECORDING_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_START_RECORDING_MESSAGE0 = "Start recording. %1 s";
Blockly.Msg.ESP32_AUDIO_START_RECORDING_TOOLTIP = "You need the hardware version above mPython v1.1. The recording can’t last any longer 5 seconds.";

Blockly.Msg.ESP32_AUDIO_RECORDING_RESULT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_RECORDING_RESULT_MESSAGE0 = "Sound recordings";
Blockly.Msg.ESP32_AUDIO_RECORDING_RESULT_TOOLTIP = "A hardware version is required compared to mPython v1.1.";

Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_MESSAGE0 = "Recognize %1";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_TOOLTIP = "A hardware version is required compared to mPython v1.1.";

Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_RESULT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_RESULT_MESSAGE0 = "Record recognition result";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_RESULT_TOOLTIP = "A hardware version is required compared to mPython v1.1.";

Blockly.Msg.ESP32_RECORD_INIT_HELPURL = "";
Blockly.Msg.ESP32_RECORD_INIT_MESSAGE0 = "Sound recording Initialization";
Blockly.Msg.ESP32_RECORD_INIT_TOOLTIP = "Initialization of the record.\nIn this feature test, you need more, hardware-based mPython v1.1.";

Blockly.Msg.ESP32_RECORD_DEINIT_HELPURL = "";
Blockly.Msg.ESP32_RECORD_DEINIT_MESSAGE0 = "Recording, release.";
Blockly.Msg.ESP32_RECORD_DEINIT_TOOLTIP = "Resources for release after completion of recording.\nIn this feature test, you need more, hardware-based mPython v1.1.";

Blockly.Msg.ESP32_RECORD_WAV_HELPURL = "";
Blockly.Msg.ESP32_RECORD_WAV_MESSAGE0 = "Recording of audio recording Way of storage %1 duration %2 s";
Blockly.Msg.ESP32_RECORD_WAV_TOOLTIP = "Records audio and stores it in format WAV.\nIn this feature test, you need more, hardware-based mPython v1.1.";

Blockly.Msg.ESP32_ASR_HELPURL = "";
Blockly.Msg.ESP32_ASR_MESSAGE0 = "Identification %1 Commanding the second speech";
Blockly.Msg.ESP32_ASR_TOOLTIP = "You can recognize voice signals during the 3 seconds.\nIn this feature test, you need more, hardware-based mPython v1.1.";
//测试 --

Blockly.Msg.wulinkpython_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_MP3_HELPURL = "https://haohaodada.com/new/learning_show.php?id=265";

Blockly.Msg.wulinkpython_button_A = "P5( Button A)";
Blockly.Msg.wulinkpython_button_B = "P11( Button B)";
Blockly.Msg.wulinkpython_PIN7_RGB = "P7( Council RGB)";

Blockly.Msg.wulinkpython_tem = "Temperature";
Blockly.Msg.wulinkpython_hum = "Humidity";
Blockly.Msg.wulinkpython_pre = "Pressure";
Blockly.Msg.wulinkpython_left_right = "Left and right";
Blockly.Msg.ESP32_LEFT = "Left";
Blockly.Msg.ESP32_RIGHT = "Right";
Blockly.Msg.wulinkpython_front_back = "Go and go";
Blockly.Msg.wulinkpython_vertical = "Vertically";
Blockly.Msg.wulinkpython_horizontal = "Horizontally";
Blockly.Msg.wulinkpython_run_in_back = "In the background";
Blockly.Msg.wulinkpython_run_in_front = "Foreground";
Blockly.Msg.wulinkpython_draw = "Paint";
Blockly.Msg.wulinkpython_clear = "Clear";
Blockly.Msg.wulinkpython_s = "s";
Blockly.Msg.wulinkpython_ms = "ms";
Blockly.Msg.wulinkpython_us = "µs";
Blockly.Msg.wulinkpython_year = "year";
Blockly.Msg.wulinkpython_month = "month";
Blockly.Msg.wulinkpython_date = "day-day";
Blockly.Msg.wulinkpython_hour = "h";
Blockly.Msg.wulinkpython_minute = "min";
Blockly.Msg.wulinkpython_week = "Number of the week";
Blockly.Msg.wulinkpython_days = "Number of days";

Blockly.Msg.ESP32_ORDER = "№";
Blockly.Msg.ESP32_REVERSE_ORDER = "downward №";

Blockly.Msg.MATH_RANDOM_RANDRANGE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.MATH_RANDOM_RANDRANGE_TOOLTIP = "Returns a random number in the specified additional base number, default-value 1";
Blockly.Msg.MATH_RANDOM_RANDRANGE_MESSAGE0 = "Random number from the increment interval [s] %1, %2) Gradual step %3";

Blockly.Msg.MATH_KEEP_DECIMAL_HELPURL = "";
Blockly.Msg.MATH_KEEP_DECIMAL_TOOLTIP = "";
Blockly.Msg.MATH_KEEP_DECIMAL_MESSAGE0 = "%1 Reservations %2 Bits and decimals";

Blockly.Msg.ESP32_MIN = "minimum";
Blockly.Msg.ESP32_MAX = "maximum";
Blockly.Msg.ESP32_LENTH = "Length";
Blockly.Msg.TUPLE_MIN_MAX_LEN_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.TUPLE_MIN_MAX_LEN_TOOLTIP = "";
Blockly.Msg.TUPLE_MIN_MAX_LEN_MESSAGE0 = "Get a metagroup %1 %2";

Blockly.Msg.TUPLE_ITEM_EXIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.TUPLE_ITEM_EXIST_TOOLTIP = "";
Blockly.Msg.TUPLE_ITEM_EXIST_MESSAGE0 = "Motorcade %1 Organization %2";

Blockly.Msg.LIST_ITEM_EXIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.LIST_ITEM_EXIST_TOOLTIP = "";
Blockly.Msg.LIST_ITEM_EXIST_MESSAGE0 = "Lists %1 Organization %2";

Blockly.Msg.PARTS_OF_TUPLE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.PARTS_OF_TUPLE_TOOLTIP = "Direct indexation begins with 0, reverse −1.";
Blockly.Msg.PARTS_OF_TUPLE_MESSAGE0 = "From the block group %1 Get a slice of the Initial Index %2 finish";

Blockly.Msg.PARTS_OF_TUPLE2_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.PARTS_OF_TUPLE2_TOOLTIP = "In ascending order\nExamples:\ndownward № 5 To extend 2;\n№ 0 to № 5";
Blockly.Msg.PARTS_OF_TUPLE2_MESSAGE0 = "From the block group %1 Get a slice of the Initial Index %2 final %3";

Blockly.Msg.PARTS_OF_LIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.PARTS_OF_LIST_TOOLTIP = "In ascending order\nExamples:\ndownward № 5 To extend 2;\n№ 0 to № 5";
Blockly.Msg.PARTS_OF_LIST_MESSAGE0 = "From the list %1 Get a slice of the Initial Index %2 final %3";

Blockly.Msg.LIST_TO_TUPLE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.LIST_TO_TUPLE_TOOLTIP = "";
Blockly.Msg.LIST_TO_TUPLE_MESSAGE0 = "Lists %1 Conversion group";

Blockly.Msg.tuple_create_with_MESSAGE0 = "Identify a group of bars %1 = %2 ";
Blockly.Msg.tuple_create_with_TOOLTIP = "When only one element is included, after the element is added a comma.";
Blockly.Msg.tuple_create_with_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.tuple_order_item_MESSAGE0 = "Get a metagroup %1 Index %2";
Blockly.Msg.tuple_order_item_TOOLTIP = "Direct indexation begins with 0, reverse −1.";
Blockly.Msg.tuple_order_item_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.LIST_ORDER_ITEM_MESSAGE0 = "Get the list %1 Index %2 value";
Blockly.Msg.LIST_ORDER_ITEM_TOOLTIP = "Direct indexation begins with 0, reverse −1.";
Blockly.Msg.LIST_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.SET_LIST_ORDER_ITEM_MESSAGE0 = "Grid %1 Index %2 value %3";
Blockly.Msg.SET_LIST_ORDER_ITEM_TOOLTIP = "Direct indexation begins with 0, reverse −1.";
Blockly.Msg.SET_LIST_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.INSERT_LIST_ORDER_ITEM_MESSAGE0 = "Include a list %1 Index %2 value %3";
Blockly.Msg.INSERT_LIST_ORDER_ITEM_TOOLTIP = "Direct indexation begins with 0, reverse −1.";
Blockly.Msg.INSERT_LIST_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.SET_TUPLE_ORDER_ITEM_MESSAGE0 = "Setup %1 %2 %3 Item %4";
Blockly.Msg.SET_TUPLE_ORDER_ITEM_TOOLTIP = "Direct indexation begins with 0, reverse −1.";
Blockly.Msg.SET_TUPLE_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.DICT_CREATE_WITH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_CREATE_WITH_TOOLTIP = "";
Blockly.Msg.DICT_CREATE_WITH_MESSAGE0 = "Define the dictionary %1 = %2";

Blockly.Msg.SET_CREATE_WITH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SET_CREATE_WITH_TOOLTIP = "";
Blockly.Msg.SET_CREATE_WITH_MESSAGE0 = "Define the set %1 = %2";

Blockly.Msg.SET_UPDATE_WITH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SET_UPDATE_WITH_TOOLTIP = "Add parameters to the line, list, metronology, compilation, dictionary (key) and don’t work, If the elements already exist.";
Blockly.Msg.SET_UPDATE_WITH_MESSAGE0 = "Plenty of people %1 Add %2";

Blockly.Msg.INTERSECTION_OF_SETS_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.INTERSECTION_OF_SETS_TOOLTIP = "";
Blockly.Msg.INTERSECTION_OF_SETS_MESSAGE0 = "Delete %1 Plenty of people %2 Plenty of people %3";
Blockly.Msg.ESP32_INTERSECTION = "Crossing";
Blockly.Msg.ESP32_UNION = "union";
Blockly.Msg.ESP32_DIFFERENCE = "difference";
Blockly.Msg.SETS_UPDATE_WAYS_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SETS_UPDATE_WAYS_TOOLTIP = "";
Blockly.Msg.SETS_UPDATE_WAYS_MESSAGE0 = "Plenty of people %1 Update as Gathering Up %2 for %3";
Blockly.Msg.SUBSET_SUPERSET_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SUBSET_SUPERSET_TOOLTIP = "";
Blockly.Msg.SUBSET_SUPERSET_MESSAGE0 = "Plenty of people %1 Meet me %2 for %3";
Blockly.Msg.ESP32_SUBSET = "Subset";
Blockly.Msg.ESP32_SUPERSET = "Super-";

Blockly.Msg.LEN_OF_SETS_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.LEN_OF_SETS_TOOLTIP = "";
Blockly.Msg.LEN_OF_SETS_MESSAGE0 = "Plenty of people %1 Length";

Blockly.Msg.GET_SETS_POP_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.GET_SETS_POP_TOOLTIP = "";
Blockly.Msg.GET_SETS_POP_MESSAGE0 = "Return random items and remove them from the collection %1";

Blockly.Msg.CREATE_EMPTY_SET_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.CREATE_EMPTY_SET_TOOLTIP = "";
Blockly.Msg.CREATE_EMPTY_SET_MESSAGE0 = "Create empty collections %1";

Blockly.Msg.BIT_INVERSION_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.BIT_INVERSION_TOOLTIP = "Contradicted every bit of binary data";
Blockly.Msg.BIT_INVERSION_MESSAGE0 = "Binary counterfeits %1";

Blockly.Msg.TUPLE_CREATE_WITH_ITEMS_INSERT_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.TUPLE_CREATE_WITH_ITEMS_INSERT_TOOLTIP = "Direct indexation begins with 0, reverse −1.";

Blockly.Msg.SET_CREATE_WITH_ITEMS_INSERT_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SET_CREATE_WITH_ITEMS_INSERT_TOOLTIP = "The element can be string, variable, group";

Blockly.Msg.DICT_CREATE_WITH_ITEMS_INSERT_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_CREATE_WITH_ITEMS_INSERT_TOOLTIP = "Direct indexation begins with 0, reverse −1.";

Blockly.Msg.DICT_KEY_VALUE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_KEY_VALUE_TOOLTIP = "";
Blockly.Msg.DICT_KEY_VALUE_MESSAGE0 = "Dictionary %1 keyboard %2 value";

Blockly.Msg.ADD_DICT_KEY_VALUE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.ADD_DICT_KEY_VALUE_TOOLTIP = "Updating the key, if it already exists";
Blockly.Msg.ADD_DICT_KEY_VALUE_MESSAGE0 = "Dictionary %1 Add the key %2 Value %3";

Blockly.Msg.DEL_DICT_KEY_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DEL_DICT_KEY_TOOLTIP = "Delete the key";
Blockly.Msg.DEL_DICT_KEY_MESSAGE0 = "Dictionary %1 Delete the key %2";

Blockly.Msg.DICT_LENGTH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_LENGTH_TOOLTIP = "";
Blockly.Msg.DICT_LENGTH_MESSAGE0 = "Dictionary %1 Length";

Blockly.Msg.DICT_KEY_EXIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_KEY_EXIST_TOOLTIP = "";
Blockly.Msg.DICT_KEY_EXIST_MESSAGE0 = "Dictionary %1 It contains keys %2";

Blockly.Msg.DICT_KEY_OR_VAL_LIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_KEY_OR_VAL_LIST_TOOLTIP = "";
Blockly.Msg.DICT_KEY_OR_VAL_LIST_MESSAGE0 = "Dictionary %1 %2 List of lists";
Blockly.Msg.DICT_KEYS = "keyboard";
Blockly.Msg.DICT_VALUES = "Value";

Blockly.Msg.wulinkpython_lists_append_MESSAGE0 = "Lists %1 Add the final entry %2";
Blockly.Msg.wulinkpython_lists_append_TOOLTIP = "";
Blockly.Msg.wulinkpython_lists_append_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.wulinkpython_lists_extend_MESSAGE0 = "Lists %1 Add a list %2";
Blockly.Msg.wulinkpython_lists_extend_TOOLTIP = "";
Blockly.Msg.wulinkpython_lists_extend_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

// Blockly.Msg.wulinkpython_lists_remove_MESSAGE0 = '列表%1 移除第%2 项';
// Blockly.Msg.wulinkpython_lists_remove_TOOLTIP = '从第0项开始';
// Blockly.Msg.wulinkpython_lists_remove_HELPURL = 'https://haohaodada.com/new/learnSource.php?id=38';

Blockly.Msg.wulinkpython_lists_clear_MESSAGE0 = "Lists %1 Clear";
Blockly.Msg.wulinkpython_lists_clear_TOOLTIP = "";
Blockly.Msg.wulinkpython_lists_clear_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.wulinkpython_Timer_value_MESSAGE0 = "Timer %1 And then the cost of value";
Blockly.Msg.wulinkpython_Timer_value_TOOLTIP = "Bring and return the timer’s current account";

Blockly.Msg.wulinkpython_Timer_deinit_MESSAGE0 = "Timer %1 remove";
Blockly.Msg.wulinkpython_Timer_deinit_TOOLTIP = "Cancel the timer initialization. Stop the timer and turn off peripheral timers";

Blockly.Msg.wulinkpython_Interrupt_AB_HELPURL =
    "https://mpython.readthedocs.io/zh/latest/tutorials/basics/buttons.html#id3";
Blockly.Msg.wulinkpython_Interrupt_AB_TOOLTIP = "";
Blockly.Msg.wulinkpython_Interrupt_AB_MESSAGE0 = "When the button %1 Po Po Po %2 h";

Blockly.Msg.wulinkpython_IRQ_FALLING = "Pressed";
Blockly.Msg.wulinkpython_IRQ_RISING = "Released";
Blockly.Msg.wulinkpython_PERIODIC = "Frequency";
Blockly.Msg.wulinkpython_ONE_SHOT = "Single performance";

Blockly.Msg.ESP32_IS_SHAKED_MESSAGE0 = "Situation %1";
Blockly.Msg.ESP32_IS_SHAKED_HELPURL = "";
Blockly.Msg.ESP32_IS_SHAKED_TOOLTIP = "";

Blockly.Msg.ESP32_IS_SHAKED = "Shaking";
Blockly.Msg.ESP32_IS_THROWN = "Drop it";

Blockly.Msg.ESP32_SHAKE_DETECTOR_MESSAGE0 = "When %1";
Blockly.Msg.ESP32_SHAKE_DETECTOR_HELPURL = "";
Blockly.Msg.ESP32_SHAKE_DETECTOR_TOOLTIP = "";

Blockly.Msg.ESP32_IS_TILTED_MESSAGE0 = "Situation %1";
Blockly.Msg.ESP32_IS_TILTED_HELPURL = "";
Blockly.Msg.ESP32_IS_TILTED_TOOLTIP = "";

Blockly.Msg.ESP32_TILT_DETECTOR_MESSAGE0 = "When %1";
Blockly.Msg.ESP32_TILT_DETECTOR_HELPURL = "";
Blockly.Msg.ESP32_TILT_DETECTOR_TOOLTIP = "";

Blockly.Msg.ESP32_DIRECTION_FORWARD = "Lean forward";
Blockly.Msg.ESP32_DIRECTION_BACK = "Cut off";
Blockly.Msg.ESP32_DIRECTION_RIGHT = "Right";
Blockly.Msg.ESP32_DIRECTION_LEFT = "Slash left";
Blockly.Msg.ESP32_DIRECTION_NONE = "Flat";

Blockly.Msg.ESP32_TOUCH_EVENT_MESSAGE0 = "When to touch the key %1 Po Po Po %2 h";
Blockly.Msg.ESP32_TOUCH_EVENT_HELPURL = "";
Blockly.Msg.ESP32_TOUCH_EVENT_TOOLTIP = "";

Blockly.Msg.ESP32_TOUCH_EVENT_PRESSED = "Touch it";
Blockly.Msg.ESP32_TOUCH_EVENT_UNPRESSED = "free-limit";

Blockly.Msg.ESP32_CUSTOM_EVENT_MESSAGE0 = "event %1 : When %2 h";
Blockly.Msg.ESP32_CUSTOM_EVENT_HELPURL = "";
Blockly.Msg.ESP32_CUSTOM_EVENT_TOOLTIP =
    "User events with timer 1/2/4/7/8/9/10, port off.\nMax, create simultaneously 4 Event / Timer, If there is a conflict,, Try a new number..";

Blockly.Msg.wulinkpython_music_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_music_range_pitch_TOOLTIP = "Time of individual frequency";
Blockly.Msg.wulinkpython_music_range_pitch_MESSAGE0 = "Playing a tune out of %1 to %2 Step length %3 duration %4 ms %5";

Blockly.Msg.wulinkpython_neopixel_init_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_neopixel_init_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_init_MESSAGE0 = "Initialization of the name of the lamps %1 Pin %2 quantity %3";

Blockly.Msg.ESP32_NEOPIXEL_RAINBOW_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.ESP32_NEOPIXEL_RAINBOW_TOOLTIP = "";
Blockly.Msg.ESP32_NEOPIXEL_RAINBOW_MESSAGE0 = "Rainbow light. %1 quantity %2 Brightness %3 displacement %4";

Blockly.Msg.ESP32_NEOPIXEL_BRIGHTNESS_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/micropython/neopixel.html#NeoPixel.brightness";
Blockly.Msg.ESP32_NEOPIXEL_BRIGHTNESS_TOOLTIP = "A vibrant reconciliation, range 0 ~ 100";
Blockly.Msg.ESP32_NEOPIXEL_BRIGHTNESS_MESSAGE0 = "LED tape %1 Build on brightness %2";

Blockly.Msg.wulinkpython_neopixel_single_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_single_MESSAGE0 = "The tape %1 LED № %2 R %3 G %4 B %5";

Blockly.Msg.wulinkpython_neopixel_single_gui_MESSAGE0 = "LED tape %1 %2 № Colors %3";
Blockly.Msg.wulinkpython_neopixel_single_gui_TOOLTIP = "";

Blockly.Msg.wulinkpython_neopixel_show_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_show_MESSAGE0 = "LED tape %1 Settings effective";

Blockly.Msg.wulinkpython_neopixel_off_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_off_MESSAGE0 = "light-belt %1 Close";

Blockly.Msg.wulinkpython_neopixel_all_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_all_MESSAGE0 = "light-belt %1 maximum brightness %2 green %3 blue-colored %4";

Blockly.Msg.wulinkpython_neopixel_all_gui_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_all_gui_MESSAGE0 = "light-belt %1 maximum brightness %2";

Blockly.Msg.wulinkpython_image_to_oled_MESSAGE0 = "Open photo %1 width %2 High %3";
Blockly.Msg.wulinkpython_image_to_oled_TOOLTIP = "";

Blockly.Msg.wulinkpython_time_localtime_MESSAGE0 = "Local time %1";
Blockly.Msg.wulinkpython_time_localtime_TOOLTIP =
    "Weeks: return 0-6, Monday 0 Sunday 6\nDays: current date - first day of the year\nSuggest, where Wi-Fi The network was connected and the network time was first";

Blockly.Msg.wulinkpython_WiFi_config_MESSAGE0 = "Wi-Fi setting %1";
Blockly.Msg.wulinkpython_WiFi_config_TOOLTIP = "netmask — subnet, gateway — lock";

Blockly.Msg.wulinkpython_WiFi_AP_config_MESSAGE0 = "AP Setup mode %1";
Blockly.Msg.wulinkpython_WiFi_AP_config_TOOLTIP = "netmask — subnet, gateway — lock";

Blockly.Msg.wulinkpython_time_ticks_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_time_ticks_MESSAGE0 = "Time of execution of the system %1";
Blockly.Msg.wulinkpython_time_ticks_TOOLTIP = "";

// Blockly.Msg.wulinkpython_Timer_HELPURL = 'https://mpython.readthedocs.io/zh/latest/tutorials/advance/timer.html?highlight=%E5%AE%9A%E6%97%B6%E5%99%A8#id1';
Blockly.Msg.wulinkpython_Timer_HELPURL = "https://mpythonx.readthedocs.io/zh_CN/latest/blocks/index.html";

Blockly.Msg.wulinkpython_sway_xyz_MESSAGE0 = "%1 Shake it mPython";
Blockly.Msg.wulinkpython_sway_xyz_TOOLTIP = "mPython face-up, touch the key «python» user-facing, start shaking, right-handed, mPYthon";

Blockly.Msg.wulinkpython_init_bluetooth_MESSAGE0 = "Initiate a name Bluetooth %1";
Blockly.Msg.wulinkpython_init_bluetooth_TOOLTIP = "Initiate a name Bluetooth";

Blockly.Msg.wulinkpython_OnOff_bluetooth_MESSAGE0 = "Bluetooth device %1 Radio";
Blockly.Msg.wulinkpython_OnOff_bluetooth_TOOLTIP = "Bluetooth device, Turn on or off the radio.";

Blockly.Msg.wulinkpython_HID_keyboard_bluetooth_MESSAGE0 = "Keyboard Button %1";
Blockly.Msg.wulinkpython_HID_keyboard_bluetooth_TOOLTIP = "HID Keyboard";

Blockly.Msg.wulinkpython_HID_consumer_bluetooth_MESSAGE0 = "Consumer-type equipment %1 condition %2";
Blockly.Msg.wulinkpython_HID_consumer_bluetooth_TOOLTIP = "Managing analog equipment for consumption HID, remote control Bluetooth";

Blockly.Msg.wulinkpython_HID_release_keyboard_bluetooth_MESSAGE0 = "Keyboard download";
Blockly.Msg.wulinkpython_HID_release_keyboard_bluetooth_TOOLTIP = "Keyboard";

Blockly.Msg.wulinkpython_HID_mouse_bluetooth_MESSAGE0 = "mouse %1";
Blockly.Msg.wulinkpython_HID_mouse_bluetooth_TOOLTIP = "Mouse device";

Blockly.Msg.wulinkpython_HID_release_mouse_bluetooth_MESSAGE0 = "Mouse key to liberation";
Blockly.Msg.wulinkpython_HID_release_mouse_bluetooth_TOOLTIP = "Mouse device";

Blockly.Msg.wulinkpython_HID_mouse_pointer_bluetooth_MESSAGE0 = "Mouse Pointer Move x %2 y %1";
Blockly.Msg.wulinkpython_HID_mouse_pointer_bluetooth_TOOLTIP = "Mouse coordinate indicator x, axis-shift y, range -1023 ~ 1023";

Blockly.Msg.wulinkpython_HID_keyboard_group_bluetooth_MESSAGE0 = "Keyboard Keyboard Keyboard %1 Group keys %2";
Blockly.Msg.wulinkpython_HID_keyboard_group_bluetooth_TOOLTIP = "If you want to use multiple key commands, You can use it «squirt» or «calculation».";

Blockly.Msg.wulinkpython_HID_keyboard_part_bluetooth_MESSAGE0 = "Keyboard Group Keys %1";
Blockly.Msg.wulinkpython_HID_keyboard_part_bluetooth_TOOLTIP = "If you want to use multiple key commands, You can use it «squirt» or «calculation».";
Blockly.Msg.wulinkpython_HID_keyboard_part_bluetooth_HELPURL = "";

Blockly.Msg.wulinkpython_init_wifi_MESSAGE0 = "Add Wi-Fi Name %1 Password %2";
Blockly.Msg.wulinkpython_init_wifi_TOOLTIP = "Permission mPython medium Wi-Fi";

Blockly.Msg.wulinkpython_dis_WiFi_MESSAGE0 = "Turn it off Wi-Fi linkage";
Blockly.Msg.wulinkpython_dis_WiFi_TOOLTIP = "";

Blockly.Msg.ESP32_ENABLE_APWIFI_HELPURL =
    "https://mpython.readthedocs.io/zh/master/tutorials/basics/network/network_basics.html#ap";
Blockly.Msg.ESP32_ENABLE_APWIFI_TOOLTIP =
    "The password may be blank., Or 8 Letters or numbers above bits.\nMode AP is used only for communication between mPythons and cannot be used as a hotspot to connect other devices to the network.";
Blockly.Msg.ESP32_ENABLE_APWIFI_MESSAGE0 = "Enable AP Regime Name %1 Password %2 channel %3";

Blockly.Msg.wulinkpython_disable_APWiFi_MESSAGE0 = "Close AP Mode";
Blockly.Msg.wulinkpython_disable_APWiFi_TOOLTIP = "";

Blockly.Msg.wulinkpython_ntptime_settime_MESSAGE0 = "Synchronization of network time Time Zone %1 timer %2";
Blockly.Msg.wulinkpython_ntptime_settime_TOOLTIP = "NTP Time Synchronization - It is a synchronized network of time technology.";

Blockly.Msg.wulinkpython_ntptime_timezone_E1 = "East 1 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E2 = "East 2 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E3 = "East 3 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E4 = "East 4 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E5 = "East 5 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E6 = "East 6 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E7 = "East 7 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E8 = "East 8 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E9 = "East 9 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E10 = "East 10 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E11 = "East 11 area";
Blockly.Msg.wulinkpython_ntptime_timezone_E12 = "East 12 area";
Blockly.Msg.wulinkpython_ntptime_timezone_0 = "Zero belt";
Blockly.Msg.wulinkpython_ntptime_timezone_W1 = "West 1 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W2 = "West 2 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W3 = "West 3 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W4 = "West 4 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W5 = "West 5 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W6 = "West 6 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W7 = "West 7 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W8 = "West 8 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W9 = "West 9 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W10 = "West 10 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W11 = "West 11 area";
Blockly.Msg.wulinkpython_ntptime_timezone_W12 = "West 12 area";

Blockly.Msg.FILE_TO_LIST_HELPURL = "";
Blockly.Msg.FILE_TO_LIST_TOOLTIP = "Reads a text file, pathological (format only utf-8) and converted to a list, divider.";
Blockly.Msg.FILE_TO_LIST_MESSAGE0 = "Read text files %1 How’s the list, how %2 separately";

Blockly.Msg.FILE_TO_BIN_HELPURL = "";
Blockly.Msg.FILE_TO_BIN_TOOLTIP = "Reads the contents of the file specified path in binary format.";
Blockly.Msg.FILE_TO_BIN_MESSAGE0 = "Read files %1 binary";

Blockly.Msg.ESP32_INIT_FILE_HELPURL = "";
Blockly.Msg.ESP32_INIT_FILE_TOOLTIP = "Initializes a text file, file-maker, if it doesn’t exist, and empty the contents, if it exists.";
Blockly.Msg.ESP32_INIT_FILE_MESSAGE0 = "Initiation of text files %1";

Blockly.Msg.ESP32_WRITE_FILE_HELPURL = "";
Blockly.Msg.ESP32_WRITE_FILE_TOOLTIP = "Write the contents into a text file of the specified path, file-maker, if the file does not exist.";
Blockly.Msg.ESP32_WRITE_FILE_MESSAGE0 = "Text file %1 Write %2, how %3 separately";

Blockly.Msg.ESP32_SDCARD_INIT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/sdcard.html#sdcard.SDCard";
Blockly.Msg.ESP32_SDCARD_INIT_TOOLTIP =
    "Sck: P13\nmosi: P15\nmiso: P14\nsdcard: P16\nMake sure, what GPS-tyre-out SPI physically connected to the card micro SD And format the map in advance mitro SD file-system FAT or FAT32.";
Blockly.Msg.ESP32_SDCARD_INIT_MESSAGE0 = "Initialization SD Cut";

Blockly.Msg.ESP32_SDCARD_MOUNT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/sdcard.html#sdcard.SDCard";
Blockly.Msg.ESP32_SDCARD_MOUNT_TOOLTIP = "Puts it in SD-path-mark.";
Blockly.Msg.ESP32_SDCARD_MOUNT_MESSAGE0 = "Add SD-map %1";

Blockly.Msg.ESP32_ENTER = "Get back to the car";
Blockly.Msg.ESP32_COMMA = "Comma";
Blockly.Msg.ESP32_SEMICOLON = "Semicolon";
Blockly.Msg.ESP32_SPACE = "Space";

Blockly.Msg.wulinkpython_wifi_clock_MESSAGE0 = "Wi-Fi Clock modelling x %1 y %2 radius %3";
Blockly.Msg.wulinkpython_wifi_clock_TOOLTIP = "Add Wi-Fi use";

// Blockly.Msg.wulinkpython_def_clock_MESSAGE0 = "初始化时钟%1 x %2 y %3 半径 %4";
// Blockly.Msg.wulinkpython_def_clock_TOOLTIP = "";

// Blockly.Msg.wulinkpython_settime_clock_MESSAGE0 = "时钟%1 读取时间";
// Blockly.Msg.wulinkpython_settime_clock_TOOLTIP = "";

// Blockly.Msg.wulinkpython_draw_clear_clock_MESSAGE0 = "%1 时钟 %2";
// Blockly.Msg.wulinkpython_draw_clear_clock_TOOLTIP = "";

Blockly.Msg.wulinkpython_tinywebio_start_MESSAGE0 = "Launch TinyWebIO Services %1";
Blockly.Msg.wulinkpython_tinywebio_start_TOOLTIP =
    "The service must be connected to Wi-Fi, TinyWebIO, toolkit mPython, Provides remote management interfaces for applications App Inventor.";

Blockly.Msg.wulinkpython_tinywebio_client_setup_HELPURL = "";
Blockly.Msg.wulinkpython_tinywebio_client_setup_TOOLTIP =
    "Data is transmitted to the server via comma.\nbuttona/b — button-up\ntouchpadp/y/t/h/o/n — touch-key\nlight — lighting\nsound — sound level\naccelerometer — three-axis acceleration\nid — ID board mPython\ntime — time-mark\npind<n> — digitalization\npina<n> — analogue\nThe server reads data by comma.\nrgb0/1/2 — light-emitting diodes RGB\noled — display OLED\nmusic — music\nservo<n> — servo\npind<n> — digitalization\npina<n> — analogue";
Blockly.Msg.wulinkpython_tinywebio_client_setup_MESSAGE0 =
    "Settings TinyWebIO Client parameters %1 TinyWebDB Server address %2 Data subjects, server-based %3 Data entry from the server read %4 Time interval for access to servers (ms) %5";

Blockly.Msg.wulinkpython_tinywebio_client_action_HELPURL = "";
Blockly.Msg.wulinkpython_tinywebio_client_action_TOOLTIP = "";
Blockly.Msg.wulinkpython_tinywebio_client_action_MESSAGE0 = "%1 TinyWebIO client";

Blockly.Msg.wulinkpython_tinywebio_client_action_start = "Launch";
Blockly.Msg.wulinkpython_tinywebio_client_action_stop = "Stop";

Blockly.Msg.ESP32_CUSTOM_CODE_HELPURL = "";
Blockly.Msg.ESP32_CUSTOM_CODE_TOOLTIP = "";
Blockly.Msg.ESP32_CUSTOM_CODE_MESSAGE0 = "%1 Custom code %2 %3";

Blockly.Msg.ESP32_CUSTOM_TYPE_IMPORT = "top-up";
Blockly.Msg.ESP32_CUSTOM_TYPE_NORMAL = "common";

Blockly.Msg.wulinkpython_servo_angle0_MESSAGE0 = "Servo drive %1 angle %2";
Blockly.Msg.wulinkpython_servo_angle_MESSAGE0 = "Servo drive %1 angle %2 pulse-spritiness %3 to %4 Maximum angle %5";
Blockly.Msg.wulinkpython_servo_angle_TOOLTIP =
    "Powerline Vcc (Red) connect V, grounding GND (Brown) substation G, control-line (Orange) connects the selected output GPIO";

Blockly.Msg.wulinkpython_dh11_hum_tem_HELPURL = "https://haohaodada.com/new/learning_show.php?id=257";
Blockly.Msg.wulinkpython_dh11_hum_tem_MESSAGE0 = "DHT11 %1 %2";
Blockly.Msg.wulinkpython_dh11_hum_tem_TOOLTIP = "Connect Power Port V, - Connect Subway G, absent GPIo pin (ot.her. select the output GPIO) on DHT11";

Blockly.Msg.ESP32_DH22_HUM_TEM_MESSAGE0 = "DHT22 %1 %2";
Blockly.Msg.ESP32_DH22_HUM_TEM_TOOLTIP = "";
Blockly.Msg.ESP32_DH22_HUM_TEM_HELPURL = "https://mpython.readthedocs.io/zh/latest/classic/dht11.html?highlight=DHT";

Blockly.Msg.ESP32_DHTXX_MESSAGE0 = "DHTXX %1 %2";
Blockly.Msg.ESP32_DHTXX_TOOLTIP = "";
Blockly.Msg.ESP32_DHTXX_HELPURL = "";

Blockly.Msg.wulinkpython_music_note_MESSAGE0 = "note %1 %2 : %3";
Blockly.Msg.wulinkpython_music_note_TOOLTIP = "Note, for example C4:4";

// Blockly.Msg.wulinkpython_return_list_MESSAGE0 ='列表 %1 = [ %2 ]';
Blockly.Msg.wulinkpython_return_list_MESSAGE0 = "Define the list %1 = %2";
Blockly.Msg.wulinkpython_return_list_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_Show_MESSAGE0 = "OLED Show the effect";
Blockly.Msg.wulinkpython_display_Show_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_DispChar_MESSAGE0 = "OLED Show the text x %1 y %2 content %3 Mode %4";
Blockly.Msg.wulinkpython_display_DispChar_TOOLTIP = "OLED permit 128x64";
Blockly.Msg.wulinkpython_display_DispChar_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/mpython.html?highlight=oled#oled.DispChar";

Blockly.Msg.wulinkpython_display_DispChar_5lines_MESSAGE0 = "OLED № %1 Display Line %2 Mode %3";
Blockly.Msg.wulinkpython_display_DispChar_5lines_TOOLTIP = "OLED permit 128x64";
Blockly.Msg.wulinkpython_line1 = "1";
Blockly.Msg.wulinkpython_line2 = "2";
Blockly.Msg.wulinkpython_line3 = "3";
Blockly.Msg.wulinkpython_line4 = "4";
Blockly.Msg.wulinkpython_line5 = "5";
Blockly.Msg.ESP32_CLEAR_DISPCHAR_5LINES_MESSAGE0 = "OLED Clean the first one %1 row";
Blockly.Msg.ESP32_CLEAR_DISPCHAR_5LINES_TOOLTIP = "OLED permit 128x64";
Blockly.Msg.ESP32_CLEAR_DISPCHAR_5LINES_HELPURL = "";

Blockly.Msg.wulinkpython_display_fill_0 = "Clear";
Blockly.Msg.wulinkpython_display_fill_1 = "Full brightness";
Blockly.Msg.wulinkpython_display_invert_0 = "Black background";
Blockly.Msg.wulinkpython_display_invert_1 = "White background";
Blockly.Msg.wulinkpython_display_show = "Apply";
Blockly.Msg.wulinkpython_display_fill_MESSAGE0 = "OLED Display %1";
Blockly.Msg.wulinkpython_display_fill_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_pixel_0 = "Dark";
Blockly.Msg.wulinkpython_display_pixel_1 = "On.";
Blockly.Msg.wulinkpython_display_pixel_MESSAGE0 = "OLED Draw x %1 y %2 equals %3";
Blockly.Msg.wulinkpython_display_pixel_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_hline_0 = "Erase";
Blockly.Msg.wulinkpython_display_hline_1 = "Paint";
Blockly.Msg.wulinkpython_display_hline_MESSAGE0 = "OLED %1 Horizontal line %2 x %3  y %4 Length %5";
Blockly.Msg.wulinkpython_display_hline_TOOLTIP = "";

Blockly.Msg.wulinkpython_ProgressBar_MESSAGE0 = "OLED Progress indicator %1 x %2  y %3 width %4 High %5 Progress %6";
Blockly.Msg.wulinkpython_ProgressBar_TOOLTIP = "";

Blockly.Msg.wulinkpython_stripBar_MESSAGE0 = "OLED column %1 x %2  y %3 width %4 High %5 Progress %6";
Blockly.Msg.wulinkpython_stripBar_TOOLTIP = "";

Blockly.Msg.ESP32_QR_CODE_HELPURL = "https://mpython.readthedocs.io/zh/master/library/mPython/gui.html#gui.UI.qr_code";
Blockly.Msg.ESP32_QR_CODE_TOOLTIP = "";
Blockly.Msg.ESP32_QR_CODE_MESSAGE0 = "OLED — point-point X %1 Y %2 QR-code %3 size %4";

Blockly.Msg.ESP32_DISPLAY_MODE_0 = "Erase";
Blockly.Msg.ESP32_DISPLAY_MODE_1 = "Paint";

Blockly.Msg.ESP32_DISPLAY_HOLLOW = "Outline";
Blockly.Msg.ESP32_DISPLAY_SOLID = "Fill";

Blockly.Msg.ESP32_DISPLAY_HVLINE_MESSAGE0 = "OLED %1 %2 Line %3 x %4 y %5 Length %6";
Blockly.Msg.ESP32_DISPLAY_HVLINE_TOOLTIP = "";

Blockly.Msg.ESP32_DISPLAY_SHAPE_RECT_MESSAGE0 = "OLED %1 %2 rectangle %3 x %4 y %5 width %6 High %7";
Blockly.Msg.ESP32_DISPLAY_SHAPE_RECT_TOOLTIP = "";

Blockly.Msg.ESP32_DISPLAY_SHAPE_CIRCLE_MESSAGE0 = "OLED %1 %2 Circle %3 x %4 y %5 radius %6";
Blockly.Msg.ESP32_DISPLAY_SHAPE_CIRCLE_TOOLTIP = "";

Blockly.Msg.ESP32_DISPLAY_SHAPE_TRIANGLE_MESSAGE0 = "OLED %1 %2 Triangle %3 x1 %4 y1 %5 x2 %6 y2 %7 x3 %8 y3 %9";
Blockly.Msg.ESP32_DISPLAY_SHAPE_TRIANGLE_TOOLTIP = "";

Blockly.Msg.ESP32_RGB_0 = "0 #";
Blockly.Msg.ESP32_RGB_1 = "1 #";
Blockly.Msg.ESP32_RGB_2 = "2 #";
Blockly.Msg.ESP32_RGB_ALL = "All";

Blockly.Msg.ESP32_SET_RGB_LIST_COLOR_MESSAGE0 = "setting %1 RGB light-emitting %2";
Blockly.Msg.ESP32_SET_RGB_LIST_COLOR_TOOLTIP = "Primary 1/30 The initial brightness is better marked by the difference in colors.";

Blockly.Msg.ESP32_SET_RGB_LIST_NUMBER_MESSAGE0 = "setting %1 RGB light-emitting R %2 G %3 B %4";
Blockly.Msg.ESP32_SET_RGB_LIST_NUMBER_TOOLTIP = "Primary 1/30 The initial brightness is better marked by the difference in colors.";

Blockly.Msg.ESP32_OFF_RGB_LIST_MESSAGE0 = "Close %1 RGB Light";
Blockly.Msg.ESP32_OFF_RGB_LIST_TOOLTIP = "";

Blockly.Msg.ESP32_MUSIC_PLAY_MESSAGE0 = "play %1 Pin %2";
Blockly.Msg.ESP32_MUSIC_PLAY_TOOLTIP = "playback";

Blockly.Msg.ESP32_MUSIC_PLAY_UNTIL_END_MESSAGE0 = "Play music %1 Until it’s done, Pin %2";
Blockly.Msg.ESP32_MUSIC_PLAY_UNTIL_END_TOOLTIP = "playback";

Blockly.Msg.ESP32_MUSIC_GE_CHANG_ZU_GUO = "Sing the country";
Blockly.Msg.ESP32_MUSIC_DONG_FANG_HONG = "East red";
Blockly.Msg.ESP32_MUSIC_CAI_YUN_ZHUI_YUE = "Clouds chasing the Moon";
Blockly.Msg.ESP32_MUSIC_ZOU_JIN_XIN_SHI_DAI = "*Entering a new era*";
Blockly.Msg.ESP32_MUSIC_MO_LI_HUA = "Jasmine";
Blockly.Msg.ESP32_MUSIC_YI_MENG_SHAN_XIAO_DIAO = "A monk is a little tune";

Blockly.Msg.wulinkpython_display_vline_MESSAGE0 = "OLED %1 Vertical line %2 x %3  y %4 Length %5";
Blockly.Msg.wulinkpython_display_vline_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_line_MESSAGE0 = "OLED %1 Line %2 x1 %3  y1 %4 to x2 %5 y2 %6";
Blockly.Msg.wulinkpython_display_line_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_rect_MESSAGE0 = "OLED %1 frame %2 x %3 y %4 width %5 High %6";
Blockly.Msg.wulinkpython_display_rect_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_RoundRect_MESSAGE0 = "OLED %1 Arc Angle Border %2 x %3  y %4 width %5 High %6 radius %7";
Blockly.Msg.wulinkpython_display_RoundRect_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_fill_rect_MESSAGE0 = "OLED %1 rectangle %2 x %3 y %4 width %5 High %6 ";
Blockly.Msg.wulinkpython_display_fill_rect_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_fill_circle_MESSAGE0 = "OLED %1 A solid circle %2 x %3  y %4 radius %5";
Blockly.Msg.wulinkpython_display_fill_circle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_circle_MESSAGE0 = "OLED %1 Empty circle %2 x %3  y %4 radius %5";
Blockly.Msg.wulinkpython_display_circle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_triangle_MESSAGE0 = "OLED %1 Empty triangle %2 x %3  y %4 x2 %5  y2 %6 x3 %7  y3 %8";
Blockly.Msg.wulinkpython_display_triangle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_fill_triangle_MESSAGE0 = "OLED %1 Solid triangle %2 x %3  y %4 x2 %5  y2 %6 x3 %7  y3 %8";
Blockly.Msg.wulinkpython_display_fill_triangle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_Bitmap_MESSAGE0 = "OLED %1 picture X %2 Y %3 width %4 height %5 data HEX %6";
Blockly.Msg.wulinkpython_display_Bitmap_TOOLTIP = "Data 16 location-figure, indicated OLED-screen";

Blockly.Msg.ESP32_GET_PBM_DATA_MESSAGE0 = "Obtaining an internal image %1 Mode %2";
Blockly.Msg.ESP32_GET_PBM_DATA_TOOLTIP =
    "Supports single-color image files in format *.pbm or *,bmp, extracts the data of the image file of the specified path and returns the metagroup object.";
Blockly.Msg.ESP32_GET_PBM_DATA_HELPURL = "https://mpython.readthedocs.io/zh/master/library/mPython/gui.html#image";

Blockly.Msg.ESP32_GET_PBM_DATA_CUSTOM_MESSAGE0 = "Setup %1 Mode %2";

Blockly.Msg.ESP32_DISPLAY_PBM_DATA_MESSAGE0 = "point-point x %1 y %2 picture %3";
Blockly.Msg.ESP32_DISPLAY_PBM_DATA_TOOLTIP = "Nechronous image files, supportive *.pbm or *, format bmp";
Blockly.Msg.ESP32_DISPLAY_PBM_DATA_HELPURL = "https://mpython.readthedocs.io/zh/master/library/mPython/gui.html#image";

Blockly.Msg.ESP32_BITMAP_FROM_FILE_MESSAGE0 = "point-point x %1 y %2 picture %5 width %3 High %4";
Blockly.Msg.ESP32_BITMAP_FROM_FILE_TOOLTIP = "";
Blockly.Msg.ESP32_BITMAP_FROM_FILE_HELPURL = "";

Blockly.Msg.wulinkpython_horizontal = "Horizontally";
Blockly.Msg.wulinkpython_vertical = "Vertically";
Blockly.Msg.wulinkpython_display_FrameBuffer_MESSAGE0 = "Build a frame of Lists %1 length %2 width %3 Scanning mode %4";
Blockly.Msg.wulinkpython_display_FrameBuffer_TOOLTIP = "Create a cash register 128x64 to store a frame using an image to extract a list of model data.";
/*
Blockly.Msg.ESP32_DISPLAY_DIGIFACE_FONT_MESSAGE0 = '在坐标 x %1  y %2 显示数码管字体 %3 大小 %4';
Blockly.Msg.ESP32_DISPLAY_DIGIFACE_FONT_TOOLTIP = '';
Blockly.Msg.ESP32_DISPLAY_DIGIFACE_FONT_HELPURL = '';
*/
Blockly.Msg.ESP32_FONT_DIGIFACE_11 = "Simulation of the indicator 11 pixel";
Blockly.Msg.ESP32_FONT_DIGIFACE_16 = "Simulation of the indicator 16 pixel";
Blockly.Msg.ESP32_FONT_DIGIFACE_21 = "Simulation of the indicator 21 pixel";
Blockly.Msg.ESP32_FONT_DIGIFACE_30 = "Simulation of the indicator 30 pixel";
Blockly.Msg.ESP32_FONT_DIGIFACE_44 = "Simulation of the indicator 44 pixel";
Blockly.Msg.ESP32_FONT_DIGIFACE_IT_30 = "Imitate LED italic 30 pixel";
Blockly.Msg.ESP32_FONT_DIGIFACE_IT_42 = "Imitate LED italic 42 pixel";
Blockly.Msg.ESP32_FONT_DVSM_12 = "DejaVu Sans Mono 12 pixel";
Blockly.Msg.ESP32_FONT_DVSM_16 = "DejaVu Sans Mono 16 pixel";
Blockly.Msg.ESP32_FONT_DVSM_21 = "DejaVu Sans Mono 21 pixel";
Blockly.Msg.ESP32_FONT_DVSMB_12 = "DejaVu Sans Mono in 12 pixels";
Blockly.Msg.ESP32_FONT_DVSMB_16 = "DejaVu Sans Mono in 16 pixels";
Blockly.Msg.ESP32_FONT_DVSMB_21 = "DejaVu Sans Mono in 21 pixel";

Blockly.Msg.ESP32_FONT_WRAP = "lineage";
Blockly.Msg.ESP32_FONT_NO_WRAP = "No transfer";

Blockly.Msg.ESP32_FACE_1 = "heart";
Blockly.Msg.ESP32_FACE_2 = "Heart (small-sized)";
Blockly.Msg.ESP32_FACE_3 = "joyful";
Blockly.Msg.ESP32_FACE_4 = "Smile";
Blockly.Msg.ESP32_FACE_5 = "Sadness";
Blockly.Msg.ESP32_FACE_6 = "Confusion";
Blockly.Msg.ESP32_FACE_7 = "Anger";
Blockly.Msg.ESP32_FACE_8 = "Son";
Blockly.Msg.ESP32_FACE_9 = "Surprise";
Blockly.Msg.ESP32_FACE_10 = "Stupidity";
Blockly.Msg.ESP32_FACE_11 = "Delight";
Blockly.Msg.ESP32_FACE_12 = "Boredom";
Blockly.Msg.ESP32_FACE_ROCK = "Rock";
Blockly.Msg.ESP32_FACE_PAPER = "Fabric";
Blockly.Msg.ESP32_FACE_SCISSORS = "scissors";
Blockly.Msg.ESP32_FACE_ROCK_S = "Rock (small-sized)";
Blockly.Msg.ESP32_FACE_PAPER_S = "(small-sized)";
Blockly.Msg.ESP32_FACE_SCISSORS_S = "Scissors (small-scale)";

Blockly.Msg.ESP32_DISPLAY_FONT_MESSAGE0 = "Point x %1 y %2 Display %3 how %4 Fonts %5";
Blockly.Msg.ESP32_DISPLAY_FONT_TOOLTIP = "";
Blockly.Msg.ESP32_DISPLAY_FONT_HELPURL = "";

Blockly.Msg.wulinkpython_front = "Straight";
Blockly.Msg.wulinkpython_reverse = "Inversion";
Blockly.Msg.wulinkpython_display_blit_MESSAGE0 = "Show frames of coordinates x %1  y %2";
Blockly.Msg.wulinkpython_display_blit_TOOLTIP = "";

Blockly.Msg.wulinkpython_front_reverse_MESSAGE0 = "Pixels bit %1";
Blockly.Msg.wulinkpython_front_reverse_TOOLTIP = "Before you put it out";

Blockly.Msg.wulinkpython_images_append_MESSAGE0 = "Animated display with personnel numbers %1 period %2 length %3 width %4";
Blockly.Msg.wulinkpython_images_append_TOOLTIP =
    "Image pbm, loaded mPython, should be named IMAGE. Suffix number pb m. e. g. IMADE.1.pbm. Number of frames 7 s 1 by 7.";

Blockly.Msg.wulinkpython_button_is_pressed_MESSAGE0 = "Button %1 Pressed";
Blockly.Msg.wulinkpython_button_is_pressed_TOOLTIP = "";

Blockly.Msg.wulinkpython_button_both_pressed_MESSAGE0 = "AB Press the buttons";
Blockly.Msg.wulinkpython_button_both_pressed_TOOLTIP = "";

Blockly.Msg.wulinkpython_touchPad_value_MESSAGE0 = "Button %1 Touched";
Blockly.Msg.wulinkpython_touchPad_value_TOOLTIP = "";

Blockly.Msg.wulinkpython_touchPad_value_num_MESSAGE0 = "Button %1 Touch the value";
Blockly.Msg.wulinkpython_touchPad_value_num_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_DS18B20_MESSAGE0 = "DS18B20 Waterproof temperature sensors output %1";
Blockly.Msg.wulinkpython_read_DS18B20_TOOLTIP = "";
Blockly.Msg.wulinkpython_read_DS18B20_HELPURL = "https://haohaodada.com/new/learning_show.php?id=387";

Blockly.Msg.wulinkpython_read_NTC_MESSAGE0 = "NTC temperature sensor %1";
Blockly.Msg.wulinkpython_read_NTC_TOOLTIP = "";
Blockly.Msg.wulinkpython_read_NTC_HELPURL = "";

Blockly.Msg.wulinkpython_set_relay_MESSAGE0 = "Set the numerical value of the relay for %1";
Blockly.Msg.wulinkpython_set_relay_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_analog_MESSAGE0 = "Read pin %1 analogue";
Blockly.Msg.wulinkpython_read_analog_TOOLTIP = "The result 0~4095";

Blockly.Msg.wulinkpython_read_voltage_MESSAGE0 = "Read pin %1 Value of pressure (uV)";
Blockly.Msg.wulinkpython_read_analog_TOOLTIP = "0~3300 in uV";

Blockly.Msg.wulinkpython_set_analog_MESSAGE0 = "Configure pin %2 duty cycle %1";
Blockly.Msg.wulinkpython_set_analog_TOOLTIP =
    "Cycle range 0-1023, default 1 kHz.\nAnybody GPS maybe PWM-knife, numbering GPIO, only 4-x radial PWm may be open.";
Blockly.Msg.wulinkpython_set_pwm_MESSAGE0 = "Configure pin %2 frequency %1 duty cycle %3";
Blockly.Msg.wulinkpython_set_pwm_TOOLTIP =
    "Frequency range 1Hz~40MHz, fill-up 0~1023.\nAnybody GPS maybe PWM-knife, numbering GPIO, only 4-x radial PWm may be open.";

Blockly.Msg.wulinkpython_set_analog_led_MESSAGE0 = "Settings LED Ease of ease (0~100) %1 in %2";
Blockly.Msg.wulinkpython_set_frequency_MESSAGE0 = "Configure pin %2 frequency %1 duty cycle %3";
Blockly.Msg.wulinkpython_set_frequency_TOOLTIP = "The output of the simulation is a signal, exit-out IO GPIO, outputs a given voltage value or PWM.";

Blockly.Msg.wulinkpython_set_RGB_MESSAGE0 = "setting %1 № RGB light-emitting R %2 G %3 B %4";
Blockly.Msg.wulinkpython_set_RGB_TOOLTIP = "Primary 1/30 The initial brightness is better marked by the difference in colors.";

Blockly.Msg.wulinkpython_set_RGB_color_MESSAGE0 = "setting %1 № RGB light-emitting %2";
Blockly.Msg.wulinkpython_set_RGB_color_TOOLTIP = "Primary 1/30 The initial brightness is better marked by the difference in colors.";

Blockly.Msg.wulinkpython_set_RGB_all_MESSAGE0 = "Setup RGB light-emitting R %1 G %2 B %3";
Blockly.Msg.wulinkpython_set_RGB_all_TOOLTIP = "Primary 1/30 The initial brightness is better marked by the difference in colors.";

Blockly.Msg.wulinkpython_set_RGB_color_all_MESSAGE0 = "Setup RGB light-emitting %1";
Blockly.Msg.wulinkpython_set_RGB_color_all_TOOLTIP = "Primary 1/30 The initial brightness is better marked by the difference in colors.";

Blockly.Msg.wulinkpython_fresh_RGB_MESSAGE0 = "RGB Lighting installations are efficient";
Blockly.Msg.wulinkpython_fresh_RGB_TOOLTIP = "";

Blockly.Msg.wulinkpython_off_RGB_MESSAGE0 = "Close RGB Light";
Blockly.Msg.wulinkpython_off_RGB_TOOLTIP = "";

Blockly.Msg.wulinkpython_buzz_state_MESSAGE0 = "Stop playing music";
Blockly.Msg.wulinkpython_buzz_state_TOOLTIP = "";

Blockly.Msg.wulinkpython_buzz_freq_MESSAGE0 = "Play continuous tunes %1 Pin %2";
Blockly.Msg.wulinkpython_buzz_freq_TOOLTIP = "";

Blockly.Msg.wulinkpython_buzz_tone_MESSAGE0 = "play out %1";
Blockly.Msg.wulinkpython_buzz_tone_TOOLTIP = "";

Blockly.Msg.ESP32_MUSIC_TONE_TEMPO_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_TONE_TEMPO_TOOLTIP = "By default: mPython P6 pin GPIO";
Blockly.Msg.ESP32_MUSIC_TONE_TEMPO_MESSAGE0 = "Play games %1 Pin %2";

Blockly.Msg.ESP32_MUSIC_TONE_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_TONE_TOOLTIP = "";
Blockly.Msg.ESP32_MUSIC_TONE_MESSAGE0 = "Sounds like it %1";

Blockly.Msg.ESP32_MUSIC_MUSICAL_NOTE_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_MUSICAL_NOTE_TOOLTIP = "";
Blockly.Msg.ESP32_MUSIC_MUSICAL_NOTE_MESSAGE0 = "note %1 beat %2";

Blockly.Msg.ESP32_MUSIC_TICK_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_TICK_TOOLTIP = "";
Blockly.Msg.ESP32_MUSIC_TICK_MESSAGE0 = "beat %1";

Blockly.Msg.ESP32_4_LINES_HELPURL = "";
Blockly.Msg.ESP32_4_LINES_TOOLTIP = "";
Blockly.Msg.ESP32_4_LINES_MESSAGE0 = "%1";

Blockly.Msg.NUMBER_1 = "1";
Blockly.Msg.NUMBER_1_2 = "1/2";
Blockly.Msg.NUMBER_1_4 = "1/4";
Blockly.Msg.NUMBER_2 = "2";
Blockly.Msg.NUMBER_4 = "4";

Blockly.Msg.wulinkpython_read_sound_MESSAGE0 = "Sound value";
Blockly.Msg.wulinkpython_read_sound_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_light_MESSAGE0 = "Light value";
Blockly.Msg.wulinkpython_read_light_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_pir_MESSAGE0 = "Infrared";
Blockly.Msg.wulinkpython_read_pir_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_ntc_MESSAGE0 = "Temperature NTC heater";
Blockly.Msg.wulinkpython_read_ntc_TOOLTIP = "";

Blockly.Msg.wulinkpython_accelerometer_get_MESSAGE0 = "%1 axis-speed";
Blockly.Msg.wulinkpython_accelerometer_get_TOOLTIP = "";
Blockly.Msg.wulinkpython_accelerometer_get_z_MESSAGE0 = "Z axis-speed";
Blockly.Msg.wulinkpython_accelerometer_get_z_TOOLTIP = "";
Blockly.Msg.wulinkpython_accelerometer_get_y_MESSAGE0 = "Y axis-speed";
Blockly.Msg.wulinkpython_accelerometer_get_y_TOOLTIP = "";
Blockly.Msg.wulinkpython_accelerometer_get_x_MESSAGE0 = "X axis-speed";
Blockly.Msg.wulinkpython_accelerometer_get_x_TOOLTIP = "";

Blockly.Msg.ESP32_ACCELEROMETER_RANGE_2G = "±2g";
Blockly.Msg.ESP32_ACCELEROMETER_RANGE_4G = "±4g";
Blockly.Msg.ESP32_ACCELEROMETER_RANGE_8G = "±8g";
Blockly.Msg.ESP32_ACCELEROMETER_RANGE_16G = "±16g";

Blockly.Msg.ESP32_ACCELEROMETER_RES_10_BIT = "10bits";
Blockly.Msg.ESP32_ACCELEROMETER_RES_12_BIT = "12bits";
Blockly.Msg.ESP32_ACCELEROMETER_RES_14_BIT = "14bits";

Blockly.Msg.ESP32_ACCELEROMETER_SET_RANGE_TOOLTIP = "Set the acceleration range, default ±2g.";
Blockly.Msg.ESP32_ACCELEROMETER_SET_RANGE_MESSAGE0 = "Set the acceleration range to %1";

Blockly.Msg.ESP32_ACCELEROMETER_SET_RESOLUSTION_TOOLTIP = "Set the acceleration resolution, default 10 bit.";
Blockly.Msg.ESP32_ACCELEROMETER_SET_RESOLUSTION_MESSAGE0 = "Acceleration of authorization %1";

Blockly.Msg.ESP32_ACCELEROMETER_SET_OFFSET_TOOLTIP =
    "Calibration accelerometer. 3 hatchet (x,y,z) Deflection of accelerator.\nIn general, calibration is not required and only if there is a significant deviation of acceleration.\nx, y, z To adjust the dividing value, Unlimited scope ±1g.\nNote: calibration data will not be stored after the power is turned off.";
Blockly.Msg.ESP32_ACCELEROMETER_SET_OFFSET_MESSAGE0 = "Value of calibration acceleration %1 X axis-shift %2 Y axis-shift %3 Z axis-shift %4";

Blockly.Msg.ESP32_MAGNETIC_GET_AXIS_TOOLTIP = "Only for mPython version 2.0 newer";
Blockly.Msg.ESP32_MAGNETIC_GET_AXIS_MESSAGE0 = "%1 magnetic";

Blockly.Msg.ESP32_MAGNETIC_GET_HEADING_TOOLTIP = "Only for mPython version 2.0 newer";
Blockly.Msg.ESP32_MAGNETIC_GET_HEADING_MESSAGE0 = "Compass direction";

Blockly.Msg.ESP32_MAGNETIC_CALIBRATE_TOOLTIP = "Only for mPython version 2.0 newer";
Blockly.Msg.ESP32_MAGNETIC_CALIBRATE_MESSAGE0 = "Calibration compass";

Blockly.Msg.ESP32_MAGNETIC_PEELING_TOOLTIP = "Only for mPython version 2.0 newer";
Blockly.Msg.ESP32_MAGNETIC_PEELING_MESSAGE0 = "Remove the magnetic field of the current environment";

Blockly.Msg.ESP32_MAGNETIC_GET_FIELD_STRENGTH_TOOLTIP = "Only for mPython version 2.0 newer";
Blockly.Msg.ESP32_MAGNETIC_GET_FIELD_STRENGTH_MESSAGE0 = "Magnetic force";

Blockly.Msg.ESP32_TILT_ANGLE_HELPURL = "";
Blockly.Msg.ESP32_TILT_ANGLE_TOOLTIP = "";
Blockly.Msg.ESP32_TILT_ANGLE_MESSAGE0 = "%1 Axis tilt";

Blockly.Msg.wulinkpython_random_choice_MESSAGE0 = "Return of the accidental entrance %1";
Blockly.Msg.wulinkpython_random_choice_TOOLTIP = "Returns random items to a list or string in a format String";

Blockly.Msg.MACHINE_TIME_PULSE_US_HELPURL = "";
Blockly.Msg.MACHINE_TIME_PULSE_US_MESSAGE0 = "%1 external %2 Duration of electricity level (µs)";
Blockly.Msg.MACHINE_TIME_PULSE_US_TOOLTIP = "";

Blockly.Msg.wulinkpython_i2c_init_MESSAGE0 = "Initialization I2C Speed, baud %1";
Blockly.Msg.wulinkpython_i2c_init_TOOLTIP = "SCL Pin 19,SDA Pin 20, From the inside out OLED Share with the accelerator sensors I2C tire";

Blockly.Msg.wulinkpython_dev_i2c_init_MESSAGE0 = "Hardware I2C SCL %2 SDA %3 Speed, baud %1";
Blockly.Msg.wulinkpython_dev_i2c_init_TOOLTIP = "SCL Pin IO05,SDA Pin IO04, internal OLED general I2C tire";
Blockly.Msg.wulinkpython_dev_i2c_init_HELPURL = "";

Blockly.Msg.wulinkpython_i2c_read_write_MESSAGE0 = "Hardware I2C Address %1 Write it down %2";
Blockly.Msg.wulinkpython_i2c_read_write_TOOLTIP = "Address:Number\nOriginal: Number, String";

Blockly.Msg.wulinkpython_i2c_readfrom_MESSAGE0 = "Hardware I2C Address %1 Read bytes quantity %2";
Blockly.Msg.wulinkpython_i2c_readfrom_TOOLTIP = "Address:Number\nReturn: data-line";

Blockly.Msg.wulinkpython_i2c_scan_TOOLTIP = "Returns a massive object";
Blockly.Msg.wulinkpython_i2c_scan_MESSAGE0 = "Search results I²C";

Blockly.Msg.wulinkpython_dev_softi2c_init_MESSAGE0 = "programmatic I2C %4 SCL %2 SDA %3 Speed, baud %1";
Blockly.Msg.wulinkpython_dev_softi2c_init_TOOLTIP = "SCL Pin IO05,SDA Pin IO04, internal OLED general I2C tire";
Blockly.Msg.wulinkpython_dev_softi2c_init_HELPURL = "";

Blockly.Msg.wulinkpython_softi2c_read_write_MESSAGE0 = "programmatic I2C %3 Address %1 Write it down %2";
Blockly.Msg.wulinkpython_softi2c_read_write_TOOLTIP = "Address:Number\nOriginal: Number, String";

Blockly.Msg.wulinkpython_softi2c_readfrom_MESSAGE0 = "programmatic I2C %3 Address %1 Read bytes quantity %2";
Blockly.Msg.wulinkpython_softi2c_readfrom_TOOLTIP = "Address:Number\nReturn: data-line";

Blockly.Msg.wulinkpython_softi2c_scan_TOOLTIP = "Returns a massive object";
Blockly.Msg.wulinkpython_softi2c_scan_MESSAGE0 = "programmatic I2C %1 search";

Blockly.Msg.wulinkpython_print_MESSAGE0 = "Debugging the exit %1";
Blockly.Msg.wulinkpython_print_TOOLTIP = "Debugging through UART, output";

Blockly.Msg.ESP32_PRINT_TO_CHART_TOOLTIP = "";
Blockly.Msg.ESP32_PRINT_TO_CHART_EMPTY_TITLE = "Put the data on the chart";
Blockly.Msg.ESP32_PRINT_TO_CHART_INPUT_WITH = "Put the data on the chart";
Blockly.Msg.ESP32_PRINT_TO_CHART_ITEM_TITLE = "Data";
Blockly.Msg.ESP32_PRINT_TO_CHART_ITEM_TOOLTIP = "";
Blockly.Msg.ESP32_PRINT_TO_CHART_CONTAINER_TITLE_ADD = "Content of the data";
Blockly.Msg.ESP32_PRINT_TO_CHART_CONTAINER_TOOLTIP = "";

Blockly.Msg.ESP32_INIT_CHART_TOOLTIP = "";
Blockly.Msg.ESP32_INIT_CHART_EMPTY_TITLE = "plot";
Blockly.Msg.ESP32_INIT_CHART_INPUT_WITH = "plot";
Blockly.Msg.ESP32_INIT_CHART_ITEM_TITLE = "Name of name";
Blockly.Msg.ESP32_INIT_CHART_ITEM_TOOLTIP = "";
Blockly.Msg.ESP32_INIT_CHART_CONTAINER_TITLE_ADD = "Title of the data column";
Blockly.Msg.ESP32_INIT_CHART_CONTAINER_TOOLTIP = "";

Blockly.Msg.ESP32_MS = "ms";
Blockly.Msg.ESP32_US = "µs";

Blockly.Msg.ESP32_TIME_DIFFERENCE_HELPURL = "";
Blockly.Msg.ESP32_TIME_DIFFERENCE_MESSAGE0 = "Get a margin in two hours %1 Less %2";
Blockly.Msg.ESP32_TIME_DIFFERENCE_TOOLTIP = "Measurement of the cycle between ticks_ms(), tiks_us()";

Blockly.Msg.ESP32_TYPE_HELPURL = "";
Blockly.Msg.ESP32_TYPE_MESSAGE0 = "Value %1 Type";
Blockly.Msg.ESP32_TYPE_TOOLTIP = "";

Blockly.Msg.ESP32_TYPE_IS_HELPURL = "";
Blockly.Msg.ESP32_TYPE_IS_MESSAGE0 = "Value %1 Like, there is %2";
Blockly.Msg.ESP32_TYPE_IS_TOOLTIP = "";

Blockly.Msg.ESP32_EVAL_HELPURL = "";
Blockly.Msg.ESP32_EVAL_MESSAGE0 = "Calculate expression %1 Outcomes";
Blockly.Msg.ESP32_EVAL_TOOLTIP = "Calculates the expression of the line and returns the result";

Blockly.Msg.ESP32_RETURN_HELPURL = "";
Blockly.Msg.ESP32_RETURN_MESSAGE0 = "Back up %1";
Blockly.Msg.ESP32_RETURN_TOOLTIP = "";

Blockly.Msg.ESP32_WIFI_ALL_CONFIG_HELPURL = "";
Blockly.Msg.ESP32_WIFI_ALL_CONFIG_MESSAGE0 = "Configuration information Wi-Fi";
Blockly.Msg.ESP32_WIFI_ALL_CONFIG_TOOLTIP = "Returns all configuration information Wi-Fi metagroup";

Blockly.Msg.ESP32_WIFI_AP_ALL_CONFIG_HELPURL = "";
Blockly.Msg.ESP32_WIFI_AP_ALL_CONFIG_MESSAGE0 = "AP Setup mode";
Blockly.Msg.ESP32_WIFI_AP_ALL_CONFIG_TOOLTIP = "Returns all information about the configuration of the mode AP metagroup";

Blockly.Msg.ESP32_WIFI_ISCONNECTED_HELPURL = "";
Blockly.Msg.ESP32_WIFI_ISCONNECTED_MESSAGE0 = "Connected to Wi-Fi";
Blockly.Msg.ESP32_WIFI_ISCONNECTED_TOOLTIP = "";

Blockly.Msg.ESP32_INIT_ASSISTANT_WIFI_HELPURL = "";
Blockly.Msg.ESP32_INIT_ASSISTANT_WIFI_MESSAGE0 = "Wi-Fi Connecting the Voice Assistant Wi-Fi Name %1 Password %2";
Blockly.Msg.ESP32_INIT_ASSISTANT_WIFI_TOOLTIP = "Mpython, pass on WIF voice-assisted UART.";

Blockly.Msg.ESP32_INIT_ASSISTANT_PROFILE_HELPURL = "";
Blockly.Msg.ESP32_INIT_ASSISTANT_PROFILE_TOOLTIP = "Files must be uploaded to the board primarily in the file system.";
Blockly.Msg.ESP32_INIT_ASSISTANT_PROFILE_MESSAGE0 = "Read the Voice Assistant Text File %1";

Blockly.Msg.ESP32_MACHINE_RESET_HELPURL = "";
Blockly.Msg.ESP32_MACHINE_RESET_MESSAGE0 = "Reset";
Blockly.Msg.ESP32_MACHINE_RESET_TOOLTIP = "The press is external RESET The key effect is the same.";

Blockly.Msg.ESP32_M1M2_LED_OFF_HELPURL = "";
Blockly.Msg.ESP32_M1M2_LED_OFF_MESSAGE0 = "Extension Turn off the lights %1";
Blockly.Msg.ESP32_M1M2_LED_OFF_TOOLTIP = "";

Blockly.Msg.ESP32_M1M2_LED_ON_HELPURL = "";
Blockly.Msg.ESP32_M1M2_LED_ON_MESSAGE0 = "Extension of the lamps %1 Brightness %2";
Blockly.Msg.ESP32_M1M2_LED_ON_TOOLTIP = "";

Blockly.Msg.ESP32_MUSIC_PIN_P6 = "By default";
Blockly.Msg.ESP32_MUSIC_PIN_P6_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_PIN_P6_MESSAGE0 = "%1";
Blockly.Msg.ESP32_MUSIC_PIN_P6_TOOLTIP = "";

Blockly.Msg.ESP32_SLEEP_MESSAGE0 = "Waiting %1 %2";
Blockly.Msg.ESP32_SLEEP_TOOLTIP =
    "Please wait, until you start the next command.\n1 s (s) = 1,000 ms (ms)\n1 sack(s) = 1 000 000 microscopic (ms)\nms, character ms (millisecond)\nMicroseconds, character μs (microsecret)";

//Blockly.Msg.MICROBIT_MICROBIT_SLEEP_MESSAGE0 = '等待 %1 %2';
//Blockly.Msg.MICROBIT_MICROBIT_SLEEP_TOOLTIP = '在进行下一个命令前，等待设定的时间。\n1秒(s) = 1,000毫秒(ms)\n1秒(s) = 1,000,000微秒(μs)\n毫秒，符号ms（millisecond）\n微秒，符号μs（microsecond）';
//Blockly.Msg.MICROBIT_MICROBIT_SLEEP_HELPURL = 'https://microbit-micropython.readthedocs.io/en/latest/microbit.html#microbit.sleep';
Blockly.Msg.MICROBIT_MICROBIT_RUNNING_TIME_MESSAGE0 = "Time to run";
Blockly.Msg.MICROBIT_MICROBIT_RUNNING_TIME_TOOLTIP = "Implementation time (ms) after accessing the switch or resetting.";
Blockly.Msg.MICROBIT_MICROBIT_RUNNING_TIME_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/microbit.html#microbit.running_time";
Blockly.Msg.MICROBIT_MICROBIT_TEMPERATURE_MESSAGE0 = "Temperature";
Blockly.Msg.MICROBIT_MICROBIT_TEMPERATURE_TOOLTIP = "Get a temperature (°C) microscopic: bit.";
Blockly.Msg.MICROBIT_MICROBIT_TEMPERATURE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/microbit.html#microbit.temperature";
Blockly.Msg.MICROBIT_MUSIC_PLAY_BUILT_IN_MESSAGE0 = "play %1 Waiting %2 Cycle %3 Pin %4";
Blockly.Msg.MICROBIT_MUSIC_PLAY_BUILT_IN_TOOLTIP = "Playing embedded music, setting the waiting mode and replaying.";
Blockly.Msg.MICROBIT_MUSIC_PLAY_BUILT_IN_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#built-in-melodies";
Blockly.Msg.MICROBIT_MUSIC_PITCH_MESSAGE0 = "play out %1 %2 Delay %3 ms %4";
Blockly.Msg.MICROBIT_MUSIC_PITCH_TOOLTIP = "Plays melodies in a set period of time.";
Blockly.Msg.MICROBIT_MUSIC_PITCH_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.pitch";
Blockly.Msg.MICROBIT_MUSIC_PLAY_LIST_OF_NOTES_MESSAGE0 = "Pin %5 Play in Notes List %1 Waiting %2 Cycle %4";
Blockly.Msg.MICROBIT_MUSIC_PLAY_LIST_OF_NOTES_TOOLTIP =
    "Playing the note list, like-minded C4:4, G4:8, line-form. Default — P6 pin GPIO mPython";
Blockly.Msg.MICROBIT_MUSIC_PLAY_LIST_OF_NOTES_HELPURL =
    "https://mpython.readthedocs.io/zh/latest/tutorials/basics/buzz.html";
Blockly.Msg.MICROBIT_MUSIC_RESET_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.reset";
Blockly.Msg.MICROBIT_MUSIC_RESET_MESSAGE0 = "Restoring Musical Settings";
Blockly.Msg.MICROBIT_MUSIC_RESET_TOOLTIP = "Restores all the music settings (rhythm, step-cycle) default.";
Blockly.Msg.MICROBIT_MUSIC_STOP_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.stop";
Blockly.Msg.MICROBIT_MUSIC_STOP_MESSAGE0 = "Stop playing music %1";
Blockly.Msg.MICROBIT_MUSIC_STOP_TOOLTIP = "Default - It’s a loader mPython";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_MESSAGE0 = "Duration of the share 1/%1 note, minute-on-minute %2";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_TOOLTIP =
    "Set the speed of reproduction (symphony).A number of tics is a single shot, number of times played per minute (BPM minutely).";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.set_tempo";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_SPEED_MESSAGE0 = "Set the speed of the game %1 once";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_SPEED_TOOLTIP = "4 The split is the same, how 1 Shoot, Default for node account per minute 120, equals 1 Multiplier speed";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_SPEED_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.set_tempo";
Blockly.Msg.MICROBIT_MUSIC_GET_TEMPO_MESSAGE0 = "Current bit";
Blockly.Msg.MICROBIT_MUSIC_GET_TEMPO_TOOLTIP = "Get the current bit: tics-per-impact, beat-per-minute (BPM).";
Blockly.Msg.MICROBIT_MUSIC_GET_TEMPO_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.get_tempo";
Blockly.Msg.MICROBIT_NEOPIXEL_INITIALISE_MESSAGE0 = "Use Conclusion %1 Control, neopixel Colored lamps %2 ";
Blockly.Msg.MICROBIT_NEOPIXEL_INITIALISE_TOOLTIP = "Manages colored non-oxyxel lamps. You need to set the number of colored lamps of non-oxels and control the legs.";
Blockly.Msg.MICROBIT_NEOPIXEL_INITIALISE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#neopixel.NeoPixel";
Blockly.Msg.MICROBIT_NEOPIXEL_CLEAR_MESSAGE0 = "Clear neopixels RGB-LED %1";
Blockly.Msg.MICROBIT_NEOPIXEL_CLEAR_TOOLTIP = "Clean all non-oxyx color lights";
Blockly.Msg.MICROBIT_NEOPIXEL_CLEAR_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#neopixel.NeoPixel.clear";
Blockly.Msg.MICROBIT_NEOPIXEL_SHOW_MESSAGE0 = "Display neopixels RGB-LED %1";
Blockly.Msg.MICROBIT_NEOPIXEL_SHOW_TOOLTIP = "It’s showing/Updates all non-oxyxel color lamps.";
Blockly.Msg.MICROBIT_NEOPIXEL_SHOW_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#neopixel.NeoPixel.show";
Blockly.Msg.MICROBIT_NEOPIXEL_SET_MESSAGE0 = "Neopixels Colour control %1 Location %2 Red %3 Green %4 Blue %5";
Blockly.Msg.MICROBIT_NEOPIXEL_SET_TOOLTIP = "Update this non-oxyx color red, green, blue (RGB)";
Blockly.Msg.MICROBIT_NEOPIXEL_SET_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#using-neopixels";
Blockly.Msg.MICROBIT_PIN_TOUCHED_MESSAGE0 = "Pin %1 Touched";
Blockly.Msg.MICROBIT_PIN_TOUCHED_TOOLTIP = "Bringing back the truth, if the withdrawal touch is recorded.";
Blockly.Msg.MICROBIT_PIN_TOUCHED_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitTouchPin.is_touched";
Blockly.Msg.MICROBIT_PIN_WAS_PRESSED_MESSAGE0 = "Pin %1 *Once touched*";
Blockly.Msg.MICROBIT_PIN_WAS_PRESSED_TOOLTIP = "Bringing back the truth, if the withdrawal touch is recorded.";
Blockly.Msg.MICROBIT_PIN_WAS_PRESSED_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitTouchPin.was_pressed";
Blockly.Msg.MICROBIT_PIN_GET_PRESSES_MESSAGE0 = "Pin %1 Number of touches";
Blockly.Msg.MICROBIT_PIN_GET_PRESSES_TOOLTIP = "Returns the number of touches, then zero.";
Blockly.Msg.MICROBIT_PIN_GET_PRESSES_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitTouchPin.get_presses";
Blockly.Msg.MICROBIT_PIN_READ_ANALOG_MESSAGE0 = "Read pin %1 Simulate tension";
Blockly.Msg.MICROBIT_PIN_READ_ANALOG_TOOLTIP = "It reads the input voltage GPIO-simulator.";
Blockly.Msg.MICROBIT_PIN_READ_ANALOG_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitAnalogDigitalPin.read_analog";
Blockly.Msg.MICROBIT_PIN_WRITE_ANALOG_MESSAGE0 = "Set up a simulator %1 To the suppressive leg %2";
Blockly.Msg.MICROBIT_PIN_WRITE_ANALOG_TOOLTIP = "Records the modeling parameter, pinpoint GPIO.";
Blockly.Msg.MICROBIT_PIN_WRITE_ANALOG_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitAnalogDigitalPin.write_analog";
Blockly.Msg.MICROBIT_PIN_READ_DIGITAL_MESSAGE0 = "Read pin %1 Numerical input";
Blockly.Msg.MICROBIT_PIN_READ_DIGITAL_TOOLTIP = "Reads digital input output GPIO (false).";
Blockly.Msg.MICROBIT_PIN_READ_DIGITAL_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitDigitalPin.read_digital";
Blockly.Msg.MICROBIT_PIN_WRITE_DIGITAL_MESSAGE0 = "Setup Digital Output %1 To the suppressive leg %2";
Blockly.Msg.MICROBIT_PIN_WRITE_DIGITAL_TOOLTIP = "Write a few numbers (real or false), pinpoint GPIO.";
Blockly.Msg.MICROBIT_PIN_WRITE_DIGITAL_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitDigitalPin.write_digital";
Blockly.Msg.MICROBIT_RADIO_ON_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.on";
Blockly.Msg.MICROBIT_RADIO_ON_MESSAGE0 = "Turn on the radio.";
Blockly.Msg.MICROBIT_RADIO_ON_TOOLTIP = "Opens the radio. Call clearly stated, It will consume more energy and take up more memory.";
Blockly.Msg.MICROBIT_RADIO_OFF_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.off";
Blockly.Msg.MICROBIT_RADIO_OFF_MESSAGE0 = "Turn off the radio.";
Blockly.Msg.MICROBIT_RADIO_OFF_TOOLTIP = "Turn off the radio, This will save you strength and memory.";
Blockly.Msg.MICROBIT_RADIO_CONFIG_MESSAGE0 =
    "Radio — length %1 %2 turn %3 %4 channel %5 %6 capacity %7 %8 address %9 %10 group %11 %12 speed %13";
Blockly.Msg.MICROBIT_RADIO_CONFIG_TOOLTIP =
    "Configuring wireless transmissions.\nLength means the maximum length of one message. ;\nThe queue indicates the number of messages, which may be stored in a message queue. ;\nWireless frequency, channel-finger ;\nPower means the power of a broadcast signal. ;\nAddress:32 bit-value ;\ngroup:8 bit-value (0-255);\nData transfer speed means data transfer speed.";
Blockly.Msg.MICROBIT_RADIO_CONFIG_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.config";
Blockly.Msg.MICROBIT_RADIO_RESET_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.reset";
Blockly.Msg.MICROBIT_RADIO_RESET_MESSAGE0 = "Reverse wireless broadcasting";
Blockly.Msg.MICROBIT_RADIO_RESET_TOOLTIP = "Restore wireless broadcast to default settings.";
Blockly.Msg.MICROBIT_RADIO_SEND_STRING_MESSAGE0 = "send out a message %1";
Blockly.Msg.MICROBIT_RADIO_SEND_STRING_TOOLTIP = "Radio message.";
Blockly.Msg.MICROBIT_RADIO_SEND_STRING_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.send";
Blockly.Msg.MICROBIT_RADIO_SEND_BYTES_MESSAGE0 = "Bytes %1";
Blockly.Msg.MICROBIT_RADIO_SEND_BYTES_TOOLTIP = "Radio bytes";
Blockly.Msg.MICROBIT_RADIO_SEND_BYTES_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.send";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_MESSAGE0 = "Get a message";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_TOOLTIP = "Get a message";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.receive";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_BYTES_MESSAGE0 = "byte";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_BYTES_TOOLTIP = "Getting bytes";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_BYTES_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.receive";
Blockly.Msg.MICROBIT_SPEECH_SAY_MESSAGE0 = "Say it %1";
Blockly.Msg.MICROBIT_SPEECH_SAY_TOOLTIP = "Try speaking English";
Blockly.Msg.MICROBIT_SPEECH_SAY_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/speech.html#speech.say";
Blockly.Msg.MICROBIT_SPEECH_PRONOUNCE_MESSAGE0 = "Read %1";
Blockly.Msg.MICROBIT_SPEECH_PRONOUNCE_TOOLTIP = "Exact pronunciation";
Blockly.Msg.MICROBIT_SPEECH_PRONOUNCE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/speech.html#phonemes";
Blockly.Msg.MICROBIT_SPEECH_SING_MESSAGE0 = "Sing %1";
Blockly.Msg.MICROBIT_SPEECH_SING_TOOLTIP = "Singing like a robot.";
Blockly.Msg.MICROBIT_SPEECH_SING_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/speech.html#singing";

//MENUS
Blockly.Msg.MICROBIT_GESTURE_SHAKE = "Shaking";
Blockly.Msg.MICROBIT_GESTURE_UP = "Up";
Blockly.Msg.MICROBIT_GESTURE_DOWN = "Down";
Blockly.Msg.MICROBIT_GESTURE_LEFT = "Left";
Blockly.Msg.MICROBIT_GESTURE_RIGHT = "Right";
Blockly.Msg.MICROBIT_GESTURE_FACE_UP = "Up";
Blockly.Msg.MICROBIT_GESTURE_FACE_DOWN = "Down!";
Blockly.Msg.MICROBIT_GESTURE_FREEFAIL = "Freely";
Blockly.Msg.MICROBIT_IMAGE_HEART = "heart";
Blockly.Msg.MICROBIT_IMAGE_HEART_SMALL = "Heart (small-sized)";
Blockly.Msg.MICROBIT_IMAGE_HAPPY = "joyful";
Blockly.Msg.MICROBIT_IMAGE_SMILE = "Smile";
Blockly.Msg.MICROBIT_IMAGE_SAD = "Sadness";
Blockly.Msg.MICROBIT_IMAGE_CONFUSED = "Confusion";
Blockly.Msg.MICROBIT_IMAGE_ANGRY = "Anger";
Blockly.Msg.MICROBIT_IMAGE_ASLEEP = "Son";
Blockly.Msg.MICROBIT_IMAGE_SUPRISED = "Surprise";
Blockly.Msg.MICROBIT_IMAGE_SILLY = "Stupidity";
Blockly.Msg.MICROBIT_IMAGE_FABULOUS = "Delight";
Blockly.Msg.MICROBIT_IMAGE_MEH = "Boredom";
Blockly.Msg.MICROBIT_IMAGE_YES = "Yes";
Blockly.Msg.MICROBIT_IMAGE_NO = "No";
Blockly.Msg.MICROBIT_IMAGE_CLOCK12 = "12 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK11 = "11 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK10 = "10 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK9 = "9 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK8 = "8 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK7 = "7 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK6 = "6 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK5 = "5 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK4 = "4 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK3 = "3 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK2 = "2 point";
Blockly.Msg.MICROBIT_IMAGE_CLOCK1 = "1 point";
Blockly.Msg.MICROBIT_IMAGE_ARROW_N = "Arrow North";
Blockly.Msg.MICROBIT_IMAGE_ARROW_NE = "Arrow - Northeast";
Blockly.Msg.MICROBIT_IMAGE_ARROW_E = "Arrow - East";
Blockly.Msg.MICROBIT_IMAGE_ARROW_SE = "Arrow - South-East";
Blockly.Msg.MICROBIT_IMAGE_ARROW_S = "Arrow South";
Blockly.Msg.MICROBIT_IMAGE_ARROW_SW = "Arrow - Southwest";
Blockly.Msg.MICROBIT_IMAGE_ARROW_W = "Arrow West";
Blockly.Msg.MICROBIT_IMAGE_ARROW_NW = "Arrow - Northwest";
Blockly.Msg.MICROBIT_IMAGE_TRIANGLE = "Triangle";
Blockly.Msg.MICROBIT_IMAGE_TRIANGLE_LEFT = "Left triangle";
Blockly.Msg.MICROBIT_IMAGE_CHESSBOARD = "Council";
Blockly.Msg.MICROBIT_IMAGE_DIAMOND = "Roaming";
Blockly.Msg.MICROBIT_IMAGE_DIAMOND_SMALL = "Modest (Small)";
Blockly.Msg.MICROBIT_IMAGE_SQUARE = "Square";
Blockly.Msg.MICROBIT_IMAGE_SQUARE_SMALL = "Square (small-sized)";
Blockly.Msg.MICROBIT_IMAGE_RABBIT = "Rabbit";
Blockly.Msg.MICROBIT_IMAGE_COW = "Cow";
Blockly.Msg.MICROBIT_IMAGE_MUSIC_CROTCHET = "Four-sided";
Blockly.Msg.MICROBIT_IMAGE_MUSIC_QUAVER = "October";
Blockly.Msg.MICROBIT_IMAGE_MUSIC_QUAVERS = "Mutt";
Blockly.Msg.MICROBIT_IMAGE_PITCHFORK = "Fork";
Blockly.Msg.MICROBIT_IMAGE_XMAS = "Christmas tree";
Blockly.Msg.MICROBIT_IMAGE_PACMAN = "Eat beans";
Blockly.Msg.MICROBIT_IMAGE_TARGET = "Purpose";
Blockly.Msg.MICROBIT_IMAGE_TSHIRT = "T T-shirts";
Blockly.Msg.MICROBIT_IMAGE_ROLLERSKATE = "Swinging";
Blockly.Msg.MICROBIT_IMAGE_DUCK = "Duck";
Blockly.Msg.MICROBIT_IMAGE_HOUSE = "House";
Blockly.Msg.MICROBIT_IMAGE_TORTOISE = "Turtle";
Blockly.Msg.MICROBIT_IMAGE_BUTTERFLY = "Butterfly";
Blockly.Msg.MICROBIT_IMAGE_STICKFIGURE = "Line";
Blockly.Msg.MICROBIT_IMAGE_GHOST = "Ghosts";
Blockly.Msg.MICROBIT_IMAGE_SWORD = "Sword";
Blockly.Msg.MICROBIT_IMAGE_GIRAFFE = "Giraffe";
Blockly.Msg.MICROBIT_IMAGE_SKULL = "Beginning";
Blockly.Msg.MICROBIT_IMAGE_UMBRELLA = "Umbrella";
Blockly.Msg.MICROBIT_IMAGE_SNAKE = "Snake";
Blockly.Msg.MICROBIT_IMAGE_ALL_CLOCKS = "All hours";
Blockly.Msg.MICROBIT_IMAGE_ALL_ARROWS = "All arrows";
Blockly.Msg.MICROBIT_PIN_SET_SERVO_HELPURL = "";
Blockly.Msg.MICROBIT_PIN_SET_SERVO_TOOLTIP = "Set the angle of the servo drive in the range 0 ~ 180 degree";
Blockly.Msg.MICROBIT_PIN_SET_SERVO_MESSAGE0 = "Servo drive output %1 angle %2";
Blockly.Msg.MICROBIT_PIN_SET_MODE_HELPURL = "";
Blockly.Msg.MICROBIT_PIN_SET_MODE_TOOLTIP = "Regimes GPIo pin three-way: suspended, pul-up, pull-down";
Blockly.Msg.MICROBIT_PIN_SET_MODE_MESSAGE0 = "Configure pin %1 Mode %2";
Blockly.Msg.MICROBIT_PIN_MODE_NO = "Suspended";
Blockly.Msg.MICROBIT_PIN_MODE_UP = "Pull-up";
Blockly.Msg.MICROBIT_PIN_MODE_DOWN = "Pull-down";

//uart
Blockly.Msg.MICROBIT_UART_INIT_MESSAGE0 = "Initiate UART baud rate how %3 TX equals %1 RX equals %2";
Blockly.Msg.MICROBIT_UART_INIT_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_INIT_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_ANY_MSG_RECEIVED_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_ANY_MSG_RECEIVED_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_ANY_MSG_RECEIVED_MESSAGE0 = "UART got";
Blockly.Msg.MICROBIT_UART_READ_MSG_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_READ_MSG_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_READ_MSG_MESSAGE0 = "Read UART %1 Byte";
Blockly.Msg.MICROBIT_UART_READ_MSG_TO_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_READ_MSG_TO_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_READ_MSG_TO_MESSAGE0 = "Reading Art %1 Bytes Save to %2";
Blockly.Msg.MICROBIT_UART_WRITE_MSG_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_WRITE_MSG_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_WRITE_MSG_MESSAGE0 = "UART transmit %1";
Blockly.Msg.MICROBIT_ALL_BYTES = "All";
Blockly.Msg.MICROBIT_ALINE_BYTES = "One line";

Blockly.Msg.SWITCH_ON = "Open";
Blockly.Msg.SWITCH_OFF = "Close";

//映射数字范围，放在math目录里
Blockly.Msg.mapping_MESSAGE0 = "mapping %1 from %2 , %3 to %4 , %5";
Blockly.Msg.mapping_TOOLTIP = "Map 10 from 0 ~ 100 to 0 < 200 and return the card value";
Blockly.Msg.mapping_HELPURL = "";

Blockly.Msg.JOINT_MIDI_PIANO = "Royalty"; //Acoustic Grand Piano
Blockly.Msg.JOINT_MIDI_BRIGHTACOUSTICPIANO = "Bright piano";
Blockly.Msg.JOINT_MIDI_ELECTRICGRANDPIANO = "piano";
Blockly.Msg.JOINT_MIDI_HARPSICHORD = "Harpsichord";
Blockly.Msg.JOINT_MIDI_Celesta = "celesta";
Blockly.Msg.JOINT_MIDI_Glockenspiel = "pellet";
Blockly.Msg.JOINT_MIDI_Musicalbox = "Music box";
Blockly.Msg.JOINT_MIDI_Marimba = "Marimba";
Blockly.Msg.JOINT_MIDI_Xylophone = "xylophone";
Blockly.Msg.JOINT_MIDI_TubularBell = "tubular";
Blockly.Msg.JOINT_MIDI_Dulcimer = "Cymbals";
Blockly.Msg.JOINT_Vibraphone = "vibraphone"; //Vibraphone
Blockly.Msg.JOINT_MIDI_ORGAN = "Authority"; //Drawbar Organ
Blockly.Msg.JOINT_Acoustic_Guitar = "Acoustic guitar"; //Acoustic Guitar
Blockly.Msg.JOINT_Electric_Guitar = "Electric guitar"; //Electric Guitar
Blockly.Msg.JOINT_Acoustic_Bass = "Acoustic bass"; //Acoustic Bass
Blockly.Msg.JOINT_String_Ensemble = "String ensemble"; //String Ensemble
Blockly.Msg.JOINT_Violin = "violin"; //Violin
Blockly.Msg.JOINT_Trumpet = "pipe"; //Trumpet
Blockly.Msg.JOINT_Sax = "Saxophone"; //Sax
Blockly.Msg.JOINT_Steel_Drums = "steel-drum"; //Steel Drums
Blockly.Msg.JOINT_Lead = "Synthesizer, tune"; //Lead
Blockly.Msg.JOINT_Pad = "Synthesizer, background"; //Pad

Blockly.Msg.HIGH = "High";
Blockly.Msg.LOW = "Low";

// WebSocket
Blockly.Msg.WEBSOCKET_CLIENT_CONNECT_TOOLTIP = "Connection to WebSocket Server";
Blockly.Msg.WEBSOCKET_CLIENT_CONNECT_HELPURL = "";

Blockly.Msg.WEBSOCKET_CLIENT_SEND_TOOLTIP = "Send a message to the server WebSocket";
Blockly.Msg.WEBSOCKET_CLIENT_SEND_HELPURL = "";

Blockly.Msg.WEBSOCKET_CLIENT_RECV_TOOLTIP = "Get a message from the server WebSocket";
Blockly.Msg.WEBSOCKET_CLIENT_RECV_HELPURL = "";

Blockly.Msg.WEBSOCKET_CLIENT_CLOSE_TOOLTIP = "Close WebSocket Connection";
Blockly.Msg.WEBSOCKET_CLIENT_CLOSE_HELPURL = "";

Blockly.Msg.WEBSOCKET_SERVER_CREATE_TOOLTIP = "Create WebSocket Server";
Blockly.Msg.WEBSOCKET_SERVER_CREATE_HELPURL = "";

Blockly.Msg.WEBSOCKET_SERVER_SERVE_TOOLTIP = "Audition WebSocket Server";
Blockly.Msg.WEBSOCKET_SERVER_SERVE_HELPURL = "";

Blockly.Msg.WEBSOCKET_SERVER_BROADCAST_TOOLTIP = "Broadcasting messages to all connected customers";
Blockly.Msg.WEBSOCKET_SERVER_BROADCAST_HELPURL = "";

// Asyncio
Blockly.Msg.ASYNCIO_DEFINE_FUNCTION_TOOLTIP = "Identify another step";
Blockly.Msg.ASYNCIO_DEFINE_FUNCTION_HELPURL = "";

Blockly.Msg.ASYNCIO_CREATE_TASK_TOOLTIP = "Create and start an unusual task";
Blockly.Msg.ASYNCIO_CREATE_TASK_HELPURL = "";

Blockly.Msg.ASYNCIO_AWAIT_TASK_TOOLTIP = "Expectation of completion of the mission";
Blockly.Msg.ASYNCIO_AWAIT_TASK_HELPURL = "";

Blockly.Msg.ASYNCIO_CANCEL_TASK_TOOLTIP = "Cancel the wobbling";
Blockly.Msg.ASYNCIO_CANCEL_TASK_HELPURL = "";

Blockly.Msg.ASYNCIO_SLEEP_TOOLTIP = "Specify seconds for delaying the step";
Blockly.Msg.ASYNCIO_SLEEP_HELPURL = "";

Blockly.Msg.ASYNCIO_GATHER_TOOLTIP = "Run the coprograms in parallel and wait for the completion of all";
Blockly.Msg.ASYNCIO_GATHER_HELPURL = "";

Blockly.Msg.ASYNCIO_WAIT_TOOLTIP = "Expecting multiple assignments";
Blockly.Msg.ASYNCIO_WAIT_HELPURL = "";

Blockly.Msg.ASYNCIO_DEFINE_THREAD_TOOLTIP = "Identify the thread";
Blockly.Msg.ASYNCIO_DEFINE_THREAD_HELPURL = "";

Blockly.Msg.ASYNCIO_START_THREAD_TOOLTIP = "run";
Blockly.Msg.ASYNCIO_START_THREAD_HELPURL = "";

Blockly.Msg.ASYNCIO_CREATE_QUEUE_TOOLTIP = "Create a queue for walks";
Blockly.Msg.ASYNCIO_CREATE_QUEUE_HELPURL = "";

Blockly.Msg.ASYNCIO_QUEUE_PUT_TOOLTIP = "Send data to Queue";
Blockly.Msg.ASYNCIO_QUEUE_PUT_HELPURL = "";

Blockly.Msg.ASYNCIO_QUEUE_GET_TOOLTIP = "Receiving data from the queue";
Blockly.Msg.ASYNCIO_QUEUE_GET_HELPURL = "";

Blockly.Msg.ASYNCIO_CREATE_EVENT_TOOLTIP = "Create a step event";
Blockly.Msg.ASYNCIO_CREATE_EVENT_HELPURL = "";

Blockly.Msg.ASYNCIO_WAIT_EVENT_TOOLTIP = "Wait, When the event is established";
Blockly.Msg.ASYNCIO_WAIT_EVENT_HELPURL = "";

Blockly.Msg.ASYNCIO_SET_EVENT_TOOLTIP = "Set the events, to awaken the waiting process";
Blockly.Msg.ASYNCIO_SET_EVENT_HELPURL = "";

Blockly.Msg.ASYNCIO_CLEAR_EVENT_TOOLTIP = "Clear event";
Blockly.Msg.ASYNCIO_CLEAR_EVENT_HELPURL = "";

// Device - Accelerometer (加速度计)
Blockly.Msg.accel_init_MESSAGE0 = "Initiation accelerometer";
Blockly.Msg.accel_init_TOOLTIP = "Initiation accelerometer";
Blockly.Msg.accel_init_HELPURL = "";

Blockly.Msg.accel_get_value_MESSAGE0 = "Acquisition Accelerator %1 Value";
Blockly.Msg.accel_get_value_TOOLTIP = "Get the accelerometer axis values X/Y/Z";
Blockly.Msg.accel_get_value_HELPURL = "";

// Device - DHT11 (温湿度传感器)
Blockly.Msg.dhtxx_init_MESSAGE0 = "Initialization DHT11 Pin %1";
Blockly.Msg.dhtxx_init_TOOLTIP = "Initialization of the temperature and humidity sensor DHT11";
Blockly.Msg.dhtxx_init_HELPURL = "";

Blockly.Msg.dhtxx_get_value_MESSAGE0 = "DHT11 Pin %1 get %2";
Blockly.Msg.dhtxx_get_value_TOOLTIP = "Temperature or humidity to obtain sensors DHT11";
Blockly.Msg.dhtxx_get_value_HELPURL = "";

// Device - DS18B20 (温度传感器)
Blockly.Msg.ds18b20_init_MESSAGE0 = "Initialization DS18B20 Pin %1";
Blockly.Msg.ds18b20_init_TOOLTIP = "Initialization DS18B20 temperature";
Blockly.Msg.ds18b20_init_HELPURL = "";

Blockly.Msg.ds18b20_temperature_MESSAGE0 = "DS18B20 Pin %1 Get the temperature";
Blockly.Msg.ds18b20_temperature_TOOLTIP = "Temperature values for obtaining sensors DS18B20";
Blockly.Msg.ds18b20_temperature_HELPURL = "";

// Device - WS2812 Pixel (灯带)
Blockly.Msg.pixel_init_MESSAGE0 = "Initiation of the light belt Withdrawal %1 quantity %2";
Blockly.Msg.pixel_init_TOOLTIP = "Initialization WS2812 light-belt";
Blockly.Msg.pixel_init_HELPURL = "";

Blockly.Msg.pixel_set_color_MESSAGE0 = "LED tape output %1 Set the number %2 The light is red %3 green %4 blue-colored %5";
Blockly.Msg.pixel_set_color_TOOLTIP = "Sets the color, light-belt";
Blockly.Msg.pixel_set_color_HELPURL = "";

Blockly.Msg.pixel_set_all_color_MESSAGE0 = "LED tape output %1 Set all the lights red %2 green %3 blue-colored %4";
Blockly.Msg.pixel_set_all_color_TOOLTIP = "Set the color of all LEDs in the light belt";
Blockly.Msg.pixel_set_all_color_HELPURL = "";

Blockly.Msg.pixel_clear_MESSAGE0 = "LED tape %1 Close";
Blockly.Msg.pixel_clear_TOOLTIP = "Turn off all LEDs in the light belt";
Blockly.Msg.pixel_clear_HELPURL = "";

Blockly.Msg.pixel_show_MESSAGE0 = "LED tape output %1 Settings effective";
Blockly.Msg.pixel_show_TOOLTIP = "Make the light belt efficient";
Blockly.Msg.pixel_show_HELPURL = "";

// Device - PMU (电源管理单元)
Blockly.Msg.pmu_get_bool_MESSAGE0 = "PMU %1";
Blockly.Msg.pmu_get_bool_HELPURL = "";
Blockly.Msg.pmu_get_bool_TOOLTIP = "PMU Boolean Status (Boolean status)";

Blockly.Msg.pmu_get_number_MESSAGE0 = "PMU get %1";
Blockly.Msg.pmu_get_number_HELPURL = "";
Blockly.Msg.pmu_get_number_TOOLTIP = "Get it PMU Numerical status";

Blockly.Msg.pmu_get_charger_status_MESSAGE0 = "PMU charging-stage";
Blockly.Msg.pmu_get_charger_status_HELPURL = "";
Blockly.Msg.pmu_get_charger_status_TOOLTIP = "Get it PMU State of the prosecution";

Blockly.Msg.pmu_charger_status_MESSAGE0 = "PMU State of the prosecution %1";
Blockly.Msg.pmu_charger_status_HELPURL = "";
Blockly.Msg.pmu_charger_status_TOOLTIP = "PMU charge";

Blockly.Msg.pmu_get_number_MESSAGE0 = "PMU get %1";
Blockly.Msg.pmu_get_number_TOOLTIP = "Receipt PMU numerical";
Blockly.Msg.pmu_get_number_HELPURL = "";
