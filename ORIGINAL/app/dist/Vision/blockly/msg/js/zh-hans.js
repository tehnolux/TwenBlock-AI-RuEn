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

Blockly.Msg.GPIO_Initialization_TOOLTIP = "设置引脚、模式、驱动能力";
Blockly.Msg.GPIO_Initialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#FZJP8";

Blockly.Msg.GPIO_set_digital_MESSAGE0 = "设置引脚 %2 数字值为 %1";
Blockly.Msg.GPIO_set_digital_TOOLTIP = "设置引脚电平";
Blockly.Msg.GPIO_set_digital_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#tIeMP";

Blockly.Msg.GPIO_read_digital_MESSAGE0 = "读取引脚%1 数字值";
Blockly.Msg.GPIO_read_digital_TOOLTIP = "获取引脚电平";
Blockly.Msg.GPIO_read_digital_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#OAe4P";

Blockly.Msg.GPIO_toggle_MESSAGE0 = "设置引脚 %1 电平翻转";
Blockly.Msg.GPIO_toggle_TOOLTIP = "设置引脚电平翻转";
Blockly.Msg.GPIO_toggle_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#Xo2ns";

Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_FALLING = "下降沿中断";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_RISING = "上升沿中断";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_ON_CHANGE = "双边沿中断";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_LOW_LEVEL = "低电平中断";
Blockly.Msg.wulinkpython_Interrupt_pin_IRQ_HIGH_LEVEL = "高电平中断";

Blockly.Msg.wulinkpython_Interrupt_pin_init_MESSAGE0 = "初始化引脚 %1 %2";
Blockly.Msg.wulinkpython_Interrupt_pin_init_TOOLTIP =
    "上升沿触发：由低电平到高电平；\n下降沿触发：由高电平到低电平\n双边沿触发：由高电平到低电平，或者由低电平到高电平\n低电平触发：引脚为低电平时触发\n高电平触发：引脚为高电平时触发\n";
Blockly.Msg.wulinkpython_Interrupt_pin_init_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#imSz9";

Blockly.Msg.wulinkpython_Interrupt_pin_MESSAGE0 = "定义引脚 %1 %2";
Blockly.Msg.wulinkpython_Interrupt_pin_TOOLTIP =
    "上升沿触发：由低电平到高电平；\n下降沿触发：由高电平到低电平\n双边沿触发：由高电平到低电平，或者由低电平到高电平\n低电平触发：引脚为低电平时触发\n高电平触发：引脚为高电平时触发\n";
Blockly.Msg.wulinkpython_Interrupt_pin_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#xWsEw";

Blockly.Msg.time_pulse_us_MESSAGE0 = "测量引脚 %1 上的 %2 脉冲持续时间，超时 %3 微秒";
Blockly.Msg.time_pulse_us_TOOLTIP = "测量给定引脚上的脉冲持续时间（以微秒为单位）。";
Blockly.Msg.time_pulse_us_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#iZJq3";

Blockly.Msg.GPIO_Setpinsinputmodeupanddownpull_TOOLTIP = "设置引脚、输入模式、上下拉"; // 弃用
Blockly.Msg.GPIO_Setpinsinputmodeupanddownpull_HELPURL = "https://www.yuque.com/twen51/esp32c3/xu7e77qht2e4gkys#zCa7w"; // 弃用

// ADC
// Blockly.Msg.ADC__TOOLTIP="";
// Blockly.Msg.ADC__HELPURL="";

Blockly.Msg.ESP32_SETS_PIN_MODE_ADC_MESSAGE0 = "设置引脚 %1 功能为ADC模式";
Blockly.Msg.GPIO_Setpinsinputmodeadc_TOOLTIP = "设置引脚功能为ADC模式";
Blockly.Msg.GPIO_Setpinsinputmodeadc_HELPURL = "https://www.yuque.com/twen51/esp32c3/rrmtipv9kt01wv1v#SI6PR";

Blockly.Msg.ADC_Readpinanalogvalues_TOOLTIP = "读取引脚模拟值";
Blockly.Msg.ADC_Readpinanalogvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/rrmtipv9kt01wv1v#V9vGw";

Blockly.Msg.ADC_Readpinvoltagevalues_TOOLTIP = "读取引脚电压值（uV）";
Blockly.Msg.ADC_Readpinvoltagevalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/rrmtipv9kt01wv1v#GOOTO";

// 串口,Serialport
// Blockly.Msg.Serialport__TOOLTIP="";
// Blockly.Msg.Serialport__HELPURL="";

Blockly.Msg.Serialport_Printstring_TOOLTIP = "打印字符串（自动换行）";
Blockly.Msg.Serialport_Printstring_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#a0D4O";

Blockly.Msg.Serialport_Printstring_INLINE_TOOLTIP = "打印字符串";
Blockly.Msg.Serialport_Printstring_INLINE_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#R9zPS";

Blockly.Msg.Serialport_Serialportinitialization_TOOLTIP = "串口初始化";
Blockly.Msg.Serialport_Serialportinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#CqoHF";

Blockly.Msg.Serialport_uart_init_TOOLTIP = "串口初始化，同时设置数据位、校验位、停止位";
Blockly.Msg.Serialport_uart_init_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#CqoHF";

Blockly.Msg.Serialport_Serialportwritingtext_TOOLTIP = "串口写入文本";
Blockly.Msg.Serialport_Serialportwritingtext_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#I6AmA";

Blockly.Msg.Serialport_Serialportwritingtextwithreturnvalue_TOOLTIP = "串口写入文本（有返回值）";
Blockly.Msg.Serialport_Serialportwritingtextwithreturnvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#Iv48C";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.uart_init_MESSAGE0 = "初始化 UART %1 波特率 %2 数据位 %3 校验位 %4 停止位 %5"; // 弃用
Blockly.Msg.uart_init_TOOLTIP = "串口初始化，同时设置数据位、校验位、停止位"; // 弃用
Blockly.Msg.uart_init_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#D2ITw"; // 弃用

Blockly.Msg.Serialport_Serialportwritingsinglebyte_TOOLTIP = "串口写入单字节";
Blockly.Msg.Serialport_Serialportwritingsinglebyte_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#hP2x4";

Blockly.Msg.Serialport_Serialportwritingsinglebytewithreturnvalue_TOOLTIP = "串口写入单字节（有返回值）";
Blockly.Msg.Serialport_Serialportwritingsinglebytewithreturnvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#woqmR";

Blockly.Msg.Serialport_Serialportwritingbytearray_TOOLTIP = "串口写入字节数组";
Blockly.Msg.Serialport_Serialportwritingbytearray_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#n27qK";

Blockly.Msg.Serialport_Serialportwritingbytearraywithreturnvalue_TOOLTIP = "串口写入字节数组（有返回值）";
Blockly.Msg.Serialport_Serialportwritingbytearraywithreturnvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#GBNHo";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.ESP32_UART_WRITE_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#Pw56P";
Blockly.Msg.ESP32_UART_WRITE_MESSAGE0 = "串口 %1 写入 %2";
Blockly.Msg.ESP32_UART_WRITE_TOOLTIP = "将数据写入总线。\n返回值：写入或 None 超时的字节数。";

Blockly.Msg.Serialport_Determineifthereisreadabledataontheserialport_TOOLTIP = "判断串口是否有可读数据";
Blockly.Msg.Serialport_Determineifthereisreadabledataontheserialport_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#VHmR0";

Blockly.Msg.Serialport_Serialportreadsonelineofdata_TOOLTIP = "串口读取一行数据";
Blockly.Msg.Serialport_Serialportreadsonelineofdata_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#K9lWl";

Blockly.Msg.Serialport_Serialportreadingdata_TOOLTIP = "串口读取数据";
Blockly.Msg.Serialport_Serialportreadingdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#aE1u4";

Blockly.Msg.Serialport_Serialportreadingdatalength_TOOLTIP = "串口读取数据长度";
Blockly.Msg.Serialport_Serialportreadingdatalength_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#aE1u4";

Blockly.Msg.Serialport_Closeport_TOOLTIP = "关闭串口";
Blockly.Msg.Serialport_Closeport_HELPURL = "https://www.yuque.com/twen51/esp32c3/cswinugihpce2lso#UDQJF";

// 定时器,Timer
// Blockly.Msg.Timer__TOOLTIP="";
// Blockly.Msg.Timer__HELPURL="";

// Blockly.Msg.wulinkpython_Timer_MESSAGE0 ='定时器 %1 周期 %2 毫秒 模式 %3 回调函数 %4';
Blockly.Msg.wulinkpython_Timer_MESSAGE0 = "启动定时器 %1 %2 周期 %3 毫秒";
Blockly.Msg.wulinkpython_Timer_TOOLTIP =
    "创建定时器n，n=1-14。\n最大同时创建4个定时器，如果存在冲突，请尝试换一个编号。\n3用于内部程序，\n5/6用于伺服系统和ADC，\n11用于摇晃检测，\n12用于触摸键检测，\n13用于Radio和DHT11/DHT22定时取值（共用），\n14用于OneNET和倾斜检测（共用），\n其余端口与自定义事件共用。";
Blockly.Msg.Timer_Settimer_TOOLTIP = "设置定时器";
Blockly.Msg.Timer_Settimer_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#PGR4N";

Blockly.Msg.wulinkpython_Timer_callback_MESSAGE0 = "定义定时器 %1 ";
Blockly.Msg.Timer_Settimer_TOOLTIP = "定义定时器回调函数";
Blockly.Msg.Timer_Settimer_callback_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#FyBTw";

Blockly.Msg.Timer_ClearTimerEvent_TOOLTIP = "清除定时器";
Blockly.Msg.Timer_ClearTimerEvent_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#Hjoma";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Timer_Thecountvalueofthetimer_TOOLTIP = "定时器的计数值";
Blockly.Msg.Timer_Thecountvalueofthetimer_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#s43cv";

Blockly.Msg.Timer_EventExecution_TOOLTIP = "事件执行";
Blockly.Msg.Timer_EventExecution_HELPURL = "https://www.yuque.com/twen51/esp32c3/bqiqqvthgeag51g0#ZLC2P";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

// PWM
// Blockly.Msg.PWM__TOOLTIP="";
// Blockly.Msg.PWM__HELPURL="";

Blockly.Msg.ESP32_SETS_PIN_MODE_PWM_MESSAGE0 = "设置引脚 %2 功能为PWM模式 频率为 %1 占空比为 %3";
Blockly.Msg.GPIO_Setpinsinputmodepwm_TOOLTIP = "设置引脚功能为PWM模式";
Blockly.Msg.GPIO_Setpinsinputmodepwm_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#k3w8L";

Blockly.Msg.wulinkpython_set_freq_MESSAGE0 = "设置引脚 %2 频率为 %1";
Blockly.Msg.PWM_Setpinfreq_TOOLTIP = "设置引脚频率";
Blockly.Msg.PWM_Setpinfreq_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#OAe4P";

Blockly.Msg.PWM_Setpinsimulationvalues_TOOLTIP = "设置引脚占空比，范围是0~1023";
Blockly.Msg.PWM_Setpinsimulationvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#AV5sV";

Blockly.Msg.PWM_PWMinitialization_TOOLTIP = "PWM初始化";
Blockly.Msg.PWM_PWMinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#oO0Af";

Blockly.Msg.PWM_DEINIT_MESSAGE0 = "设置引脚 %1 PWM对象销毁";
Blockly.Msg.PWM_DEINIT_TOOLTIP = "PWM对象销毁";
Blockly.Msg.PWM_DEINIT_HELPURL = "https://www.yuque.com/twen51/esp32c3/ilsq2u9ax765pqms#Hn3UZ";

// 板载OLED
// Blockly.Msg.OLED__TOOLTIP="";
// Blockly.Msg.OLED__HELPURL="";

Blockly.Msg.OLED_OLEDinitialization_TOOLTIP = "OLED初始化";
Blockly.Msg.OLED_OLEDinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#aczWp";

Blockly.Msg.OLED_ROTATION_TOOLTIP = "OLED设置显示方向";
Blockly.Msg.OLED_ROTATION_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#aczWp";

Blockly.Msg.OLED_OLEDdisplaysettings_TOOLTIP = "OLED显示设置";
Blockly.Msg.OLED_OLEDdisplaysettings_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#fuZBO";

Blockly.Msg.OLED_OLEDdisplaytakeseffect_TOOLTIP = "OLED显示生效";
Blockly.Msg.OLED_OLEDdisplaytakeseffect_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#OAe4P";

Blockly.Msg.OLED_OnwhichlinedoesOLEDdisplaythestring_TOOLTIP = "OLED在第几行显示字符串";
Blockly.Msg.OLED_OnwhichlinedoesOLEDdisplaythestring_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#bD0sM";

Blockly.Msg.OLED_WhatlineshouldOLEDclear_TOOLTIP = "OLED清除第几行";
Blockly.Msg.OLED_WhatlineshouldOLEDclear_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#EHrVp";

Blockly.Msg.OLED_OLEDdisplaysstringsincoordinates_TOOLTIP = "OLED在坐标显示字符串";
Blockly.Msg.OLED_OLEDdisplaysstringsincoordinates_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#b3NWD";

Blockly.Msg.OLED_OLEDincoordinatetracingpoints_TOOLTIP = "OLED在坐标描点";
Blockly.Msg.OLED_OLEDincoordinatetracingpoints_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#gZU8y";

Blockly.Msg.OLED_OLEDSettingsProgressBar_TOOLTIP = "OLED设置进度条";
Blockly.Msg.OLED_OLEDSettingsProgressBar_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#zNC10";

Blockly.Msg.OLED_OLEDsettingcolumnarbar_TOOLTIP = "OLED设置柱状条";
Blockly.Msg.OLED_OLEDsettingcolumnarbar_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#t1bLZ";

Blockly.Msg.OLED_OLEDdrawinganderasinglines_TOOLTIP = "OLED绘制、擦除线";
Blockly.Msg.OLED_OLEDdrawinganderasinglines_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#Dg7Vh";

Blockly.Msg.OLED_OLEDdrawinganderasinglinesbetweentwocoordinatepoints_TOOLTIP = "OLED绘制、擦除两个坐标点之间的线";
Blockly.Msg.OLED_OLEDdrawinganderasinglinesbetweentwocoordinatepoints_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#h9gGk";

Blockly.Msg.OLED_OLEDdrawinganderasingrectangles_TOOLTIP = "OLED绘制、擦除矩形";
Blockly.Msg.OLED_OLEDdrawinganderasingrectangles_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#z4INJ";

Blockly.Msg.OLED_OLEDdrawingerasingarccornerborders_TOOLTIP = "OLED绘制、擦除弧角边框";
Blockly.Msg.OLED_OLEDdrawingerasingarccornerborders_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#STI9x";

Blockly.Msg.OLED_OLEDdrawinganderasingcircles_TOOLTIP = "OLED绘制、擦除圆";
Blockly.Msg.OLED_OLEDdrawinganderasingcircles_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#zOTen";

Blockly.Msg.OLED_OLEDdrawinganderasingtriangles_TOOLTIP = "OLED绘制、擦除三角";
Blockly.Msg.OLED_OLEDdrawinganderasingtriangles_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#x5UeO";

Blockly.Msg.OLED_OLEDdrawinganderasingimages_TOOLTIP = "OLED绘制、擦除图像";
Blockly.Msg.OLED_OLEDdrawinganderasingimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#emKKs";

Blockly.Msg.OLED_Getbuiltinimages_TOOLTIP =
    "获取内置图像。支持*.pbm 或 *.bmp 格式的单色图像文件，获取指定路径的图像文件数据，返回一个元组对象。";
Blockly.Msg.OLED_Getbuiltinimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#Xz8CJ";

Blockly.Msg.OLED_Getcustomimages_TOOLTIP =
    "获取自定义图像。支持*.pbm 或 *.bmp 格式的单色图像文件，获取指定路径的图像文件数据，返回一个元组对象。";
Blockly.Msg.OLED_Getcustomimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#Xz8CJ";

Blockly.Msg.OLED_Displayimageincoordinates_TOOLTIP = "在坐标显示图像。支持*.pbm 或 *.bmp 格式的单色图像文件。";
Blockly.Msg.OLED_Displayimageincoordinates_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#J3Oqk";

Blockly.Msg.OLED_Displaybuiltinimages_TOOLTIP = "显示内置图像";
Blockly.Msg.OLED_Displaybuiltinimages_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#wXMHK";

Blockly.Msg.OLED_Imitationdigitaldisplaytime_TOOLTIP = "仿数码管显示时间";
Blockly.Msg.OLED_Imitationdigitaldisplaytime_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#fY1ll";

Blockly.Msg.OLED_Displaytimeinfont_TOOLTIP = "以字体显示时间";
Blockly.Msg.OLED_Displaytimeinfont_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#fY1ll";

Blockly.Msg.OLED_OLEDdrawingQRcode_TOOLTIP = "OLED绘制二维码";
Blockly.Msg.OLED_OLEDdrawingQRcode_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#exKdG";

Blockly.Msg.wulinkpython_def_clock_MESSAGE0 = "初始化时钟%1 x %2 y %3 半径 %4";
Blockly.Msg.wulinkpython_def_clock_TOOLTIP = "初始化时钟";
Blockly.Msg.wulinkpython_def_clock_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#GdNmy";

Blockly.Msg.wulinkpython_settime_clock_MESSAGE0 = "时钟%1 读取时间";
Blockly.Msg.wulinkpython_settime_clock_TOOLTIP = "时钟读取时间";
Blockly.Msg.wulinkpython_settime_clock_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#i6hec";

Blockly.Msg.wulinkpython_draw_clear_clock_MESSAGE0 = "%1 时钟 %2";
Blockly.Msg.wulinkpython_draw_clear_clock_TOOLTIP = "绘制、清除时钟";
Blockly.Msg.wulinkpython_draw_clear_clock_HELPURL = "https://www.yuque.com/twen51/esp32c3/yh07s86vb8mergu2#NDNSr";

// Wi-Fi,WiFi
// Blockly.Msg.WiFi__TOOLTIP="";
// Blockly.Msg.WiFi__HELPURL="";

Blockly.Msg.WiFi_SetthenameandpasswordforconnectingtoWiFi_TOOLTIP = "设置连接Wi-Fi的名称和密码";
Blockly.Msg.WiFi_SetthenameandpasswordforconnectingtoWiFi_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#OHKYQ";

Blockly.Msg.WiFi_DisconnectWiFiconnection_TOOLTIP = "断开Wi-Fi连接";
Blockly.Msg.WiFi_DisconnectWiFiconnection_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#B50LV";

Blockly.Msg.WiFi_ConnectedtoWiFi_TOOLTIP = "已连接到Wi-Fi";
Blockly.Msg.WiFi_ConnectedtoWiFi_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#GBiwG";

Blockly.Msg.WiFi_WiFiconfigurationinformation_TOOLTIP = "Wi-Fi 配置信息";
Blockly.Msg.WiFi_WiFiconfigurationinformation_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#zRVFY";

Blockly.Msg.WiFi_WiFiconfigurationinformationIPnetmaskgatewayDNS_TOOLTIP =
    "Wi-Fi 配置信息（IP、netmask、gateway、DNS）";
Blockly.Msg.WiFi_WiFiconfigurationinformationIPnetmaskgatewayDNS_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#zRVFY";

Blockly.Msg.WiFi_EnableAPmodeandsetnamepasswordandchannel_TOOLTIP = "开启AP模式并设置名称、密码、信道";
Blockly.Msg.WiFi_EnableAPmodeandsetnamepasswordandchannel_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#kajzj";

// Blockly.Msg.WiFi_WiFAPiconfigurationinformation_TOOLTIP = "AP模式 配置信息";
Blockly.Msg.WiFi_WiFAPiconfigurationinformation_TOOLTIP =
    "获取或设置IP级别的网络接口参数：IP地址、子网掩码、网关和DNS服务器。";
Blockly.Msg.WiFi_WiFAPiconfigurationinformation_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#sBkNy";

Blockly.Msg.WiFi_WiFiAPconfigurationinformation_TOOLTIP = "返回AP模式配置信息";
Blockly.Msg.WiFi_WiFiAPconfigurationinformation_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#QTIDp";

Blockly.Msg.WiFi_WiFiAPconfigurationinformationIPnetmaskgatewayDNS_TOOLTIP =
    "AP模式 配置信息（IP、netmask、gateway、DNS）";
Blockly.Msg.WiFi_WiFiAPconfigurationinformationIPnetmaskgatewayDNS_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#QTIDp";

Blockly.Msg.WiFi_TurnoffAPmode_TOOLTIP = "关闭AP模式";
Blockly.Msg.WiFi_TurnoffAPmode_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#b4OX7";

Blockly.Msg.WiFi_MACAddress_TOOLTIP = "MAC地址";
Blockly.Msg.WiFi_MACAddress_HELPURL = "https://www.yuque.com/twen51/esp32c3/dwzvzoykfb97m43s#Qh2v7";

// // 自定义代码,Customcode
// Blockly.Msg.Customcode__TOOLTIP="";
// Blockly.Msg.Customcode__HELPURL="";

Blockly.Msg.Customcode_Writeregister_TOOLTIP = "赋值模块";
Blockly.Msg.Customcode_Writeregister_HELPURL = "https://www.yuque.com/twen51/esp32c3/hu5iqua227pgaagy#FIj6d";

Blockly.Msg.Customcode_ReadRegister_TOOLTIP = "取值模块";
Blockly.Msg.Customcode_ReadRegister_HELPURL = "https://www.yuque.com/twen51/esp32c3/hu5iqua227pgaagy#jydQC";

Blockly.Msg.Customcode_CODE_TOOLTIP = "自定义代码模块";
Blockly.Msg.Customcode_CODE_HELPURL = "https://www.yuque.com/twen51/esp32c3/hu5iqua227pgaagy#ItT4H";

// 控制,Control
// Blockly.Msg.Control__TOOLTIP="";
// Blockly.Msg.Control__HELPURL="";

Blockly.Msg.Control_Delayinstruction_TOOLTIP = "延时指令";
Blockly.Msg.Control_Delayinstruction_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Sb6ai";

Blockly.Msg.Control_Repeatexecution_TOOLTIP = "重复执行";
Blockly.Msg.Control_Repeatexecution_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Ufvfw";

Blockly.Msg.Control_Repeatafixednumberoftimes_TOOLTIP = "重复执行固定次数";
Blockly.Msg.Control_Repeatafixednumberoftimes_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Y3tAR";

Blockly.Msg.Control_Repeatwhenrepeatuntilexecuted_TOOLTIP = "重复当、重复直到执行";
Blockly.Msg.Control_Repeatwhenrepeatuntilexecuted_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#NTUBv";

Blockly.Msg.Control_Repeatloopstatement_TOOLTIP = "重复循环语句"; //弃用
Blockly.Msg.Control_Repeatloopstatement_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#oJmqB"; //弃用

Blockly.Msg.CONTROLS_FOR_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#oJmqB";
Blockly.Msg.CONTROLS_FOR_TITLE = "使用 %1 从范围 %2 到 %3 每隔 %4";
Blockly.Msg.CONTROLS_FOR_TOOLTIP = "从起始数到结尾数中取出变量“%1”的值，按指定的时间间隔，执行指定的块。";

Blockly.Msg.Control_Executeeachprojectinthelist_TOOLTIP = "为每个项目在列表中执行"; //弃用
Blockly.Msg.Control_Executeeachprojectinthelist_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#zZqTb"; //弃用

Blockly.Msg.CONTROLS_FOREACH_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#zZqTb";
Blockly.Msg.CONTROLS_FOREACH_TITLE = "为每个项目 %1 在列表中 %2";
Blockly.Msg.CONTROLS_FOREACH_TOOLTIP = "遍历每个列表中的项目，将变量“%1”设定到该项中，然后执行某些语句。";

Blockly.Msg.Control_breakloop_TOOLTIP = "中断循环"; //弃用
Blockly.Msg.Control_breakloop_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Gg7pv"; //弃用

Blockly.Msg.CONTROLS_FLOW_STATEMENTS_TOOLTIP = "中断循环";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#Gg7pv";

// Blockly.Msg.Control_Startthread_TOOLTIP = "启动线程";
Blockly.Msg.Control_Startthread_TOOLTIP = "启动一个新线程来运行定义的函数。";
Blockly.Msg.Control_Startthread_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#OqgsW";

// Blockly.Msg.Control_Definethreads_TOOLTIP = "定义线程";
// Blockly.Msg.Control_Definethreads_TOOLTIP = "定义一个将在新线程中运行的函数。";
Blockly.Msg.Control_Definethreads_TOOLTIP = "定义函数。";
Blockly.Msg.Control_Definethreads_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#zmy9a";

Blockly.Msg.Control_runtime_TOOLTIP = "系统运行时间";
Blockly.Msg.Control_runtime_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#wbIQF";

Blockly.Msg.Control_Returnthedifferenceinrunningtime_TOOLTIP = "返回运行时间差";
Blockly.Msg.Control_Returnthedifferenceinrunningtime_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#w44dr";

Blockly.Msg.Control_reset_TOOLTIP = "复位";
Blockly.Msg.Control_reset_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#hXxxw";

Blockly.Msg.run_garbage_collection_MESSAGE0 = "运行垃圾回收";
Blockly.Msg.run_garbage_collection_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#k7HLv";
Blockly.Msg.run_garbage_collection_TOOLTIP = "运行 Python 的垃圾回收器来释放未使用的内存。";

Blockly.Msg.get_used_memory_MESSAGE0 = "获取已使用的内存容量（Bytes）";
Blockly.Msg.get_used_memory_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#hyQtv";
Blockly.Msg.get_used_memory_TOOLTIP = "获取已分配的内存量（以字节为单位）。";

Blockly.Msg.get_free_memory_MESSAGE0 = "获取未使用的内存容量（Bytes）";
Blockly.Msg.get_free_memory_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#kfT9y";
Blockly.Msg.get_free_memory_TOOLTIP = "获取未使用的内存量（以字节为单位）。";

Blockly.Msg.bytes_to_hex_MESSAGE0 = "字节转换为16进制字符 %1 ";
Blockly.Msg.bytes_to_hex_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#abjoQ";
Blockly.Msg.bytes_to_hex_TOOLTIP = "将字节串转换为16进制字符。";

Blockly.Msg.get_device_id_MESSAGE0 = "获取设备ID";
Blockly.Msg.get_device_id_HELPURL = "https://www.yuque.com/twen51/esp32c3/lrw9heygrl62l8ti#abjoQ";
Blockly.Msg.get_device_id_TOOLTIP = "获取设备的唯一ID。";

Blockly.Msg.Control_Copytheterminaltothespecifiedstreamobject_TOOLTIP =
    "将终端输出复制到指定的流对象，输入为 None 时，将禁用复制。";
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
Blockly.Msg.Logic_Ifexecuted_TOOLTIP = "如果执行"; //弃用
Blockly.Msg.Logic_Ifexecuted_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#F9rQl"; //弃用

Blockly.Msg.Logic_Ifexecutedotherwise_TOOLTIP = "如果执行否则";
Blockly.Msg.Logic_Ifexecutedotherwise_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#pmq38";

Blockly.Msg.Logic_DigitalCompare_TOOLTIP = "数字比较";
Blockly.Msg.Logic_DigitalCompare_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#bfcdy";

Blockly.Msg.Logic_logiccomparison_TOOLTIP = "逻辑比较";
Blockly.Msg.Logic_logiccomparison_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#ALAF4";

Blockly.Msg.Logic_Logicisnot_TOOLTIP = "逻辑非";
Blockly.Msg.Logic_Logicisnot_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#ahUCQ";

Blockly.Msg.Logic_Logicaltruthandfalsehood_TOOLTIP = "逻辑真假";
Blockly.Msg.Logic_Logicaltruthandfalsehood_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#K9pvH";

Blockly.Msg.Logic_Logicalemptiness_TOOLTIP = "逻辑空";
Blockly.Msg.Logic_Logicalemptiness_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#TWb0V";

Blockly.Msg.Logic_Ifthetestistrueifitisfalse_TOOLTIP = "测试如果为真、如果为假";
Blockly.Msg.Logic_Ifthetestistrueifitisfalse_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#SJggt";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.Logic_return_TOOLTIP = "返回";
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
Blockly.Msg.Logic_throwinganexceptionerrormessage_TOOLTIP = "抛出一个指定的异常。";
Blockly.Msg.Logic_throwinganexceptionerrormessage_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#lTCy0";

Blockly.Msg.Logic_TypeofValue_TOOLTIP = "值的类型";
Blockly.Msg.Logic_TypeofValue_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#KtpPw";

Blockly.Msg.Logic_Typeconversionofvalues_TOOLTIP = "值的类型转换";
Blockly.Msg.Logic_Typeconversionofvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#y8Cxj";

Blockly.Msg.Logic_Calculatetheresultoftheexpression_TOOLTIP = "计算表达式的结果";
Blockly.Msg.Logic_Calculatetheresultoftheexpression_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/lxh3qgzpnyd8s07w#hLBTd";

// 数学,Maths
// Blockly.Msg.Maths__TOOLTIP="";
// Blockly.Msg.Maths__HELPURL="";

// Blockly.Msg.Maths_digit_TOOLTIP = "数字";
Blockly.Msg.Maths_digit_TOOLTIP = "一个数字";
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

Blockly.Msg.Maths_Keepafewdecimalplaces_TOOLTIP = "保留几位小数";
Blockly.Msg.Maths_Keepafewdecimalplaces_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#bfvqI";

Blockly.Msg.Maths_Taketheintegerpartofthequotient_TOOLTIP = "取商的整数部分";
Blockly.Msg.Maths_Taketheintegerpartofthequotient_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#T2tq4";

// 限制数字介于两个数之间
Blockly.Msg.MATH_CONSTRAIN_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#O09um";

Blockly.Msg.Maths_mapping_TOOLTIP = "映射";
Blockly.Msg.Maths_mapping_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#swX7B";

// 获取指定区间内的随机整数
Blockly.Msg.MATH_RANDOM_INT_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#jdkhi";

Blockly.Msg.Maths_Randomnumbersgrowstepbystepfromanincreasinginterval_TOOLTIP = "随机数从递增区间递步增长";
Blockly.Msg.Maths_Randomnumbersgrowstepbystepfromanincreasinginterval_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#m8BON";

// 随机小数
Blockly.Msg.MATH_RANDOM_FLOAT_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#RvKFb";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Maths_Commonmathematicaloperations_TOOLTIP = "常用数学运算";
Blockly.Msg.Maths_Commonmathematicaloperations_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#gdI4H";

Blockly.Msg.Maths_Complexmathematicaloperations_TOOLTIP = "复杂数学运算";
Blockly.Msg.Maths_Complexmathematicaloperations_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#tqTxf";

Blockly.Msg.Maths_Trigonometricfunctionoperation_TOOLTIP = "三角函数运算";
Blockly.Msg.Maths_Trigonometricfunctionoperation_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#f4Oms";

Blockly.Msg.Maths_Mathematicalconstant_TOOLTIP = "数学常数";
Blockly.Msg.Maths_Mathematicalconstant_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#zcwl9";

Blockly.Msg.Maths_Numbertypejudgment_TOOLTIP = "数字类型判断";
Blockly.Msg.Maths_Numbertypejudgment_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#kGZYX";

Blockly.Msg.Maths_Choosetheroundingfunction_TOOLTIP = "取舍取整函数";
Blockly.Msg.Maths_Choosetheroundingfunction_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#lplOc";

Blockly.Msg.Maths_Listvalue_TOOLTIP = "列表取值";
Blockly.Msg.Maths_Listvalue_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#HPXfc";

Blockly.Msg.Maths_Takeremainder_TOOLTIP = "取余数";
Blockly.Msg.Maths_Takeremainder_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#y723N";

Blockly.Msg.Maths_Limitthenumberbetweentwodigits_TOOLTIP = "限制数字介于两个数之间";
Blockly.Msg.Maths_Limitthenumberbetweentwodigits_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#O09um";

Blockly.Msg.Maths_Getrandomintegerswithinthespecifiedinterval_TOOLTIP = "获取指定区间内的随机整数";
Blockly.Msg.Maths_Getrandomintegerswithinthespecifiedinterval_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#jdkhi";

Blockly.Msg.Maths_Randomdecimals_TOOLTIP = "随机小数";
Blockly.Msg.Maths_Randomdecimals_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#RvKFb";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.Maths_Convertnumberstointegersfloatingpointnumbers_TOOLTIP = "数字转整型、浮点数";
Blockly.Msg.Maths_Convertnumberstointegersfloatingpointnumbers_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#xg51G";

Blockly.Msg.Maths_Bitoperation_TOOLTIP = "位操作";
Blockly.Msg.Maths_Bitoperation_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#w0yGm";

Blockly.Msg.Maths_Binaryinversion_TOOLTIP = "二进制取反";
Blockly.Msg.Maths_Binaryinversion_HELPURL = "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#NGSGh";

Blockly.Msg.Maths_Convertdecimalintegerstobinaryoctalorhexadecimalstrings_TOOLTIP =
    "10进制整数转化为二进制、八进制、十六进制字符串";
Blockly.Msg.Maths_Convertdecimalintegerstobinaryoctalorhexadecimalstrings_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#CPAH0";

Blockly.Msg.Maths_Convertbinaryoctalandhexadecimalstringstodecimalintegers_TOOLTIP =
    "二进制、八进制、十六进制字符串转10进制整数";
Blockly.Msg.Maths_Convertbinaryoctalandhexadecimalstringstodecimalintegers_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#cugo8";

Blockly.Msg.Maths_Convertdecimalintegersto2or4bytes_TOOLTIP = "10进制整数转2、4字节";
Blockly.Msg.Maths_Convertdecimalintegersto2or4bytes_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#kuNPO";

Blockly.Msg.Maths_ConvertintegertoASCIIsinglecharacter_TOOLTIP = "整型转ASCII单字符";
Blockly.Msg.Maths_ConvertintegertoASCIIsinglecharacter_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#dU6fZ";

Blockly.Msg.Maths_ASCIIsinglecharactertointegerconversion_TOOLTIP = "ASCII单字符转整型";
Blockly.Msg.Maths_ASCIIsinglecharactertointegerconversion_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#GV3bN";

Blockly.Msg.Maths_Convertstringtohexadecimalbyte_TOOLTIP = "字符串转十六进制字节";
Blockly.Msg.Maths_Convertstringtohexadecimalbyte_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#EUlDL";

Blockly.Msg.Maths_Hexadecimalstringtobinarybyteconversion_TOOLTIP = "十六进制字符串转二进制字节";
Blockly.Msg.Maths_Hexadecimalstringtobinarybyteconversion_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#fKMsH";

Blockly.Msg.Maths_Encodethestringinbase64formattoreturnabyteobject_TOOLTIP = "字符串以base64格式编码返回字节对象";
Blockly.Msg.Maths_Encodethestringinbase64formattoreturnabyteobject_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#aKDKz";

Blockly.Msg.Maths_Decodingbase64datastringandreturningbyteobject_TOOLTIP = "解码base64数据字符串返回字节对象";
Blockly.Msg.Maths_Decodingbase64datastringandreturningbyteobject_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/trs6l1giem52zme0#A4Jv4";

Blockly.Msg.Maths_Initializechartcolumnheadings_TOOLTIP = "将输入列表转换为字节数组";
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
Blockly.Msg.Text_characterstring_TOOLTIP = "字符串";
Blockly.Msg.Text_characterstring_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HhuwV";

Blockly.Msg.Text_ConvertText_TOOLTIP = "转文本";
Blockly.Msg.Text_ConvertText_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#CiE1G";

Blockly.Msg.Text_Connecttextorconverttext_TOOLTIP = "连接文本或转文本";
Blockly.Msg.Text_Connecttextorconverttext_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#f8mJ7";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.Text_Formatstring_TOOLTIP = "格式化字符串%";
Blockly.Msg.Text_Formatstring_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#dBb2V";

Blockly.Msg.Text_Formatstringformat_TOOLTIP = "格式化字符串format";
Blockly.Msg.Text_Formatstringformat_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#hy3k4";

Blockly.Msg.Text_AppendText_TOOLTIP = "追加文本";
Blockly.Msg.Text_AppendText_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#lWz3N";

Blockly.Msg.Text_Stringisjudgedbynumbersandletters_TOOLTIP = "字符串是数字、字母判断";
Blockly.Msg.Text_Stringisjudgedbynumbersandletters_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#cbAtP";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Text_Getthelengthofthestring_TOOLTIP = "获取字符串的长度";
Blockly.Msg.Text_Getthelengthofthestring_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#WT6tc";

Blockly.Msg.Text_Thestringisempty_TOOLTIP = "字符串是空的";
Blockly.Msg.Text_Thestringisempty_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Vlr6E";

Blockly.Msg.Text_Retrieveacertaincharacterfromtext_TOOLTIP = "从文本获得某段字符";
Blockly.Msg.Text_Retrieveacertaincharacterfromtext_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mO5Vr";

Blockly.Msg.Text_Convertbytes_TOOLTIP = "转字节";
Blockly.Msg.Text_Convertbytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#mlZLQ";

Blockly.Msg.Text_Capitalizationconversionofletters_TOOLTIP = "字母大小写转换";
Blockly.Msg.Text_Capitalizationconversionofletters_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mByf7";

Blockly.Msg.Text_Eliminatespaces_TOOLTIP = "消除空格";
Blockly.Msg.Text_Eliminatespaces_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HMqrY";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

// 获取字符串的长度
Blockly.Msg.TEXT_LENGTH_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#WT6tc";

// 字符串是空的
Blockly.Msg.TEXT_ISEMPTY_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Vlr6E";

Blockly.Msg.Text_Findthefirstandlastpositionsofastringinthetext_TOOLTIP = "在文本中查找最先、最后出现某个字符串的位置";
Blockly.Msg.Text_Findthefirstandlastpositionsofastringinthetext_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#UkqgB";

Blockly.Msg.Text_Obtainacertainitemfromthetext_TOOLTIP = "从文本获得某项";
Blockly.Msg.Text_Obtainacertainitemfromthetext_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Hub62";
Blockly.Msg.Text_get_index_TOOLTIP = "获取文本中指定索引的项。";
Blockly.Msg.Text_get_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#Hub62";

// 从文本获得某段字符
Blockly.Msg.TEXT_GET_SUBSTRING_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mO5Vr";
Blockly.Msg.Text_get_slice_TOOLTIP = "返回文本中特定索引范围的子文本。";
Blockly.Msg.Text_get_slice_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#zNhnz";

Blockly.Msg.text_replace_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#axWb7";

Blockly.Msg.text_split_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mO5Vr";

// 字母大小写转换
Blockly.Msg.TEXT_CHANGECASE_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#mByf7";

// 消除空格
Blockly.Msg.TEXT_TRIM_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#HMqrY";

Blockly.Msg.Text_Bytetostringconversion_TOOLTIP = "字节转字符串";
Blockly.Msg.Text_Bytetostringconversion_HELPURL = "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#i6rmp";

Blockly.Msg.Text_InitializedictionarytoJSONstring_TOOLTIP = "初始化字典转json字符串";
Blockly.Msg.Text_InitializedictionarytoJSONstring_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/feifsf4y71xkbpp6#PkIwe";

Blockly.Msg.Text_ParseJSONstringandreturnobject_TOOLTIP = "解析json字符串返回对象";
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
Blockly.Msg.LOCAL_VARIABLES_SET = "将局部变量 %1 设定为 %2";
Blockly.Msg.LOCAL_VARIABLES_SET_TOOLTIP = "设置此局部变量，以使它和输入值相等。";
Blockly.Msg.LOCAL_VARIABLES_SET_HELPURL = "";

Blockly.Msg.LOCAL_VARIABLES = "局部变量";
Blockly.Msg.LOCAL_VARIABLES_GET_TOOLTIP = "返回此局部变量的值。";
Blockly.Msg.LOCAL_VARIABLES_GET_HELPURL = "";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.Variable_CreateVariables_TOOLTIP = "创建变量";
Blockly.Msg.Variable_CreateVariables_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#AJz75";

Blockly.Msg.Variable_Setthevariableto_TOOLTIP = "将变量设定为";
Blockly.Msg.Variable_Setthevariableto_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#k8ptp";

Blockly.Msg.Variable_Increasethevalueofthevariable_TOOLTIP = "将变量的值增加";
Blockly.Msg.Variable_Increasethevalueofthevariable_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#wN0De";

Blockly.Msg.Variable_variable_TOOLTIP = "变量";
Blockly.Msg.Variable_variable_HELPURL = "https://www.yuque.com/twen51/esp32c3/pw0ioi6hcm3nzg5z#QvWzo";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

// 高级-函数,AdvancedFunctions
// Blockly.Msg.AdvancedFunctions__TOOLTIP="";
// Blockly.Msg.AdvancedFunctions__HELPURL="";

Blockly.Msg.AdvancedFunctions_Createafunctionwithoutanoutputvalue_TOOLTIP = "创建一个不带输出值的函数";
Blockly.Msg.AdvancedFunctions_Createafunctionwithoutanoutputvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#TrLE9";

Blockly.Msg.AdvancedFunctions_Createafunctionwithanoutputvalue_TOOLTIP = "创建一个有输出值的函数";
Blockly.Msg.AdvancedFunctions_Createafunctionwithanoutputvalue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#dO9Fz";

Blockly.Msg.AdvancedFunctions_return_TOOLTIP = "返回";
Blockly.Msg.AdvancedFunctions_return_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#wsSbV";

Blockly.Msg.AdvancedFunctions_ifreturn_TOOLTIP = "如果返回";
Blockly.Msg.AdvancedFunctions_ifreturn_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#iMDtA";

// 高级-列表,AdvancedList
// Blockly.Msg.AdvancedList__TOOLTIP="";
// Blockly.Msg.AdvancedList__HELPURL="";

// 创建空列表
Blockly.Msg.LISTS_CREATE_WITH_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#JkJtz";

// 初始化列表，建立一个具有任意数量项目的列表

// 初始化列表
Blockly.Msg.AdvancedList_Initializethelist_TOOLTIP = "初始化列表";
Blockly.Msg.AdvancedList_Initializethelist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#FBgs6";

// ----------------------------------------------未使用【开始】----------------------------------------------------------
Blockly.Msg.AdvancedList_Createanemptylist_TOOLTIP = "创建空列表";
Blockly.Msg.AdvancedList_Createanemptylist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#JkJtz";

Blockly.Msg.AdvancedList_Initializethelistandcreatealistwithanynumberofitems_TOOLTIP =
    "初始化列表，建立一个具有任意数量项目的列表";
Blockly.Msg.AdvancedList_Initializethelistandcreatealistwithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dQa2m";

Blockly.Msg.AdvancedList_definitionlist_TOOLTIP = "定义列表";
Blockly.Msg.AdvancedList_definitionlist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#FIKSc";
// ----------------------------------------------未使用【结束】----------------------------------------------------------

Blockly.Msg.AdvancedList_Whatistheiteminthelist_TOOLTIP = "列表第几项";
Blockly.Msg.AdvancedList_Whatistheiteminthelist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dpFpB";

Blockly.Msg.AdvancedList_Additemsattheendofthelist_TOOLTIP = "列表末尾添加项";
Blockly.Msg.AdvancedList_Additemsattheendofthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#z0QQ4";

Blockly.Msg.AdvancedList_Listcontainsitems_TOOLTIP = "列表包含项";
Blockly.Msg.AdvancedList_Listcontainsitems_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#VV1x1";

Blockly.Msg.AdvancedList_ListAddList_TOOLTIP = "列表追加列表";
Blockly.Msg.AdvancedList_ListAddList_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#X5iws";

Blockly.Msg.AdvancedList_ClearList_TOOLTIP = "列表清空";
Blockly.Msg.AdvancedList_ClearList_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#xtsih";

Blockly.Msg.AdvancedList_Createalistofvaluescontainingthespecifiednumberofrepetitions_TOOLTIP =
    "建立包含指定重复次数的值的列表";
Blockly.Msg.AdvancedList_Createalistofvaluescontainingthespecifiednumberofrepetitions_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#AtFvc";

Blockly.Msg.AdvancedList_Returnthelengthofthelist_TOOLTIP = "返回列表的长度";
Blockly.Msg.AdvancedList_Returnthelengthofthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dWrNc";

Blockly.Msg.AdvancedList_Ifthelistisemptyreturntrue_TOOLTIP = "如果列表为空返回真";
Blockly.Msg.AdvancedList_Ifthelistisemptyreturntrue_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#Tax86";

Blockly.Msg.AdvancedList_Thefirstandlastappearanceoftheiteminthelist_TOOLTIP = "项在列表第一次、最后一次出现的位置";
Blockly.Msg.AdvancedList_Thefirstandlastappearanceoftheiteminthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#DamjC";

Blockly.Msg.AdvancedList_Setlistitemvalues_TOOLTIP = "设列表项值";
Blockly.Msg.AdvancedList_Setlistitemvalues_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#LQ3sW";

Blockly.Msg.AdvancedList_Insertlistitemvalue_TOOLTIP = "插入列表项值";
Blockly.Msg.AdvancedList_Insertlistitemvalue_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#Phclw";

Blockly.Msg.AdvancedList_Incrementalorderitemretrieval_TOOLTIP = "递增顺序取项";
Blockly.Msg.AdvancedList_Incrementalorderitemretrieval_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#o7PXq";

Blockly.Msg.AdvancedList_Removeitemsfromthespecifiedpositioninthelist_TOOLTIP = "移除在列表中的指定位置的项";
Blockly.Msg.AdvancedList_Removeitemsfromthespecifiedpositioninthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rB6oZ";

Blockly.Msg.AdvancedList_Removeandreturntheitematthespecifiedpositioninthelist_TOOLTIP =
    "移除并返回列表中的指定位置的项";
Blockly.Msg.AdvancedList_Removeandreturntheitematthespecifiedpositioninthelist_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#SZznd";

Blockly.Msg.AdvancedList_Splittextintoatextlistsplittingbyeachdelimiter_TOOLTIP =
    "拆分文本到文本列表，按每个分隔符拆分";
Blockly.Msg.AdvancedList_Splittextintoatextlistsplittingbyeachdelimiter_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#P9qSg";

Blockly.Msg.AdvancedList_Sortacopyofalist_TOOLTIP = "排序一个列表的拷贝";
Blockly.Msg.AdvancedList_Sortacopyofalist_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rwcOW";

// 高级-字节串,Bytestring
// Blockly.Msg.Bytestring__TOOLTIP="";
// Blockly.Msg.Bytestring__HELPURL="";

Blockly.Msg.Bytestring_bytes_create_empty_TOOLTIP = "创建一个空的字节串。";
Blockly.Msg.Bytestring_bytes_create_empty_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#qCCoy";

Blockly.Msg.Bytestring_bytes_create_length_TOOLTIP = "创建一个特定长度的字节串，所有元素初始化为0。";
Blockly.Msg.Bytestring_bytes_create_length_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#ZGb0L";

Blockly.Msg.Bytestring_create_bytes_TOOLTIP = "使用 bytes() 构造函数创建字节串。";
Blockly.Msg.Bytestring_create_bytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#g0TQK";

Blockly.Msg.Bytestring_create_bytes_with_encoding_TOOLTIP = "使用 bytes() 构造函数和指定编码创建字节串。";
Blockly.Msg.Bytestring_create_bytes_with_encoding_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#JeOj9";

// Blockly.Msg.Bytestring__TOOLTIP="字节串字符串";
// Blockly.Msg.Bytestring__HELPURL="https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#CE2hU";

// Blockly.Msg.Bytestring__TOOLTIP="字节串列表";
// Blockly.Msg.Bytestring__HELPURL="https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#pLUPM";

// Blockly.Msg.Bytestring__TOOLTIP="字节串元组";
// Blockly.Msg.Bytestring__HELPURL="https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#gJLge";

Blockly.Msg.Bytestring_create_bytes_literal_TOOLTIP = "使用字节字面量（前缀为 b）创建字节串。";
Blockly.Msg.Bytestring_create_bytes_literal_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#Znh0d";

Blockly.Msg.Bytestring_encode_string_TOOLTIP = "使用 encode() 方法将字符串编码为字节串。";
Blockly.Msg.Bytestring_encode_string_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#Dbaow";

Blockly.Msg.Bytestring_decode_bytes_TOOLTIP = "使用 decode() 方法将字节串或字节数组解码为字符串。";
Blockly.Msg.Bytestring_decode_bytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#ogsA9";

Blockly.Msg.Bytestring_bytes_get_index_TOOLTIP = "获取字节串中指定索引的项。";
Blockly.Msg.Bytestring_bytes_get_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#vvXYe";

Blockly.Msg.Bytestring_bytes_get_slice_to_end_TOOLTIP = "返回字节串中从指定索引开始到末尾的子字节串。";
Blockly.Msg.Bytestring_bytes_get_slice_to_end_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#MpK41";

Blockly.Msg.Bytestring_bytes_get_slice_TOOLTIP = "返回字节串中特定索引范围的子字节串。";
Blockly.Msg.Bytestring_bytes_get_slice_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#oxAYy";

Blockly.Msg.Bytestring_bytes_to_int_TOOLTIP = "将字节串转换为整数，指定字节顺序和是否有符号。";
Blockly.Msg.Bytestring_bytes_to_int_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#bmOSl";

// 高级-字节数组,ByteArray
// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

Blockly.Msg.ByteArray_byte_array_create_empty_TOOLTIP = "创建一个空的字节数组。";
Blockly.Msg.ByteArray_byte_array_create_empty_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#qCCoy";

Blockly.Msg.ByteArray_byte_array_create_length_TOOLTIP = "创建一个特定长度的字节数组，所有元素初始化为0。";
Blockly.Msg.ByteArray_byte_array_create_length_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#ZGb0L";

Blockly.Msg.ByteArray_byte_array_TOOLTIP = "使用 bytearray() 构造函数创建字节数组。";
Blockly.Msg.ByteArray_byte_array_HELPURL = "";

Blockly.Msg.ByteArray_byte_array_create_HELPURL="https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#pLUPM";

Blockly.Msg.ByteArray_byte_array_with_encoding_TOOLTIP = "使用 bytearray() 构造函数和指定编码创建字节数组。";
Blockly.Msg.ByteArray_byte_array_with_encoding_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#JeOj9";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

// Blockly.Msg.ByteArray__TOOLTIP="";
// Blockly.Msg.ByteArray__HELPURL="";

Blockly.Msg.Bytearraydecode_bytes_TOOLTIP = "使用 decode() 方法将字节串或字节数组解码为字符串。";
Blockly.Msg.Bytearray_decode_bytes_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#M8xDH";

Blockly.Msg.ByteArray_byte_array_get_index_TOOLTIP = "返回字节数组中特定索引处的字节值。";
Blockly.Msg.ByteArray_byte_array_get_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#vvXYe";

Blockly.Msg.ByteArray_byte_array_get_slice_to_end_TOOLTIP = "返回字节数组中从指定索引开始到末尾的子数组。";
Blockly.Msg.ByteArray_byte_array_get_slice_to_end_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#MpK41";

Blockly.Msg.ByteArray_byte_array_get_slice_TOOLTIP = "返回字节数组中特定索引范围的子数组。";
Blockly.Msg.ByteArray_byte_array_get_slice_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#oxAYy";

Blockly.Msg.ByteArray_byte_array_set_index_TOOLTIP = "设置字节数组中特定索引的值。";
Blockly.Msg.ByteArray_byte_array_set_index_HELPURL = "https://www.yuque.com/twen51/esp32c3/xr7ntmcwueed17q4#bmOSl";

// 高级-元组,AdvancedTuple
// Blockly.Msg.AdvancedTuple__TOOLTIP="";
// Blockly.Msg.AdvancedTuple__HELPURL="";

Blockly.Msg.AdvancedTuple_Initializeatupleandcreateatuplewithanynumberofitems_TOOLTIP =
    "初始化元组，建立一个具有任意数量项目的元组";
Blockly.Msg.AdvancedTuple_Initializeatupleandcreateatuplewithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#O8SyM";

Blockly.Msg.AdvancedTuple_Initializeatuple_TOOLTIP = "初始化元组";
Blockly.Msg.AdvancedTuple_Initializeatuple_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#B4r0m";

Blockly.Msg.AdvancedTuple_Definetuples_TOOLTIP = "定义元组";
Blockly.Msg.AdvancedTuple_Definetuples_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#zMW7q";

Blockly.Msg.AdvancedTuple_Returnthetuplesitemnumber_TOOLTIP = "返回元组第几项";
Blockly.Msg.AdvancedTuple_Returnthetuplesitemnumber_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#QTyDW";

Blockly.Msg.AdvancedTuple_Returntheminimummaximumandlengthofatuple_TOOLTIP = "返回元组最小值、最大值、长度";
Blockly.Msg.AdvancedTuple_Returntheminimummaximumandlengthofatuple_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#dS4gq";

Blockly.Msg.AdvancedTuple_Tuplescontain_TOOLTIP = "元组包含";
Blockly.Msg.AdvancedTuple_Tuplescontain_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#AWIJf";

Blockly.Msg.AdvancedTuple_Returnthetupleandselectthefirsttolastitem_TOOLTIP = "返回元组取第几项到尾项";
Blockly.Msg.AdvancedTuple_Returnthetupleandselectthefirsttolastitem_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#yxcRy";

Blockly.Msg.AdvancedTuple_Returnthetupleandselectfromwhichitemtowhichitem_TOOLTIP = "返回元组取第几项到第几项";
Blockly.Msg.AdvancedTuple_Returnthetupleandselectfromwhichitemtowhichitem_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#g5IGI";

Blockly.Msg.AdvancedTuple_Listtotupleconversion_TOOLTIP = "列表转元组";
Blockly.Msg.AdvancedTuple_Listtotupleconversion_HELPURL = "https://www.yuque.com/twen51/esp32c3/pthgsq1v4ptfit94#jaLfQ";

// 高级-集合,AdvancedSet
// Blockly.Msg.AdvancedSet__TOOLTIP="";
// Blockly.Msg.AdvancedSet__HELPURL="";

Blockly.Msg.AdvancedSet_Initializethesetandcreateasetwithanynumberofitems_TOOLTIP =
    "初始化集合，建立一个具有任意数量项目的集合";
Blockly.Msg.AdvancedSet_Initializethesetandcreateasetwithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#O8SyM";

Blockly.Msg.AdvancedSet_Initializetheset_TOOLTIP = "初始化集合";
Blockly.Msg.AdvancedSet_Initializetheset_HELPURL = "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#B4r0m";

Blockly.Msg.AdvancedSet_Definitioncollection_TOOLTIP = "定义集合";
Blockly.Msg.AdvancedSet_Definitioncollection_HELPURL = "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#zMW7q";

Blockly.Msg.AdvancedSet_Updatethesettoitsintersectionunionanddifferencewiththeset_TOOLTIP =
    "集合更新为与集合的交集、并集、差集";
Blockly.Msg.AdvancedSet_Updatethesettoitsintersectionunionanddifferencewiththeset_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#QTyDW";

Blockly.Msg.AdvancedSet_CollectionAdd_TOOLTIP = "集合添加";
Blockly.Msg.AdvancedSet_CollectionAdd_HELPURL = "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#dS4gq";

Blockly.Msg.AdvancedSet_Asetisasubsetorsupersetofaset_TOOLTIP = "集合为集合的子集、超集";
Blockly.Msg.AdvancedSet_Asetisasubsetorsupersetofaset_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#AWIJf";

Blockly.Msg.AdvancedSet_Taketheintersectionunionanddifferenceoftwosets_TOOLTIP = "取两个集合的交集、并集、差集";
Blockly.Msg.AdvancedSet_Taketheintersectionunionanddifferenceoftwosets_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#yxcRy";

Blockly.Msg.AdvancedSet_Returnthelengthofthecollection_TOOLTIP = "返回集合的长度";
Blockly.Msg.AdvancedSet_Returnthelengthofthecollection_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#g5IGI";

Blockly.Msg.AdvancedSet_Returnrandomitemsandremovethemfromtheset_TOOLTIP = "返回随机项并移除之从集合";
Blockly.Msg.AdvancedSet_Returnrandomitemsandremovethemfromtheset_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/wxq0tg9vmnhyeh88#jaLfQ";

// 高级-字典,AdvancedDictionary
// Blockly.Msg.AdvancedDictionary__TOOLTIP="";
// Blockly.Msg.AdvancedDictionary__HELPURL="";

Blockly.Msg.AdvancedDictionary_Initializethedictionaryandcreateadictionarywithanynumberofitems_TOOLTIP =
    "初始化字典，建立一个具有任意数量项目的字典";
Blockly.Msg.AdvancedDictionary_Initializethedictionaryandcreateadictionarywithanynumberofitems_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#O8SyM";

Blockly.Msg.AdvancedDictionary_Initializethedictionary_TOOLTIP = "初始化字典";
Blockly.Msg.AdvancedDictionary_Initializethedictionary_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#B4r0m";

Blockly.Msg.AdvancedDictionary_DefinitionDictionary_TOOLTIP = "定义字典";
Blockly.Msg.AdvancedDictionary_DefinitionDictionary_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#zMW7q";

Blockly.Msg.AdvancedDictionary_Addkeyvaluestodictionary_TOOLTIP = "字典添加键值";
Blockly.Msg.AdvancedDictionary_Addkeyvaluestodictionary_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#QTyDW";

Blockly.Msg.AdvancedDictionary_Returnthevalueofthedictionarykey_TOOLTIP = "返回字典键的值";
Blockly.Msg.AdvancedDictionary_Returnthevalueofthedictionarykey_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#dS4gq";

Blockly.Msg.AdvancedDictionary_Returndictionarylength_TOOLTIP = "返回字典长度";
Blockly.Msg.AdvancedDictionary_Returndictionarylength_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#AWIJf";

Blockly.Msg.AdvancedDictionary_Dictionarycontainskeys_TOOLTIP = "字典包含键";
Blockly.Msg.AdvancedDictionary_Dictionarycontainskeys_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#yxcRy";

Blockly.Msg.AdvancedDictionary_Listofdictionarykeysandvalues_TOOLTIP = "字典键、值的列表";
Blockly.Msg.AdvancedDictionary_Listofdictionarykeysandvalues_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/sgestccecggwg7y6#g5IGI";

// I2C
// Blockly.Msg.I2C__TOOLTIP="";
// Blockly.Msg.I2C__HELPURL="";

Blockly.Msg.I2C_HardwareI2Cinitialization_TOOLTIP = "硬件I2C初始化";
Blockly.Msg.I2C_HardwareI2Cinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#kc9sm";

Blockly.Msg.I2C_HardwareI2Cdatawriting_TOOLTIP = "硬件I2C写数据";
Blockly.Msg.I2C_HardwareI2Cdatawriting_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#J01g1";

Blockly.Msg.I2C_HardwareI2Cdatareading_TOOLTIP = "硬件I2C读数据";
Blockly.Msg.I2C_HardwareI2Cdatareading_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#glp5e";

Blockly.Msg.I2C_HardwareI2Cscanresults_TOOLTIP = "硬件I2C扫描结果";
Blockly.Msg.I2C_HardwareI2Cscanresults_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#ZgzyN";

Blockly.Msg.I2C_SoftwareI2Cinitialization_TOOLTIP = "软件I2C初始化";
Blockly.Msg.I2C_SoftwareI2Cinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#cDtFc";

Blockly.Msg.I2C_SoftwareI2CWritingData_TOOLTIP = "软件I2C写数据";
Blockly.Msg.I2C_SoftwareI2CWritingData_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#RpL2L";

Blockly.Msg.I2C_SoftwareI2Cdatareading_TOOLTIP = "软件I2C读数据";
Blockly.Msg.I2C_SoftwareI2Cdatareading_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#A2z3f";

Blockly.Msg.I2C_SoftwareI2Cscanresults_TOOLTIP = "软件I2C扫描结果";
Blockly.Msg.I2C_SoftwareI2Cscanresults_HELPURL = "https://www.yuque.com/twen51/esp32c3/aetidkyb3mnxgo1t#YmMh2";

// SPI
// Blockly.Msg.SPI__TOOLTIP="";
// Blockly.Msg.SPI__HELPURL="";

Blockly.Msg.SPI_HardwareSPIinitialization_TOOLTIP = "硬件SPI初始化";
Blockly.Msg.SPI_HardwareSPIinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#A9nCZ";

Blockly.Msg.SPI_HardwareSPIinitializationParams_TOOLTIP = "硬件SPI初始化带参数";
Blockly.Msg.SPI_HardwareSPIinitializationParams_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#A9nCZ";

// Blockly.Msg.SPI_HardwareSPIreadsdata_TOOLTIP = "硬件SPI读取数据";
Blockly.Msg.SPI_HardwareSPIreadsdata_TOOLTIP = "从硬件SPI读取指定数量的字节";
Blockly.Msg.SPI_HardwareSPIreadsdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#sSWjy";

// Blockly.Msg.SPI_HardwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "硬件SPI读取数据同时输出";
Blockly.Msg.SPI_HardwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "从硬件SPI读取指定数量的字节并输出指定值";
Blockly.Msg.SPI_HardwareSPIreadsdataandoutputsitsimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#sSWjy";

Blockly.Msg.SPI_SPIcreatesbuffer_TOOLTIP = "SPI创建缓冲区";
Blockly.Msg.SPI_SPIcreatesbuffer_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#OJZC5";

// Blockly.Msg.SPI_HardwareSPIreadstobuffer_TOOLTIP = "硬件SPI读取到缓冲区";
Blockly.Msg.SPI_HardwareSPIreadstobuffer_TOOLTIP = "从硬件SPI读取数据并存放到指定的缓冲区";
Blockly.Msg.SPI_HardwareSPIreadstobuffer_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#nVug7";

// Blockly.Msg.SPI_HardwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP = "硬件SPI读取到缓冲区同时输出";
Blockly.Msg.SPI_HardwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP =
    "从硬件SPI读取数据并存放到指定的缓冲区，同时输出指定值";
Blockly.Msg.SPI_HardwareSPIreadsfrombufferandoutputssimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#nVug7";

Blockly.Msg.SPI_HardwareSPIwritesdata_TOOLTIP = "向硬件SPI写入数据";
Blockly.Msg.SPI_HardwareSPIwritesdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#uxpM1";

Blockly.Msg.SPI_HardwareSPIwritesdataandreadsittothebufferatthesametime_TOOLTIP =
    "向硬件SPI写入数据，并将读取的数据存储到指定的缓冲区";
Blockly.Msg.SPI_HardwareSPIwritesdataandreadsittothebufferatthesametime_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#h1RyA";

// Blockly.Msg.SPI_SoftwareSPIinitialization_TOOLTIP = "软件SPI初始化";
Blockly.Msg.SPI_SoftwareSPIinitialization_TOOLTIP = "初始化软件SPI接口";
Blockly.Msg.SPI_SoftwareSPIinitialization_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#qZtUm";

// Blockly.Msg.SPI_SoftwareSPIinitializationParams_TOOLTIP = "软件SPI初始化带参数";
Blockly.Msg.SPI_SoftwareSPIinitializationParams_TOOLTIP = "初始化软件SPI接口带参数";
Blockly.Msg.SPI_SoftwareSPIinitializationParams_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#qZtUm";

// Blockly.Msg.SPI_SoftwareSPIreadsdata_TOOLTIP = "软件SPI读取数据";
Blockly.Msg.SPI_SoftwareSPIreadsdata_TOOLTIP = "从软件SPI读取指定数量的字节";
Blockly.Msg.SPI_SoftwareSPIreadsdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#V9Fpo";

// Blockly.Msg.SPI_SoftwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "软件SPI读取数据同时输出";
Blockly.Msg.SPI_SoftwareSPIreadsdataandoutputsitsimultaneously_TOOLTIP = "从软件SPI读取指定数量的字节并输出指定值";
Blockly.Msg.SPI_SoftwareSPIreadsdataandoutputsitsimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#V9Fpo";

Blockly.Msg.SPI_SPIcreatesbuffer2_TOOLTIP = "SPI创建缓冲区";
Blockly.Msg.SPI_SPIcreatesbuffer2_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#CcDuS";

// Blockly.Msg.SPI_SoftwareSPIreadsintobuffer_TOOLTIP = "软件SPI读取到缓冲区";
Blockly.Msg.SPI_SoftwareSPIreadsintobuffer_TOOLTIP = "从软件SPI读取数据并存放到指定的缓冲区";
Blockly.Msg.SPI_SoftwareSPIreadsintobuffer_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#zPKRe";

// Blockly.Msg.SPI_SoftwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP = "软件SPI读取到缓冲区同时输出";
Blockly.Msg.SPI_SoftwareSPIreadsfrombufferandoutputssimultaneously_TOOLTIP =
    "从软件SPI读取数据并存放到指定的缓冲区，同时输出指定值";
Blockly.Msg.SPI_SoftwareSPIreadsfrombufferandoutputssimultaneously_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#zPKRe";

Blockly.Msg.SPI_SoftwareSPIwritesdata_TOOLTIP = "向软件SPI写入数据";
Blockly.Msg.SPI_SoftwareSPIwritesdata_HELPURL = "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#f0xz2";

// Blockly.Msg.SPI_SoftwareSPIwritesdatawhilereadingitintothebuffer_TOOLTIP = "软件SPI写入数据同时读取到缓冲区";
Blockly.Msg.SPI_SoftwareSPIwritesdatawhilereadingitintothebuffer_TOOLTIP =
    "向软件SPI写入数据，并将读取的数据存储到指定的缓冲区";
Blockly.Msg.SPI_SoftwareSPIwritesdatawhilereadingitintothebuffer_HELPURL =
    "https://www.yuque.com/twen51/esp32c3/kzcuoz1o9vgnidcn#k84uJ";

// --------------------------------------------【结束】----------------------------------------------------------

/**
 *原生start
 */
Blockly.Msg.TEXT_IS_NUMBER_HELPURL = "";
Blockly.Msg.TEXT_IS_NUMBER_TOOLTIP = "";
Blockly.Msg.TEXT_IS_NUMBER_MESSAGE0 = "%1 %2";

Blockly.Msg.TEXT_IS_DIGIT = "是数字";
Blockly.Msg.TEXT_IS_ALPHA = "是字母";
Blockly.Msg.TEXT_IS_ALNUM = "是数字和字母的组合";

Blockly.Msg.TEXT_LIST_START = "初始化列表 [";
Blockly.Msg.TEXT_LIST_END = "]";
Blockly.Msg.TEXT_TUPLE_START = "初始化元组 (";
Blockly.Msg.TEXT_TUPLE_END = ")";
Blockly.Msg.TEXT_DICT_START = "初始化字典 {";
Blockly.Msg.TEXT_DICT_END = "}";
Blockly.Msg.TEXT_SET_START = "初始化集合 {";
Blockly.Msg.TEXT_SET_END = "}";
Blockly.Msg.TEXT_SET_HELPURL = "";
Blockly.Msg.ADD_COMMENT = "添加注释";
Blockly.Msg.CHANGE_VALUE_TITLE = "更改值：";
Blockly.Msg.CLEAN_UP = "整理块";
Blockly.Msg.COLLAPSE_ALL = "折叠块";
Blockly.Msg.COLLAPSE_BLOCK = "折叠块";
Blockly.Msg.COLOUR_BLEND_COLOUR1 = "颜色1";
Blockly.Msg.COLOUR_BLEND_COLOUR2 = "颜色2";
Blockly.Msg.COLOUR_BLEND_HELPURL = "http://meyerweb.com/eric/tools/color-blend/"; // untranslated
Blockly.Msg.COLOUR_BLEND_RATIO = "比例";
Blockly.Msg.COLOUR_BLEND_TITLE = "混合";
Blockly.Msg.COLOUR_BLEND_TOOLTIP = "用一个给定的比率(0.0-1.0)混合两种颜色。";
Blockly.Msg.COLOUR_PICKER_HELPURL = "";
Blockly.Msg.COLOUR_PICKER_TOOLTIP = "从调色板中选择一种颜色。";
Blockly.Msg.COLOUR_RANDOM_HELPURL = "http://randomcolour.com"; // untranslated
Blockly.Msg.COLOUR_RANDOM_TITLE = "随机颜色";
Blockly.Msg.COLOUR_RANDOM_TOOLTIP = "随机选择一种颜色。";
Blockly.Msg.COLOUR_RGB_BLUE = "蓝色";
Blockly.Msg.COLOUR_RGB_GREEN = "绿色";
Blockly.Msg.COLOUR_RGB_HELPURL = "http://www.december.com/html/spec/colorper.html"; // untranslated
Blockly.Msg.COLOUR_RGB_RED = "红色";
Blockly.Msg.COLOUR_RGB_TITLE = "颜色";
Blockly.Msg.COLOUR_RGB_TOOLTIP = "通过指定红色、绿色和蓝色的量创建一种颜色。所有的值必须介于0和255之间。";
// Blockly.Msg.CONTROLS_FLOW_STATEMENTS_HELPURL = "https://github.com/google/blockly/wiki/Loops#loop-termination-blocks"; // untranslated
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_OPERATOR_BREAK = "中断循环";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_OPERATOR_CONTINUE = "继续下一次循环";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_TOOLTIP_BREAK = "中断包含它的循环。";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_TOOLTIP_CONTINUE = "跳过这个循环的剩余部分，并继续下一次迭代。";
Blockly.Msg.CONTROLS_FLOW_STATEMENTS_WARNING = "警告：此块仅可用于在一个循环内。";
// Blockly.Msg.CONTROLS_FOREACH_HELPURL = "https://github.com/google/blockly/wiki/Loops#for-each"; // untranslated
// Blockly.Msg.CONTROLS_FOREACH_TITLE = "为每个项目 %1 在列表中 %2";
// Blockly.Msg.CONTROLS_FOREACH_TOOLTIP = "遍历每个列表中的项目，将变量“%1”设定到该项中，然后执行某些语句。";
// Blockly.Msg.CONTROLS_FOR_HELPURL = "https://github.com/google/blockly/wiki/Loops#count-with"; // untranslated
// Blockly.Msg.CONTROLS_FOR_TITLE = "使用 %1 从范围 %2 到 %3 每隔 %4";
// Blockly.Msg.CONTROLS_FOR_TOOLTIP = "从起始数到结尾数中取出变量“%1”的值，按指定的时间间隔，执行指定的块。";
Blockly.Msg.CONTROLS_IF_ELSEIF_TOOLTIP = "在if语句块中增加一个条件。";
Blockly.Msg.CONTROLS_IF_ELSE_TOOLTIP = "添加一个最终的，包括所有情况的节到if块中。";
// Blockly.Msg.CONTROLS_IF_HELPURL = "https://github.com/google/blockly/wiki/IfElse"; // untranslated
Blockly.Msg.TRY_EXCEPT_HELPURL = "";
Blockly.Msg.CONTROLS_IF_IF_TOOLTIP = "增加、删除或重新排列各节来重新配置“if”块。";
Blockly.Msg.CONTROLS_IF_MSG_ELSE = "否则";

Blockly.Msg.CONTROLS_IF_MSG_ELSEIF = "否则如果";

Blockly.Msg.TRY_EXCEPT_FINALLY = "finally";
Blockly.Msg.TRY_EXCEPT_FINALLY_TOOLTIP = "";
Blockly.Msg.TRY_EXCEPT_EXCEPT = "except";
Blockly.Msg.TRY_EXCEPT_EXCEPT_TOOLTIP = "";
Blockly.Msg.TRY_EXCEPT_TRY = "try";
Blockly.Msg.TRY_EXCEPT_TRY_TOOLTIP = "";

Blockly.Msg.CONTROLS_IF_MSG_IF = "如果";
Blockly.Msg.CONTROLS_IF_TOOLTIP_1 = "如果值为真，执行一些语句。";
Blockly.Msg.CONTROLS_IF_TOOLTIP_2 = "如果值为真，则执行第一块语句。否则，则执行第二块语句。";
Blockly.Msg.CONTROLS_IF_TOOLTIP_3 =
    "如果第一个值为真，则执行第一块的语句。否则，如果第二个值为真，则执行第二块的语句。";
Blockly.Msg.CONTROLS_IF_TOOLTIP_4 =
    "如果第一个值为真，则执行第一块对语句。否则，如果第二个值为真，则执行语句的第二块。如果没有值为真，则执行最后一块的语句。";
Blockly.Msg.CONTROLS_REPEAT_FOREVER = "重复执行";
Blockly.Msg.CONTROLS_REPEAT_FOREVER_TOOLTIP = "一直执行一些语句。";
Blockly.Msg.CONTROLS_REPEAT_HELPURL = "";
Blockly.Msg.CONTROLS_REPEAT_INPUT_DO = "执行";
Blockly.Msg.CONTROLS_REPEAT_TITLE = "重复 %1 次";
Blockly.Msg.CONTROLS_REPEAT_TOOLTIP = "多次执行一些语句。";
Blockly.Msg.CONTROLS_WHILEUNTIL_HELPURL = "https://github.com/google/blockly/wiki/Loops#repeat"; // untranslated
Blockly.Msg.CONTROLS_WHILEUNTIL_OPERATOR_UNTIL = "重复直到";
Blockly.Msg.CONTROLS_WHILEUNTIL_OPERATOR_WHILE = "重复当";
Blockly.Msg.CONTROLS_WHILEUNTIL_TOOLTIP_UNTIL = "只要值为假，执行一些语句。";
Blockly.Msg.CONTROLS_WHILEUNTIL_TOOLTIP_WHILE = "只要值为真，执行一些语句。";
Blockly.Msg.DELETE_ALL_BLOCKS = "删除所有%1块吗？";
Blockly.Msg.DELETE_BLOCK = "删除块";
Blockly.Msg.DELETE_VARIABLE = "删除“%1”变量";
Blockly.Msg.DELETE_VARIABLE_CONFIRMATION = "删除“%2”变量的%1种用途么？";
Blockly.Msg.DELETE_X_BLOCKS = "删除块"; //"删除 %1 块";
Blockly.Msg.DISABLE_BLOCK = "禁用块";
Blockly.Msg.DUPLICATE_BLOCK = "复制";
Blockly.Msg.ENABLE_BLOCK = "启用块";
Blockly.Msg.EXPAND_ALL = "展开块";
Blockly.Msg.EXPAND_BLOCK = "展开块";
Blockly.Msg.EXTERNAL_INPUTS = "多行输入";
Blockly.Msg.HELP = "帮助";
Blockly.Msg.INLINE_INPUTS = "单行输入";
Blockly.Msg.LISTS_CREATE_EMPTY_HELPURL = "https://github.com/google/blockly/wiki/Lists#create-empty-list";
Blockly.Msg.LISTS_CREATE_EMPTY_TITLE = "创建空列表";
Blockly.Msg.TUPLE_CREATE_EMPTY_TITLE = "创建空元组";
Blockly.Msg.DICT_CREATE_EMPTY_TITLE = "创建空字典";
Blockly.Msg.SET_CREATE_EMPTY_TITLE = "创建空集合";
Blockly.Msg.LISTS_CREATE_EMPTY_TOOLTIP = "返回一个列表，长度为 0，不包含任何数据记录";
Blockly.Msg.LISTS_CREATE_WITH_CONTAINER_TITLE_ADD = "列表";
Blockly.Msg.TUPLE_CREATE_WITH_CONTAINER_TITLE_ADD = "元组";
Blockly.Msg.DICT_CREATE_WITH_CONTAINER_TITLE_ADD = "字典";
Blockly.Msg.SET_CREATE_WITH_CONTAINER_TITLE_ADD = "集合";
Blockly.Msg.LISTS_CREATE_WITH_CONTAINER_TOOLTIP = "增加、删除或重新排列各部分以此重新配置这个列表块。";
Blockly.Msg.TUPLE_CREATE_WITH_CONTAINER_TOOLTIP = "增加、删除或重新排列各部分以此重新配置这个元组块。";
Blockly.Msg.DICT_CREATE_WITH_CONTAINER_TOOLTIP = "增加、删除或重新排列各部分以此重新配置这个字典块。";
Blockly.Msg.SET_CREATE_WITH_CONTAINER_TOOLTIP = "增加、删除或重新排列各部分以此重新配置这个集合块。";
// Blockly.Msg.LISTS_CREATE_WITH_HELPURL = "https://github.com/google/blockly/wiki/Lists#create-list-with";
/* Blockly.Msg.LISTS_CREATE_WITH_INPUT_WITH = "建立数组 使用"; */
Blockly.Msg.LISTS_CREATE_WITH_INPUT_WITH = "初始化列表";
Blockly.Msg.TUPLE_CREATE_WITH_INPUT_WITH = "初始化元组";
Blockly.Msg.DICT_CREATE_WITH_INPUT_WITH = "初始化字典";
Blockly.Msg.SET_CREATE_WITH_INPUT_WITH = "初始化集合";
Blockly.Msg.LISTS_CREATE_WITH_ITEM_TOOLTIP = "将一个项添加到列表中。";
Blockly.Msg.TUPLE_CREATE_WITH_ITEM_TOOLTIP = "将一个项添加到元组中。";
Blockly.Msg.DICT_CREATE_WITH_ITEM_TOOLTIP = "将一个项添加到字典中。";
Blockly.Msg.SET_CREATE_WITH_ITEM_TOOLTIP = "将一个项添加到集合中。";
Blockly.Msg.LISTS_CREATE_WITH_TOOLTIP = "建立一个具有任意数量项目的列表。";
Blockly.Msg.LISTS_GET_INDEX_FIRST = "第一";
// Blockly.Msg.LISTS_GET_INDEX_FROM_END = "倒数第#";
Blockly.Msg.LISTS_GET_INDEX_FROM_END = "倒数第";
// Blockly.Msg.LISTS_GET_INDEX_FROM_START = "#";
Blockly.Msg.LISTS_GET_INDEX_FROM_START = "第";
Blockly.Msg.LISTS_GET_INDEX_GET = "获得";
Blockly.Msg.LISTS_GET_INDEX_GET_REMOVE = "取出并移除";
Blockly.Msg.LISTS_GET_INDEX_LAST = "最后";
Blockly.Msg.LISTS_GET_INDEX_RANDOM = "随机一项";
Blockly.Msg.LISTS_GET_INDEX_REMOVE = "移除";

Blockly.Msg.LISTS_POP_HELPURL = "";
Blockly.Msg.LISTS_POP_TOOLTIP = "";
Blockly.Msg.LISTS_POP_MESSAGE0 = "在列表 %1 中移除 %2 项";

Blockly.Msg.LISTS_GET_INDEX_TAIL = "";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_FIRST = "返回列表中的第一个项目。";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_FROM = "返回在列表中的指定位置的项。";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_LAST = "返回列表中的最后一项。";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_RANDOM = "随机返回列表中的一个项目。";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_FIRST = "移除并返回列表中的第一个项目。";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_FROM = "移除并返回列表中的指定位置的项。";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_LAST = "移除并返回列表中的最后一个项目。";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_RANDOM = "移除并返回列表中的一个随机项目中。";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_FIRST = "移除列表中的第一项";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_FROM = "移除在列表中的指定位置的项。";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_LAST = "移除列表中的最后一项";
Blockly.Msg.LISTS_GET_INDEX_TOOLTIP_REMOVE_RANDOM = "删除列表中的一个随机的项。";
Blockly.Msg.LISTS_GET_SUBLIST_END_FROM_END = "到倒数第#";
Blockly.Msg.LISTS_GET_SUBLIST_END_FROM_START = "到 第";
Blockly.Msg.LISTS_GET_SUBLIST_END_LAST = "到最后";
Blockly.Msg.LISTS_GET_SUBLIST_HELPURL = "https://github.com/google/blockly/wiki/Lists#getting-a-sublist"; // untranslated
Blockly.Msg.LISTS_GET_SUBLIST_START_FIRST = "从头获得子列表";
Blockly.Msg.LISTS_GET_SUBLIST_START_FROM_END = "从倒数#取得子列表";
Blockly.Msg.LISTS_GET_SUBLIST_START_FROM_START = "从#取得子列表";
Blockly.Msg.LISTS_GET_SUBLIST_TAIL = "";
Blockly.Msg.LISTS_GET_SUBLIST_TOOLTIP = "复制列表中指定的部分。";
Blockly.Msg.LISTS_INDEX_FROM_END_TOOLTIP = "%1是最后一项。";
Blockly.Msg.LISTS_INDEX_FROM_START_TOOLTIP = "%1是第一个项目。";
Blockly.Msg.LISTS_INDEX_OF_FIRST = "找出第一个项出现";
Blockly.Msg.LISTS_INDEX_OF_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rB6oZ"; // untranslated
Blockly.Msg.LISTS_INDEX_OF_LAST = "找出最后一个项出现";
/* Blockly.Msg.LISTS_INDEX_OF_TOOLTIP = "返回在列表中的第一/最后一个匹配项的索引值。如果找不到项目则返回%1。"; */
Blockly.Msg.LISTS_INDEX_OF_TOOLTIP = "返回在列表中的第一/最后一个匹配项的索引值。如果找不到项目则返回0";
Blockly.Msg.LISTS_INLIST = "在列表中";
Blockly.Msg.LISTS_ISEMPTY_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#Tax86"; // untranslated
Blockly.Msg.LISTS_ISEMPTY_TITLE = "%1是空的";
Blockly.Msg.LISTS_ISEMPTY_TOOLTIP = "如果改列表为空，则返回真。";
Blockly.Msg.LISTS_LENGTH_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#dWrNc"; // untranslated
Blockly.Msg.LISTS_LENGTH_TITLE = "%1的长度";
Blockly.Msg.LISTS_LENGTH_TOOLTIP = "返回列表的长度。";
Blockly.Msg.LISTS_REPEAT_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#AtFvc"; // untranslated
/* Blockly.Msg.LISTS_REPEAT_TITLE = "建立列表使用项 %1 重复 %2 次"; */
Blockly.Msg.LISTS_REPEAT_TITLE = "建立列表 项 %1 重复 %2 次";
Blockly.Msg.LISTS_REPEAT_TOOLTIP = "建立包含指定重复次数的值的列表。";
Blockly.Msg.LISTS_SET_INDEX_HELPURL = "https://github.com/google/blockly/wiki/Lists#in-list--set"; // untranslated
Blockly.Msg.LISTS_SET_INDEX_INPUT_TO = "为";
Blockly.Msg.LISTS_SET_INDEX_INSERT = "插入在";
Blockly.Msg.LISTS_SET_INDEX_SET = "设置";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_FIRST = "在列表的起始处添加该项。";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_FROM = "插入在列表中指定位置的项。";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_LAST = "将该项追加到列表的末尾。";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_INSERT_RANDOM = "在列表中随机插入项。";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_FIRST = "设置列表中的第一个项目。";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_FROM = "设置在列表中指定位置的项。";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_LAST = "设置列表中的最后一项。";
Blockly.Msg.LISTS_SET_INDEX_TOOLTIP_SET_RANDOM = "设置列表中一个随机的项目。";
Blockly.Msg.LISTS_SORT_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#rwcOW";
Blockly.Msg.LISTS_SORT_ORDER_ASCENDING = "升序";
Blockly.Msg.LISTS_SORT_ORDER_DESCENDING = "降序";
Blockly.Msg.LISTS_SORT_TITLE = "排序%1 %2 %3";
Blockly.Msg.LISTS_SORT_TOOLTIP = "排序一个列表的拷贝。";
Blockly.Msg.LISTS_SORT_TYPE_IGNORECASE = "按字母排序，忽略大小写";
Blockly.Msg.LISTS_SORT_TYPE_NUMERIC = "按数字排序";
Blockly.Msg.LISTS_SORT_TYPE_TEXT = "按字母排序";
Blockly.Msg.LISTS_SPLIT_HELPURL = "https://www.yuque.com/twen51/esp32c3/qfzo4mm7dyhba4te#P9qSg";
Blockly.Msg.LISTS_SPLIT_LIST_FROM_TEXT = "从文本制作列表";
Blockly.Msg.LISTS_SPLIT_TEXT_FROM_LIST = "从列表拆出文本";
Blockly.Msg.LISTS_SPLIT_TOOLTIP_JOIN = "加入文本列表至一个文本，由分隔符分隔。";
Blockly.Msg.LISTS_SPLIT_TOOLTIP_SPLIT = "拆分文本到文本列表，按每个分隔符拆分。";
Blockly.Msg.LISTS_SPLIT_WITH_DELIMITER = "用分隔符";
Blockly.Msg.LOGIC_BOOLEAN_FALSE = "假";
// Blockly.Msg.LOGIC_BOOLEAN_HELPURL = "https://github.com/google/blockly/wiki/Logic#values"; // untranslated
Blockly.Msg.LOGIC_BOOLEAN_TOOLTIP = "返回真或假。";
Blockly.Msg.LOGIC_BOOLEAN_TRUE = "真";
// Blockly.Msg.LOGIC_COMPARE_HELPURL = "";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_EQ = "如果两个输入结果相等，则返回真。";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_GT = "如果第一个输入结果比第二个大，则返回真。";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_GTE = "如果第一个输入结果大于或等于第二个输入结果，则返回真。";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_LT = "如果第一个输入结果比第二个小，则返回真。";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_LTE = "如果第一个输入结果小于或等于第二个输入结果，则返回真。";
Blockly.Msg.LOGIC_COMPARE_TOOLTIP_NEQ = "如果两个输入结果不相等，则返回真。";
// Blockly.Msg.LOGIC_NEGATE_HELPURL = "https://github.com/google/blockly/wiki/Logic#not";
Blockly.Msg.LOGIC_NEGATE_TITLE = "非%1";
Blockly.Msg.LOGIC_NEGATE_TOOLTIP = "如果输入结果为假，则返回真；如果输入结果为真，则返回假。";
Blockly.Msg.LOGIC_NULL = "空";
// Blockly.Msg.LOGIC_NULL_HELPURL = "https://en.wikipedia.org/wiki/Nullable_type"; // untranslated
Blockly.Msg.LOGIC_NULL_TOOLTIP = "返回空值。";
Blockly.Msg.LOGIC_OPERATION_AND = "与";
// Blockly.Msg.LOGIC_OPERATION_HELPURL = "https://github.com/google/blockly/wiki/Logic#logical-operations"; // untranslated
Blockly.Msg.LOGIC_OPERATION_OR = "或";
Blockly.Msg.LOGIC_OPERATION_TOOLTIP_AND = "如果两个输入结果都为真，则返回真。";
Blockly.Msg.LOGIC_OPERATION_TOOLTIP_OR = "如果至少有一个输入结果为真，则返回真。";
Blockly.Msg.LOGIC_TERNARY_CONDITION = "测试";
// Blockly.Msg.LOGIC_TERNARY_HELPURL = "";
Blockly.Msg.LOGIC_TERNARY_IF_FALSE = "如果为假";
Blockly.Msg.LOGIC_TERNARY_IF_TRUE = "如果为真";
Blockly.Msg.LOGIC_TERNARY_TOOLTIP =
    "检查“test”中的条件。如果条件为真，则返回“if true”的值，否则，则返回“if false”的值。";
Blockly.Msg.MATH_ADDITION_SYMBOL = "+"; // untranslated
// Blockly.Msg.MATH_ARITHMETIC_HELPURL = "";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_ADD = "返回两个数字的和。";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_DIVIDE = "返回两个数字的商。";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_MINUS = "返回两个数字的差。";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_MULTIPLY = "返回两个数字的乘积。";
Blockly.Msg.MATH_ARITHMETIC_TOOLTIP_POWER = "返回第一个数的第二个数次幂。";
// Blockly.Msg.MATH_CHANGE_HELPURL = "";
Blockly.Msg.MATH_CHANGE_TITLE = "将变量 %1 的值增加 %2";
Blockly.Msg.MATH_CHANGE_TOOLTIP = "将一个数添加到变量“%1”。";
// Blockly.Msg.MATH_CONSTANT_HELPURL = "";
Blockly.Msg.MATH_CONSTANT_TOOLTIP =
    "返回一个常见常量：π (3.141......)，e (2.718...)、φ (1.618...)、 sqrt(2) (1.414......)、sqrt(½) (0.707......)或 ∞（无穷大）。";
// Blockly.Msg.MATH_CONSTRAIN_HELPURL = "https://en.wikipedia.org/wiki/Clamping_%28graphics%29"; // untranslated
Blockly.Msg.MATH_CONSTRAIN_TITLE = "限制数字 %1 介于 (低) %2 到 (高) %3";
Blockly.Msg.MATH_CONSTRAIN_TOOLTIP = "限制数字介于两个指定的数字之间";
Blockly.Msg.MATH_CONVERT_HELPURL = "";
Blockly.Msg.MATH_CONVERT_MESSAGE0 = "%1 %2";
Blockly.Msg.MATH_CONVERT_TOOLTIP = "强制转换数据类型";
Blockly.Msg.MATH_DIVISION_CONSULT_HELPURL = "";
Blockly.Msg.MATH_DIVISION_CONSULT_TITLE = "%1 ÷ %2 商的整数部分";
Blockly.Msg.MATH_DIVISION_CONSULT_TOOLTIP = "";
Blockly.Msg.MATH_DIVISION_SYMBOL = "÷"; // untranslated
Blockly.Msg.MATH_IS_DIVISIBLE_BY = "可被整除";
Blockly.Msg.MATH_IS_EVEN = "是偶数";
Blockly.Msg.MATH_IS_NEGATIVE = "为负";
Blockly.Msg.MATH_IS_ODD = "是奇数";
Blockly.Msg.MATH_IS_POSITIVE = "为正";
Blockly.Msg.MATH_IS_PRIME = "是质数";
Blockly.Msg.MATH_IS_TOOLTIP = "如果数字是偶数、奇数、非负整数、正数、负数或如果它可被某数字整除，则返回真或假。";
Blockly.Msg.MATH_IS_WHOLE = "为整数";
// Blockly.Msg.MATH_MODULO_HELPURL = "";
Blockly.Msg.MATH_MODULO_TITLE = "%1 ÷ %2 的余数";
Blockly.Msg.MATH_MODULO_TOOLTIP = "返回这两个数字相除后的余数。";
Blockly.Msg.MATH_MULTIPLICATION_SYMBOL = "×"; // untranslated
Blockly.Msg.MATH_NUMBER_BITS_OPS_HELPURL = "";
Blockly.Msg.MATH_NUMBER_BITS_OPS_MESSAGE0 = "%1 %2 %3";
Blockly.Msg.MATH_NUMBER_BITS_OPS_TOOLTIP = "对数字进行位运算";
Blockly.Msg.MATH_NUMBER_HELPURL = "";
Blockly.Msg.MATH_NUMBER_TOOLTIP = "一个数字。";
// Blockly.Msg.MATH_ONLIST_HELPURL = ""; // untranslated
Blockly.Msg.MATH_ONLIST_OPERATOR_AVERAGE = "列表中的平均数";
Blockly.Msg.MATH_ONLIST_OPERATOR_MAX = "列表中的最大值";
Blockly.Msg.MATH_ONLIST_OPERATOR_MEDIAN = "列表中位数";
Blockly.Msg.MATH_ONLIST_OPERATOR_MIN = "列表中的最小值";
Blockly.Msg.MATH_ONLIST_OPERATOR_MODE = "列表模式";
Blockly.Msg.MATH_ONLIST_OPERATOR_RANDOM = "列表的随机项";
Blockly.Msg.MATH_ONLIST_OPERATOR_STD_DEV = "列表中的标准差";
Blockly.Msg.MATH_ONLIST_OPERATOR_SUM = "列表中的数的总和";
Blockly.Msg.MATH_ONLIST_TOOLTIP_AVERAGE = "返回列表中的数值的平均值。";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MAX = "返回列表中最大数。";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MEDIAN = "返回列表中的中位数。";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MIN = "返回列表中最小数。";
Blockly.Msg.MATH_ONLIST_TOOLTIP_MODE = "返回列表中的最常见的项的列表。";
Blockly.Msg.MATH_ONLIST_TOOLTIP_RANDOM = "从列表中返回一个随机的元素。";
Blockly.Msg.MATH_ONLIST_TOOLTIP_STD_DEV = "返回列表的标准偏差。";
Blockly.Msg.MATH_ONLIST_TOOLTIP_SUM = "返回列表中的所有数字的和。";
Blockly.Msg.MATH_POWER_SYMBOL = "**"; // untranslated
Blockly.Msg.MATH_RANDOM_SEED_HELPURL = "";
Blockly.Msg.MATH_RANDOM_SEED_TITLE = "初始化随机数种子 %1 ";
Blockly.Msg.MATH_RANDOM_SEED_TOOLTIP = "初始化随机数种子。";
// Blockly.Msg.MATH_RANDOM_FLOAT_HELPURL = "";
Blockly.Msg.MATH_RANDOM_FLOAT_TITLE_RANDOM = "随机小数";
Blockly.Msg.MATH_RANDOM_FLOAT_TOOLTIP = "返回介于（包含）0.0到1.0之间的随机数。";
// Blockly.Msg.MATH_RANDOM_INT_HELPURL = "";
Blockly.Msg.MATH_RANDOM_INT_TITLE = "从 %1 到 %2 之间的随机整数";
Blockly.Msg.MATH_RANDOM_INT_TOOLTIP = "返回两个指定的范围（含）之间的随机整数。";
// Blockly.Msg.MATH_ROUND_HELPURL = "";
Blockly.Msg.MATH_ROUND_OPERATOR_ROUND = "四舍五入";
Blockly.Msg.MATH_ROUND_OPERATOR_ROUNDDOWN = "向下取整";
Blockly.Msg.MATH_ROUND_OPERATOR_ROUNDUP = "向上取整";
Blockly.Msg.MATH_ROUND_TOOLTIP = "数字向上或向下舍入。";
// Blockly.Msg.MATH_SINGLE_HELPURL = "";
Blockly.Msg.MATH_SINGLE_OP_ABSOLUTE = "绝对";
Blockly.Msg.MATH_SINGLE_OP_ROOT = "平方根";
Blockly.Msg.MATH_SINGLE_TOOLTIP_ABS = "返回一个数的绝对值。";
Blockly.Msg.MATH_SINGLE_TOOLTIP_EXP = "返回数的e次幂。";
Blockly.Msg.MATH_SINGLE_TOOLTIP_LN = "返回一个数的自然对数。";
Blockly.Msg.MATH_SINGLE_TOOLTIP_LOG10 = "返回数字的对数。";
Blockly.Msg.MATH_SINGLE_TOOLTIP_NEG = "返回数的逻辑非。";
Blockly.Msg.MATH_SINGLE_TOOLTIP_POW10 = "返回数的10次幂。";
Blockly.Msg.MATH_SINGLE_TOOLTIP_ROOT = "返回数的平方根。";
Blockly.Msg.MATH_SUBTRACTION_SYMBOL = "-"; // untranslated
Blockly.Msg.MATH_TRIG_ACOS = "acos"; // untranslated
Blockly.Msg.MATH_TRIG_ASIN = "asin"; // untranslated
Blockly.Msg.MATH_TRIG_ATAN = "atan"; // untranslated
Blockly.Msg.MATH_TRIG_COS = "cos"; // untranslated
// Blockly.Msg.MATH_TRIG_HELPURL = "";
Blockly.Msg.MATH_TRIG_SIN = "sin"; // untranslated
Blockly.Msg.MATH_TRIG_TAN = "tan"; // untranslated
Blockly.Msg.MATH_TRIG_TOOLTIP_ACOS = "返回一个数的反余弦值。";
Blockly.Msg.MATH_TRIG_TOOLTIP_ASIN = "返回一个数的反正弦值。";
Blockly.Msg.MATH_TRIG_TOOLTIP_ATAN = "返回指定角度的反正切值。";
Blockly.Msg.MATH_TRIG_TOOLTIP_COS = "返回指定角度的余弦值(非弧度）。";
Blockly.Msg.MATH_TRIG_TOOLTIP_SIN = "返回指定角度的正弦值(非弧度）。";
Blockly.Msg.MATH_TRIG_TOOLTIP_TAN = "返回指定角度的正切值(非弧度）。";
Blockly.Msg.NEW_VARIABLE = "创建变量...";
Blockly.Msg.NEW_VARIABLE_TITLE = "新变量的名称：";
Blockly.Msg.ORDINAL_NUMBER_SUFFIX = "";
Blockly.Msg.PROCEDURES_ALLOW_STATEMENTS = "允许声明";
Blockly.Msg.PROCEDURES_BEFORE_PARAMS = "参数：";
Blockly.Msg.PROCEDURES_CALLNORETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_CALLNORETURN_TOOLTIP = "运行用户定义的函数“%1”。";
Blockly.Msg.PROCEDURES_CALLRETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_CALLRETURN_TOOLTIP = "运行用户定义的函数“%1”，并使用它的输出值。";
Blockly.Msg.PROCEDURES_CALL_BEFORE_PARAMS = "与：";
Blockly.Msg.PROCEDURES_CREATE_DO = "创建“%1”";
Blockly.Msg.PROCEDURES_DEFNORETURN_COMMENT = ""; //"描述该功能...";
Blockly.Msg.PROCEDURES_DEFNORETURN_DO = "";
// Blockly.Msg.PROCEDURES_DEFNORETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_DEFNORETURN_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#TrLE9";
Blockly.Msg.PROCEDURES_DEFNORETURN_PROCEDURE = "my_func";
Blockly.Msg.PROCEDURES_DEFNORETURN_TITLE = "定义函数";
Blockly.Msg.PROCEDURES_DEFNORETURN_TOOLTIP = "创建一个不带输出值的函数。";
// Blockly.Msg.PROCEDURES_DEFRETURN_HELPURL = "";
Blockly.Msg.PROCEDURES_DEFRETURN_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#dO9Fz";
Blockly.Msg.PROCEDURES_DEFRETURN_RETURN = "返回";
Blockly.Msg.PROCEDURES_DEFRETURN_TOOLTIP = "创建一个有输出值的函数。";
Blockly.Msg.PROCEDURES_DEF_DUPLICATE_WARNING = "警告: 此函数具有重复参数。";
Blockly.Msg.PROCEDURES_HIGHLIGHT_DEF = "突出显示函数定义";
Blockly.Msg.PROCEDURES_IFRETURN_HELPURL = "https://www.yuque.com/twen51/esp32c3/ymngz7axk2uu4g0l#iMDtA";
Blockly.Msg.PROCEDURES_IFRETURN_TOOLTIP = "如果值为真，则返回第二个值。";
Blockly.Msg.PROCEDURES_IFRETURN_WARNING = "警告: 仅在定义函数内可使用此块。";
Blockly.Msg.PROCEDURES_MUTATORARG_TITLE = "输入名称：";
Blockly.Msg.PROCEDURES_MUTATORARG_TOOLTIP = "添加函数输入。";
Blockly.Msg.PROCEDURES_MUTATORCONTAINER_TITLE = "输入";
Blockly.Msg.PROCEDURES_MUTATORCONTAINER_TOOLTIP = "添加、删除或重新排此函数的输入。";
Blockly.Msg.REDO = "重做";

Blockly.Msg.CONTROLS_REPEAT_TITLE1 = "重复执行";
Blockly.Msg.setup_title = "初始化";
Blockly.Msg.creat_function_title = "函数";

Blockly.Msg.REMOVE_COMMENT = "删除注释";
Blockly.Msg.RENAME_VARIABLE = "重命名变量...";
Blockly.Msg.RENAME_VARIABLE_TITLE = "将所有“%1”变量重命名为:";
Blockly.Msg.TEXT_APPEND_APPENDTEXT = "追加文本";
Blockly.Msg.TEXT_APPEND_HELPURL = "https://github.com/google/blockly/wiki/Text#text-modification"; // untranslated
/* Blockly.Msg.TEXT_APPEND_TO = "在"; */
Blockly.Msg.TEXT_APPEND_TO = "";
Blockly.Msg.TEXT_APPEND_TOOLTIP = "将一些文本追加到变量“%1”。";
// Blockly.Msg.TEXT_CHANGECASE_HELPURL = "https://github.com/google/blockly/wiki/Text#adjusting-text-case"; // untranslated
Blockly.Msg.TEXT_CHANGECASE_OPERATOR_LOWERCASE = "转为小写";
Blockly.Msg.TEXT_CHANGECASE_OPERATOR_TITLECASE = "转为首字母大写";
Blockly.Msg.TEXT_CHANGECASE_OPERATOR_UPPERCASE = "转为大写";
Blockly.Msg.TEXT_CHANGECASE_TOOLTIP = "使用不同的大小写复制这段文字。";
Blockly.Msg.TEXT_CHARAT_FIRST = "获得第一个字符";
Blockly.Msg.TEXT_CHARAT_FROM_END = "获得倒数第#个字符";
Blockly.Msg.TEXT_CHARAT_FROM_START = "获得字符#";
Blockly.Msg.TEXT_CHARAT_HELPURL = "https://github.com/google/blockly/wiki/Text#extracting-text"; // untranslated
/* Blockly.Msg.TEXT_CHARAT_INPUT_INTEXT = "于文本中"; */
Blockly.Msg.TEXT_CHARAT_INPUT_INTEXT = "从文本";
Blockly.Msg.TEXT_CHARAT_LAST = "获得最后一个字符";
Blockly.Msg.TEXT_CHARAT_RANDOM = "获取随机的字母";
Blockly.Msg.TEXT_CHARAT_TAIL = "项";
Blockly.Msg.TEXT_CHARAT_TOOLTIP = "返回位于指定位置的字母。";
Blockly.Msg.TEXT_CREATE_JOIN_ITEM_TOOLTIP = "将一个项添加到文本中。";
Blockly.Msg.TEXT_CREATE_JOIN_TITLE_JOIN = "加入";
Blockly.Msg.TEXT_CREATE_JOIN_TOOLTIP = "添加、移除或重新排列各节来重新配置这个文本块。";
Blockly.Msg.TEXT_GET_SUBSTRING_END_FROM_END = "到倒数第#个字符";
Blockly.Msg.TEXT_GET_SUBSTRING_END_FROM_START = "到字符#";
Blockly.Msg.TEXT_GET_SUBSTRING_END_LAST = "到最后一个字符";
// Blockly.Msg.TEXT_GET_SUBSTRING_HELPURL = "https://github.com/google/blockly/wiki/Text#extracting-a-region-of-text"; // untranslated
/* Blockly.Msg.TEXT_GET_SUBSTRING_INPUT_IN_TEXT = "自文本"; */
Blockly.Msg.TEXT_GET_SUBSTRING_INPUT_IN_TEXT = "从文本";
Blockly.Msg.TEXT_GET_SUBSTRING_START_FIRST = "取得一段字串自第一个字符";
Blockly.Msg.TEXT_GET_SUBSTRING_START_FROM_END = "取得一段字串自倒数第#个字符";
Blockly.Msg.TEXT_GET_SUBSTRING_START_FROM_START = "取得一段字串自#";
Blockly.Msg.TEXT_GET_SUBSTRING_TAIL = "";
Blockly.Msg.TEXT_GET_SUBSTRING_TOOLTIP = "返回指定的部分文本。";
Blockly.Msg.TEXT_INDEXOF_HELPURL = "https://github.com/google/blockly/wiki/Text#finding-text"; // untranslated
/* Blockly.Msg.TEXT_INDEXOF_INPUT_INTEXT = "自文本"; */
Blockly.Msg.TEXT_INDEXOF_INPUT_INTEXT = "在文本";
Blockly.Msg.TEXT_INDEXOF_OPERATOR_FIRST = "中查找 最先 出现";
Blockly.Msg.TEXT_INDEXOF_OPERATOR_LAST = "中查找 最后 出现";
Blockly.Msg.TEXT_INDEXOF_TAIL = "的位置";
Blockly.Msg.TEXT_INDEXOF_TOOLTIP = "返回在第二个字串中的第一/最后一个匹配项的索引值。如果未找到则返回%1。";
// Blockly.Msg.TEXT_ISEMPTY_HELPURL = "https://github.com/google/blockly/wiki/Text#checking-for-empty-text"; // untranslated
Blockly.Msg.TEXT_ISEMPTY_TITLE = "%1是空的";
Blockly.Msg.TEXT_ISEMPTY_TOOLTIP = "如果提供的文本为空，则返回真。";
// Blockly.Msg.TEXT_JOIN_HELPURL = "https://github.com/google/blockly/wiki/Text#text-creation"; // untranslated
/* Blockly.Msg.TEXT_JOIN_TITLE_CREATEWITH = "建立字符串 使用"; */
Blockly.Msg.TEXT_JOIN_TITLE_CREATEWITH = "转为文本";
Blockly.Msg.TEXT_JOIN_TOOLTIP = "通过串起任意数量的项以建立一段文字。";
// Blockly.Msg.TEXT_LENGTH_HELPURL = "https://github.com/google/blockly/wiki/Text#text-modification"; // untranslated
Blockly.Msg.TEXT_LENGTH_TITLE = "%1的长度";
Blockly.Msg.TEXT_LENGTH_TOOLTIP = "返回提供文本的字母数（包括空格）。";
Blockly.Msg.TEXT_PRINT_HELPURL = "https://github.com/google/blockly/wiki/Text#printing-text"; // untranslated
Blockly.Msg.TEXT_PRINT_TITLE = "打印（自动换行）%1";
Blockly.Msg.TEXT_PRINT_INLINE_TITLE = "打印%1";
Blockly.Msg.ESP32_INPUT_MESSAGE0 = "输入%1";
Blockly.Msg.TEXT_PRINT_TOOLTIP = "打印指定的文字、数字或其他值。";
Blockly.Msg.TEXT_PROMPT_HELPURL = "https://github.com/google/blockly/wiki/Text#getting-input-from-the-user"; // untranslated
Blockly.Msg.TEXT_PROMPT_TOOLTIP_NUMBER = "提示用户输入数字。";
Blockly.Msg.TEXT_PROMPT_TOOLTIP_TEXT = "提示用户输入一些文本。";
Blockly.Msg.TEXT_PROMPT_TYPE_NUMBER = "输入数字并显示提示消息";
Blockly.Msg.TEXT_PROMPT_TYPE_TEXT = "输入数字并显示提示消息";
// Blockly.Msg.TEXT_TEXT_HELPURL = "";
Blockly.Msg.TEXT_TEXT_TOOLTIP = "一个字母、单词或一行文本。";
// Blockly.Msg.TEXT_TRIM_HELPURL = "https://github.com/google/blockly/wiki/Text#trimming-removing-spaces"; // untranslated
Blockly.Msg.TEXT_TRIM_OPERATOR_BOTH = "消除两侧空格";
Blockly.Msg.TEXT_TRIM_OPERATOR_LEFT = "消除左侧空格";
Blockly.Msg.TEXT_TRIM_OPERATOR_RIGHT = "消除右侧空格";
Blockly.Msg.TEXT_TRIM_TOOLTIP = "复制这段文字的同时删除两端多余的空格。";
Blockly.Msg.TODAY = "今天";
Blockly.Msg.UNDO = "撤销";
Blockly.Msg.VARIABLES_DEFAULT_NAME = "item";
Blockly.Msg.VARIABLES_GET_CREATE_SET = "创建“设定%1”";
// Blockly.Msg.VARIABLES_GET_HELPURL = "https://github.com/google/blockly/wiki/Variables#get"; // untranslated
Blockly.Msg.VARIABLES_GET_TOOLTIP = "返回此变量的值。";
Blockly.Msg.VARIABLES_SET = "将变量 %1 设定为 %2";
Blockly.Msg.VARIABLES_SET_CREATE_GET = "创建“获得%1”";
// Blockly.Msg.VARIABLES_SET_HELPURL = "https://github.com/google/blockly/wiki/Variables#set"; // untranslated
Blockly.Msg.VARIABLES_SET_TOOLTIP = "设置此变量，以使它和输入值相等。";
Blockly.Msg.VARIABLE_ALREADY_EXISTS = "已存在名为“%1”的变量。";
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

Blockly.Msg.ESP32_OPEN = "开启";
Blockly.Msg.ESP32_CLOSE = "关闭";

Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_GRAYSCALE = "灰度";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_RAINBOW = "彩虹";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_NEGATE = "数字反转";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_HEAT_INVERT = "黑白翻转";

Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_DESCARTES_LINPOLAR = "线性极";
Blockly.Msg.ESP32_AI_LCD_SHOW_IMAGE_DESCARTES_LOGPOLAR = "对数极";

Blockly.Msg.ESP32_AI_SENSOR_PATTERN_GRAYSCALE = "灰度";
Blockly.Msg.ESP32_AI_SENSOR_PATTERN_COLOR = "彩色";

Blockly.Msg.ESP32_AI_SENSOR_ENABLE_START = "开始抓取图像";
Blockly.Msg.ESP32_AI_SENSOR_ENABLE_STOP = "停止抓取图像";

Blockly.Msg.ESP32_AI_SENSOR_LEVEL_MI_H = "水平镜像";
Blockly.Msg.ESP32_AI_SENSOR_LEVEL_MI_V = "垂直翻转";

Blockly.Msg.ESP32_AI_SENSOR_SETS_CONTRAST = "对比度";
Blockly.Msg.ESP32_AI_SENSOR_SETS_BRIGHTNESS = "亮度";
Blockly.Msg.ESP32_AI_SENSOR_SETS_SATURATION = "饱和度";

Blockly.Msg.ESP32_AI2_FACE_YOLO = "人脸识别";
Blockly.Msg.ESP32_AI2_CLASS_20_YOLO = "20类识别";
Blockly.Msg.ESP32_AI2_MNIST_NET = "数字识别";

Blockly.Msg.ESP32_AI2_PHOTOGRAPH_FACE_YOLO = "人脸";
Blockly.Msg.ESP32_AI2_PHOTOGRAPH_CLASS_20_YOLO = "20类";

Blockly.Msg.ESP32_AI_TRACE_COLOR_RECTANGLE = "矩形";
Blockly.Msg.ESP32_AI_TRACE_COLOR_CROSS = "十字";

/*文本- 开始 */
Blockly.Msg.TEXT_APPEND_TEXT_HELPURL = "";
Blockly.Msg.TEXT_APPEND_TEXT_TOOLTIP = "";
Blockly.Msg.TEXT_APPEND_TEXT_MESSAGE0 = "%1 追加文本 %2";

/*文本 - 结束 */

Blockly.Msg.CHINA_CITY_MESSAGE0 = "%1 %2";
Blockly.Msg.CHINA_CITY_TOWN_MESSAGE0 = "%1 %2 %3 返回 %4";
Blockly.Msg.CHINA_CITY_CNNAME = "中文简称";
Blockly.Msg.CHINA_CITY_PINYIN = "拼音";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_LANGUAGE_1 = "简体中文";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_LANGUAGE_2 = "正體中文";

Blockly.Msg.ESP32_SENIVERSE_CITY_WEATHER_HELPURL = "";
Blockly.Msg.ESP32_SENIVERSE_CITY_WEATHER_TOOLTIP = "";
Blockly.Msg.ESP32_SENIVERSE_CITY_WEATHER_MESSAGE0 =
    "[心知天气] %1 信息 %2 地理位置 %3 API私钥 %4 %5 语言 %6 %7 温度单位 %8";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_API_1 = "天气实况";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_API_2 = "3天天气预报";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_API_3 = "6项生活指数";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_UNIT_1 = "摄氏度";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_UNIT_2 = "华氏度";

Blockly.Msg.ESP32_DEFINE_SENIVERSE_WEATHER_HELPURL = "";
Blockly.Msg.ESP32_DEFINE_SENIVERSE_WEATHER_TOOLTIP = "";
Blockly.Msg.ESP32_DEFINE_SENIVERSE_WEATHER_MESSAGE0 = "设定 %1 为 %2";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO_TOOLTIP = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO_MESSAGE0 = "%1 [心知天气] 通用字段 %2";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO1_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO1_TOOLTIP = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO1_MESSAGE0 = "%1 [心知天气] 天气实况 %2";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO2_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO2_TOOLTIP =
    "风向角度，范围0~360\n风速，单位km/h（当unit=c时）、mph（当unit=f时）";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO2_MESSAGE0 = "%1 [心知天气] 3天天气预报 %2 的 %3";

Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO3_HELPURL = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO3_TOOLTIP = "";
Blockly.Msg.ESP32_GET_SENIVERSE_WEATHER_INFO3_MESSAGE0 = "%1 [心知天气] 6项生活指数 %2";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_city_name = "城市名称";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_city_id = "城市ID";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_country = "国家代码";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_path = "行政归属";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_timezone = "时区";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_timezone_offset = "UTC偏移量";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_last_update_date = "数据更新日期";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_last_update = "数据更新时间";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_object = "原始字典对象";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_text = "天气现象";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_code = "天气现象代码";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_temperature = "温度";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_today = "今天";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_tomorrow = "明天";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_the_day_after_tomorrow = "后天";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_date = "日期";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_text_day = "白天天气现象";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_code_day = "白天天气现象代码";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_text_night = "晚间天气现象";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_code_night = "晚间天气现象代码";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_high = "当天最高温度";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_low = "当天最低温度";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_direction = "风向";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_direction_degree = "风向角度";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_speed = "风速";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_wind_scale = "风力等级";

Blockly.Msg.ESP32_SENIVERSE_WEATHER_car_washing = "洗车指数";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_dressing = "穿衣指数";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_flu = "感冒指数";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_sport = "运动指数";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_travel = "旅游指数";
Blockly.Msg.ESP32_SENIVERSE_WEATHER_uv = "紫外线指数";

/*
Blockly.Msg.ESP32_SENIVERSE_WEATHER_CODE = '天气现象代码';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEMP_C = '气温（摄氏度）';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEMP_F = '气温（华氏度）';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEXT_ZHS = '天气现象文字';
Blockly.Msg.ESP32_SENIVERSE_WEATHER_TEXT_ZHT = '天氣現象文字';*/

Blockly.Msg.ESP32_RED = "红";
Blockly.Msg.ESP32_GREEN = "绿";
Blockly.Msg.ESP32_BLUE = "蓝";

Blockly.Msg.MIDI_PIANO = "平台钢琴"; //ACOUSTIC GRAND PIANO
Blockly.Msg.MIDI_BRIGHTACOUSTICPIANO = "亮音钢琴";
Blockly.Msg.MIDI_ELECTRICGRANDPIANO = "电钢琴";
Blockly.Msg.MIDI_HARPSICHORD = "大键琴";
Blockly.Msg.MIDI_CELESTA = "钢片琴";
Blockly.Msg.MIDI_GLOCKENSPIEL = "钟琴";
Blockly.Msg.MIDI_MUSICALBOX = "音乐盒";
Blockly.Msg.MIDI_MARIMBA = "马林巴琴";
Blockly.Msg.MIDI_XYLOPHONE = "木琴";
Blockly.Msg.MIDI_TUBULARBELL = "管钟";
Blockly.Msg.MIDI_DULCIMER = "洋琴";
Blockly.Msg.MIDI_VIBRAPHONE = "颤音琴"; //VIBRAPHONE
Blockly.Msg.MIDI_ORGAN = "音栓风琴"; //DRAWBAR ORGAN
Blockly.Msg.MIDI_ACOUSTIC_GUITAR = "木吉他"; //ACOUSTIC GUITAR
Blockly.Msg.MIDI_ELECTRIC_GUITAR = "电吉他"; //ELECTRIC GUITAR
Blockly.Msg.MIDI_ACOUSTIC_BASS = "民谣贝斯"; //ACOUSTIC BASS
Blockly.Msg.MIDI_STRING_ENSEMBLE = "弦乐合奏"; //STRING ENSEMBLE
Blockly.Msg.MIDI_VIOLIN = "小提琴"; //VIOLIN
Blockly.Msg.MIDI_TRUMPET = "小号"; //TRUMPET
Blockly.Msg.MIDI_SAX = "萨克斯"; //SAX
Blockly.Msg.MIDI_STEEL_DRUMS = "钢鼓"; //STEEL DRUMS
Blockly.Msg.MIDI_LEAD = "合成音主旋律"; //LEAD
Blockly.Msg.MIDI_PAD = "合成音衬底"; //PAD

Blockly.Msg.ESP32_PLUS_1 = "加1";
Blockly.Msg.ESP32_MINUS_1 = "減1";

Blockly.Msg.ESP32_LCD_OBJECT_HELPURL = "";
Blockly.Msg.ESP32_LCD_OBJECT_MESSAGE0 = "LCD1602 初始化";
Blockly.Msg.ESP32_LCD_OBJECT_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_PRINT_HELPURL = "";
Blockly.Msg.ESP32_LCD_PRINT_MESSAGE0 = "LCD1602 显示 %1";
Blockly.Msg.ESP32_LCD_PRINT_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_HOME_HELPURL = "";
Blockly.Msg.ESP32_LCD_HOME_MESSAGE0 = "LCD1602 光标 回到原点";
Blockly.Msg.ESP32_LCD_HOME_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_CURSOR_HELPURL = "";
Blockly.Msg.ESP32_LCD_CURSOR_MESSAGE0 = "LCD1602 光标 %1";
Blockly.Msg.ESP32_LCD_CURSOR_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_SET_CURSOR_HELPURL = "";
Blockly.Msg.ESP32_LCD_SET_CURSOR_MESSAGE0 = "LCD1602 起始点 行 %2 列 %1";
Blockly.Msg.ESP32_LCD_SET_CURSOR_TOOLTIP = "行列从0开始计数";

Blockly.Msg.ESP32_LCD_CLEAR_HELPURL = "";
Blockly.Msg.ESP32_LCD_CLEAR_MESSAGE0 = "LCD1602 清屏";
Blockly.Msg.ESP32_LCD_CLEAR_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_CURSOR_BLINK = "闪烁";
Blockly.Msg.ESP32_LCD_CURSOR_NO_BLINK = "不闪烁";

Blockly.Msg.ESP32_LEFT_TO_RIGHT = "从左向右";
Blockly.Msg.ESP32_RIGHT_TO_LEFT = "从右向左";

Blockly.Msg.ESP32_LCD_TEXT_DIRECTION_HELPURL = "";
Blockly.Msg.ESP32_LCD_TEXT_DIRECTION_MESSAGE0 = "LCD1602 文字方向 %1";
Blockly.Msg.ESP32_LCD_TEXT_DIRECTION_TOOLTIP = "";

Blockly.Msg.ESP32_LCD_MOVE_HELPURL = "";
Blockly.Msg.ESP32_LCD_MOVE_MESSAGE0 = "LCD1602 向 %1 滚动一格";
Blockly.Msg.ESP32_LCD_MOVE_TOOLTIP = "";

Blockly.Msg.ESP32_IR_TRANS_HELPURL = "";
Blockly.Msg.ESP32_IR_TRANS_MESSAGE0 = "红外发送 单字节字符串 %1 tx 引脚 %2";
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
    "MQTT 腾讯物联网 %1 服务器 %2 Port %3 AppId %4 Device %5 -- 传出参数 -- %6 ReportTopic %7 ControlTopic %8";
Blockly.Msg.MQTT_TENCENT_SETUP_TOOLTIP = "";

Blockly.Msg.MQTT_TENCENT_SETUPS_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient";
Blockly.Msg.MQTT_TENCENT_SETUPS_MESSAGE0 =
    "MQTT 腾讯物联网 %1 服务器 %2 Port %3 AppId %4 Device %5 -- 传出参数 -- %6 ReportTopic %7 ControlTopic %8";
Blockly.Msg.MQTT_TENCENT_SETUPS_TOOLTIP = "";

Blockly.Msg.MQTT_SETUP_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_SETUP_MESSAGE0 = "MQTT-Easy IoT %1 服务器 %2  Client ID %5 Iot_id %3 Iot_pwd %4";
Blockly.Msg.MQTT_SETUP_TOOLTIP = "";

Blockly.Msg.MQTT_CONNECT_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_CONNECT_MESSAGE0 = "连接 MQTT";
Blockly.Msg.MQTT_CONNECT_TOOLTIP = "";

Blockly.Msg.MQTT_PUBLISH_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_PUBLISH_MESSAGE0 = "发布 %1  至  主题 %2";
Blockly.Msg.MQTT_PUBLISH_TOOLTIP = "";

Blockly.Msg.MQTT_REC_FROM_TOPIC_HELPURL =
    "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_REC_FROM_TOPIC_MESSAGE0 = "当从主题 %1 接收到 %2 时";
Blockly.Msg.MQTT_REC_FROM_TOPIC_TOOLTIP = "";

Blockly.Msg.MQTT_RECEIVE_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_RECEIVE_MESSAGE0 = "当从主题 %1 接收到 %2 时";
Blockly.Msg.MQTT_RECEIVE_TOOLTIP = '参数"主题"只接受变量';

Blockly.Msg.MQTT_WAIT_MSG_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_WAIT_MSG_MESSAGE0 = "MQTT 等待主题消息 以 %1 模式";
Blockly.Msg.MQTT_WAIT_MSG_TOOLTIP = "建议放在'一直重复'中运行";

Blockly.Msg.MQTT_DISCONNECT_HELPURL = "https://mpython.readthedocs.io/zh/master/tutorials/advance/iot/mqtt.html#id2";
Blockly.Msg.MQTT_DISCONNECT_MESSAGE0 = "MQTT 断开连接";
Blockly.Msg.MQTT_DISCONNECT_TOOLTIP = "";

Blockly.Msg.MQTT_LAST_WILL_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient.set_last_will";
Blockly.Msg.MQTT_LAST_WILL_MESSAGE0 = "设置 MQTT 主题 %2 离线消息 %1";
Blockly.Msg.MQTT_LAST_WILL_TOOLTIP = "设置 MQTT last will 消息。应该在 connect() 之前调用。";

Blockly.Msg.MQTT_LAST_WILL_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/umqtt.simple.html?highlight=mqtt#MQTTClient.set_last_will";
Blockly.Msg.MQTT_LAST_WILL_MESSAGE0 = "设置 MQTT 主题 %2 离线消息 %1";
Blockly.Msg.MQTT_LAST_WILL_TOOLTIP = "设置 MQTT last will 消息。应该在 connect() 之前调用。";

Blockly.Msg.ESP32_IR_RECV_HELPURL = "";
Blockly.Msg.ESP32_IR_RECV_MESSAGE0 = "红外接收 整型  rx 引脚 %1";
Blockly.Msg.ESP32_IR_RECV_TOOLTIP = "第一次接收总为空";

/*掌控板 - 扩展 - 结束 */

Blockly.Msg.wulinkpython_bme280_hum_tem_pre_MESSAGE0 = "%1";
Blockly.Msg.wulinkpython_bme280_hum_tem_pre_TOOLTIP = "气压单位Pa, 温度单位摄氏度, 环境湿度单位%";

Blockly.Msg.LIST_FIRST_INDEX_HELPURL = "";
Blockly.Msg.LIST_FIRST_INDEX_MESSAGE0 = "项 %1 在列表 %2 %3 出现的位置";
Blockly.Msg.LIST_FIRST_INDEX_TOOLTIP = "";

Blockly.Msg.FIRST = "第一次";
Blockly.Msg.LAST = "最后一次";

Blockly.Msg.ESP32_USOCKET_BLOCK = "阻塞";
Blockly.Msg.ESP32_USOCKET_UNBLOCK = "非阻塞";

Blockly.Msg.ESP32_USOCKET_SETSOCKOPT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket";
Blockly.Msg.ESP32_USOCKET_SETSOCKOPT_MESSAGE0 = "设置socket %1 地址 %2 类型 %3";
Blockly.Msg.ESP32_USOCKET_SETSOCKOPT_TOOLTIP =
    "设置给定套接字选项的值。所需的符号常量在套接字模块中定义（SO_ *等）。该值可以是整数或表示缓冲区的类字节对象。";

Blockly.Msg.ESP32_USOCKET_READLINE_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.accept";
Blockly.Msg.ESP32_USOCKET_READLINE_MESSAGE0 = "socket %1 接收一行数据，遇换行符结束并返回接收数据的对象";
Blockly.Msg.ESP32_USOCKET_READLINE_TOOLTIP = " 接收一行数据，遇换行符结束，并返回接收数据的对象";

Blockly.Msg.ESP32_USOCKET_SETBLOCKING_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.setblocking";
Blockly.Msg.ESP32_USOCKET_SETBLOCKING_MESSAGE0 = "设 socket %1 为 %2 模式";
Blockly.Msg.ESP32_USOCKET_SETBLOCKING_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_READ_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.read";
Blockly.Msg.ESP32_USOCKET_READ_MESSAGE0 = "从socket %1 读取 %2 字节并返回字节对象";
Blockly.Msg.ESP32_USOCKET_READ_TOOLTIP = "若未给定读取数量 ，则按照类似 socket.readall() 的模式运行";

Blockly.Msg.ESP32_ESC_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.setblocking";
Blockly.Msg.ESP32_ESC_MESSAGE0 = "设 socket %1 为 %2 模式";
Blockly.Msg.ESP32_ESC_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_SETTIMEOUT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.settimeout";
Blockly.Msg.ESP32_USOCKET_SETTIMEOUT_MESSAGE0 = "socket %1 设超时时间 %2 秒";
Blockly.Msg.ESP32_USOCKET_SETTIMEOUT_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_SENDALL_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.send";
Blockly.Msg.ESP32_USOCKET_SENDALL_MESSAGE0 = "socket %1 连续发送 %2 并返回发送的字节数";
Blockly.Msg.ESP32_USOCKET_SENDALL_TOOLTIP =
    "将所有数据发送到套接字。套接字必须连接到远程套接字。与 send() 此不同，此方法将尝试通过连续发送数据块来发送所有数据。";

Blockly.Msg.ESP32_USOCKET_SENDS_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.send";
Blockly.Msg.ESP32_USOCKET_SENDS_MESSAGE0 = "socket %1 发送 %2 并返回发送的字节数";
Blockly.Msg.ESP32_USOCKET_SENDS_TOOLTIP =
    '将数据发送到套接字。套接字必须连接到远程套接字。返回发送的字节数，可能小于数据长度 ("short write")。';

Blockly.Msg.ESP32_USOCKET_SEND_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.send";
Blockly.Msg.ESP32_USOCKET_SEND_MESSAGE0 = "socket %1 发送 %2 并返回发送的字节数";
Blockly.Msg.ESP32_USOCKET_SEND_TOOLTIP =
    "Send data to the socket. The socket must be connected to a remote socket. Returns number of bytes sent, which may be smaller than the length of data (“short write”).";

Blockly.Msg.ESP32_USOCKET_SENDTO_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.sendto";
Blockly.Msg.ESP32_USOCKET_SENDTO_MESSAGE0 = "socket %1 发送 %2 到地址 %3";
Blockly.Msg.ESP32_USOCKET_SENDTO_TOOLTIP =
    "Send data to the socket. The socket should not be connected to a remote socket, since the destination socket is specified by address.";

Blockly.Msg.ESP32_USOCKET_RECV_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.recv";
Blockly.Msg.ESP32_USOCKET_RECV_MESSAGE0 = "socket %1 接收并返回接收到的数据对象 最大数据量为 %2";
Blockly.Msg.ESP32_USOCKET_RECV_TOOLTIP = "";

Blockly.Msg.ESP32_TEXT_ESC_HELPURL = "";
Blockly.Msg.ESP32_TEXT_ESC_MESSAGE0 = "文本转义字符 %1";
Blockly.Msg.ESP32_TEXT_ESC_TOOLTIP = "文本转义字符";

Blockly.Msg.ESP32_USOCKET_RECVFROM_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.recvfrom";
Blockly.Msg.ESP32_USOCKET_RECVFROM_MESSAGE0 = "socket %1 接收并返回接收到的数据元组 最大数据量为 %2";
Blockly.Msg.ESP32_USOCKET_RECVFROM_TOOLTIP = "元组格式 (bytes, address)";

Blockly.Msg.ESP32_USOCKET_CONNECT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.connect";
Blockly.Msg.ESP32_USOCKET_CONNECT_MESSAGE0 = "socket %1 连接 host %2 端口 %3";
Blockly.Msg.ESP32_USOCKET_CONNECT_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_GETADDRINFO_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.getaddrinfo";
Blockly.Msg.ESP32_USOCKET_GETADDRINFO_MESSAGE0 = "解析 host %1 端口 %2 并返回 ip";
Blockly.Msg.ESP32_USOCKET_GETADDRINFO_TOOLTIP = "需联网";

Blockly.Msg.ESP32_USOCKET_ACCEPT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.accept";
Blockly.Msg.ESP32_USOCKET_ACCEPT_MESSAGE0 = "socket %1 接收连接请求并返回socket元组";
Blockly.Msg.ESP32_USOCKET_ACCEPT_TOOLTIP =
    "接收连接请求。socket需要指定地址并监听连接。返回值是 (conn, address)。\nconn：新的socket对象，可以用来收发消息\naddress：连接到服务器的客户端地址";

Blockly.Msg.ESP32_USOCKET_LISTEN_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.listen";
Blockly.Msg.ESP32_USOCKET_LISTEN_MESSAGE0 = "监听socket %1 backlog个数 %2";
Blockly.Msg.ESP32_USOCKET_LISTEN_TOOLTIP = "backlog ：接受套接字的最大个数，至少为0，如果没有指定，则默认一个合理值。";

Blockly.Msg.ESP32_USOCKET_BIND_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.bind";
Blockly.Msg.ESP32_USOCKET_BIND_MESSAGE0 = "socket %1 绑定地址 %2 端口 %3";
Blockly.Msg.ESP32_USOCKET_BIND_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_CLOSE_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket.close";
Blockly.Msg.ESP32_USOCKET_CLOSE_MESSAGE0 = "socket %1 关闭";
Blockly.Msg.ESP32_USOCKET_CLOSE_TOOLTIP = "";

Blockly.Msg.ESP32_USOCKET_INIT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/pythonStd/usocket.html#usocket.socket";
Blockly.Msg.ESP32_USOCKET_INIT_MESSAGE0 = "创建 socket %1 地址 %2 类型 %3";
Blockly.Msg.ESP32_USOCKET_INIT_TOOLTIP =
    "AF_INET:=2 — TCP/IP – IPv4\nAF_INET6 :=10 — TCP/IP – IPv6\nSOCK_STREAM:=1 — TCP流\nSOCK_DGRAM:=2 — UDP数据报\nSOCK_RAW :=3 — 原始套接字\nSO_REUSEADDR : =4 — socket可重用\n";

Blockly.Msg.ESP32_GET_POST_HELPURL = "";
Blockly.Msg.ESP32_GET_POST_MESSAGE0 = "%1 请求网址 %2 提交字段 %3";
//Blockly.Msg.ESP32_GET_POST_TOOLTIP = '*data*（可选）在请求正文中发送的字典或元组列表[（键，值）]（将是表单编码的），字节或类文件对象。\n*json*（可选）在请求正文中发送的json数据。\n*headers*（可选）要与请求一起发送的HTTP标头字典。';
Blockly.Msg.ESP32_GET_POST_TOOLTIP = "";

Blockly.Msg.ESP32_UREQUESTS_GET_POST_HELPURL = "";
Blockly.Msg.ESP32_UREQUESTS_GET_POST_TOOLTIP = "";
Blockly.Msg.ESP32_UREQUESTS_GET_POST_MESSAGE0 = "%1 请求网址 %2 提交字段 %3";

Blockly.Msg.ESP32_UREQUESTS_POST_FILE_HELPURL = "";
Blockly.Msg.ESP32_UREQUESTS_POST_FILE_TOOLTIP = "";
Blockly.Msg.ESP32_UREQUESTS_POST_FILE_MESSAGE0 = "Post 提交文件 %1 请求网址 %2 文件路径 %3 Mime类型 %4 附加字段 %5";

Blockly.Msg.ESP32_RESPONSE_HELPURL = "";
Blockly.Msg.ESP32_RESPONSE_MESSAGE0 = "响应内容 形式 %1";
Blockly.Msg.ESP32_RESPONSE_TOOLTIP = "";

Blockly.Msg.STRING = "字符串";
Blockly.Msg._BYTE = "二进制";
Blockly.Msg.BYTES = "字节";
Blockly.Msg.TEXT = "文本";

Blockly.Msg.ESP32_RESPONSE_ATTRIBUTE_HELPURL = "";
Blockly.Msg.ESP32_RESPONSE_ATTRIBUTE_MESSAGE0 = "响应属性 %1";
Blockly.Msg.ESP32_RESPONSE_ATTRIBUTE_TOOLTIP = "";

Blockly.Msg.ESP32_SETS_PIN_MODE_HELPURL = "";
Blockly.Msg.ESP32_SETS_PIN_MODE_TOOLTIP = "右键帮助，查看引脚声明";
Blockly.Msg.ESP32_SETS_PIN_MODE_MESSAGE0 = "设置引脚 %1 功能为 %2 驱动能力 %3";
Blockly.Msg.ESP32_SETS_PIN_MODE_MESSAGE1 = "设置引脚 %1 功能为 %2 模式 %3";

Blockly.Msg.ESP32_SET_PIN_IN = "输入";
Blockly.Msg.ESP32_SET_PIN_PUSH_PULL_OUT = "推挽输出";
Blockly.Msg.ESP32_SET_PIN_LEAKY_OUT = "开漏输出";
Blockly.Msg.ESP32_SET_PIN_PWM = "PWM";
Blockly.Msg.ESP32_SET_PIN_ANALOG = "模拟";

Blockly.Msg.ESP32_SET_PIN_NO_PULL = "无上下拉";
Blockly.Msg.ESP32_SET_PIN_DOWN_PULL = "下拉";
Blockly.Msg.ESP32_SET_PIN_UP_PULL = "上拉";

Blockly.Msg.ESP32_SET_PIN_DRIVE_NONE = "无";
Blockly.Msg.ESP32_SET_PIN_DRIVE_5MA = "5mA";
Blockly.Msg.ESP32_SET_PIN_DRIVE_10MA = "10mA";
Blockly.Msg.ESP32_SET_PIN_DRIVE_20MA = "20mA";
Blockly.Msg.ESP32_SET_PIN_DRIVE_40MA = "40mA";

Blockly.Msg.ESP32_LOCK_OBJECT_ACQUIRE_LOCK_HELPURL = "";
Blockly.Msg.ESP32_LOCK_OBJECT_ACQUIRE_LOCK_MESSAGE0 = "线程锁对象 %1 请求锁";
Blockly.Msg.ESP32_LOCK_OBJECT_ACQUIRE_LOCK_TOOLTIP = "";

Blockly.Msg.ESP32_START_NEW_THREAD_HELPURL = "";
Blockly.Msg.ESP32_START_NEW_THREAD_MESSAGE0 = "子线程 %1";
Blockly.Msg.ESP32_START_NEW_THREAD_TOOLTIP = "";

Blockly.Msg.ESP32_UART_INIT_HELPURL = "";
Blockly.Msg.ESP32_UART_INIT_MESSAGE0 = "串口 %4 初始化 波特率 %1 tx %2 rx %3";
Blockly.Msg.ESP32_UART_INIT_MESSAGE1 =
    "串口 %4 初始化 波特率 %1 tx %2 rx %3 数据位 %5 校验位 %6 停止位 %7 超时时间(ms) %8";
Blockly.Msg.ESP32_UART_INIT_TOOLTIP =
    "掌控板支持3组串口。0用于REPL，剩下1、2两组串口可用。所有引脚均可以作为串口的输入RX，除 P2、P3 、P4 、P10 只能作为输入，其余所有的引脚理论上都可以作为输出TX。";

Blockly.Msg.ESP32_UART_DEINIT_HELPURL = "";
Blockly.Msg.ESP32_UART_DEINIT_MESSAGE0 = "关闭串口 %1";
Blockly.Msg.ESP32_UART_DEINIT_TOOLTIP = "关闭 UART 总线";

Blockly.Msg.ESP32_UART_WRITE_STR_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_STR_MESSAGE0 = "串口 %1 写入文本 %2 %3";
Blockly.Msg.ESP32_UART_WRITE_STR_TOOLTIP = "将文本写入总线。\n返回值：写入或 None 超时的字节数。";

Blockly.Msg.ESP32_UART_WRITE_HEX_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_HEX_MESSAGE0 = "串口 %1 发送16进制字符串 %2 %3";
Blockly.Msg.ESP32_UART_WRITE_HEX_TOOLTIP = "";

Blockly.Msg.ESP32_UART_HAS_DATA_HELPURL = "";
Blockly.Msg.ESP32_UART_HAS_DATA_MESSAGE0 = "串口 %1 有可读数据？";
Blockly.Msg.ESP32_UART_HAS_DATA_TOOLTIP =
    "返回一个整数，计算可以无阻塞地读取的字符数。\n如果没有可用字符，它将返回0，如果有字符，则返回正数。\n即使有多个可读的字符，该方法也可以返回1。";

Blockly.Msg.ESP32_UART_READLINE_HELPURL = "";
Blockly.Msg.ESP32_UART_READLINE_MESSAGE0 = "串口 %1 读取一行数据";
Blockly.Msg.ESP32_UART_READLINE_TOOLTIP = "读一行，以换行符结尾。\n返回值：读取行或 None 超时。";

Blockly.Msg.ESP32_UART_READ_HELPURL = "";
Blockly.Msg.ESP32_UART_READ_MESSAGE0 = "串口 %1 读取数据";
Blockly.Msg.ESP32_UART_READ_TOOLTIP = "读取尽可能多的串口数据\n返回值：包含读入字节的字节列表。若读取超时则返回 None。";

Blockly.Msg.ESP32_UART_READ_BYTES_HELPURL = "";
Blockly.Msg.ESP32_UART_READ_BYTES_MESSAGE0 = "串口 %1 读取字节";
Blockly.Msg.ESP32_UART_READ_BYTES_TOOLTIP =
    "读取尽可能多的串口数据\n返回值：包含读入字节的字节列表。若读取超时则返回 None。";

Blockly.Msg.ESP32_UART_READ_LENGTH_HELPURL = "";
Blockly.Msg.ESP32_UART_READ_LENGTH_MESSAGE0 = "串口 %1 读取数据 长度 %2";
Blockly.Msg.ESP32_UART_READ_LENGTH_TOOLTIP =
    "读取指定长度字节数据\n返回值：包含读入字节的字节列表。若读取超时则返回 None。";

Blockly.Msg.ESP32_UART_READ_BYTES_LENGTH_HELPURL = "https://www.yuque.com/twen51/esp32c3/sma76o8bdvggzmi9#AcSwo";
Blockly.Msg.ESP32_UART_READ_BYTES_LENGTH_MESSAGE0 = "串口 %1 读取字节 长度 %2";
Blockly.Msg.ESP32_UART_READ_BYTES_LENGTH_TOOLTIP =
    "读取指定长度字节数据\n返回值：包含读入字节的字节列表。若读取超时则返回 None。";

Blockly.Msg.ESP32_UART_WRITE_BYTE_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_BYTE_MESSAGE0 = "串口 %1 写入单字节 %2";
Blockly.Msg.ESP32_UART_WRITE_BYTE_TOOLTIP =
    "参数取值为 0~255 整数\n将字节写入总线。\n返回值：写入或 None 超时的字节数。";

Blockly.Msg.ESP32_UART_WRITE_BYTES_HELPURL = "";
Blockly.Msg.ESP32_UART_WRITE_BYTES_MESSAGE0 = "串口 %1 写入字节数组 %2";
Blockly.Msg.ESP32_UART_WRITE_BYTES_TOOLTIP = "将字节数组写入总线。\n返回值：写入或 None 超时的字节数。";

Blockly.Msg.ESP32_BAUDRATE_HELPURL = "";
Blockly.Msg.ESP32_BAUDRATE_MESSAGE0 = "%1";
Blockly.Msg.ESP32_BAUDRATE_TOOLTIP = "";

Blockly.Msg.ESP32_HIGH_LOW_HELPURL = "";
Blockly.Msg.ESP32_HIGH_LOW_MESSAGE0 = "%1";
Blockly.Msg.ESP32_HIGH_LOW_TOOLTIP = "";

Blockly.Msg.ESP32_TEN_CONVERT_TO_HELPURL = "";
Blockly.Msg.ESP32_TEN_CONVERT_TO_MESSAGE0 = "10进制整数 %1 转化为 %2 字符串";
Blockly.Msg.ESP32_TEN_CONVERT_TO_TOOLTIP = "";

Blockly.Msg.ESP32_BIN = "二进制";
Blockly.Msg.ESP32_OCT = "八进制";
Blockly.Msg.ESP32_HEX = "十六进制";

Blockly.Msg.ESP32_CONVERT_TO_TEN_HELPURL = "";
Blockly.Msg.ESP32_CONVERT_TO_TEN_MESSAGE0 = "%1 字符串 %2 转 10进制整数";
Blockly.Msg.ESP32_CONVERT_TO_TEN_TOOLTIP = "";

Blockly.Msg.ESP32_TEN_CONVERTED_TO_BYTES_HELPURL = "";
Blockly.Msg.ESP32_TEN_CONVERTED_TO_BYTES_MESSAGE0 = "10进制整数 %2 转 %1 字节";
Blockly.Msg.ESP32_TEN_CONVERTED_TO_BYTES_TOOLTIP = "";

Blockly.Msg.ESP32_INT_TO_CHR_HELPURL = "";
Blockly.Msg.ESP32_INT_TO_CHR_MESSAGE0 = "整型 %1 转  ASCII 单字符";
Blockly.Msg.ESP32_INT_TO_CHR_TOOLTIP = "ASCII：基于拉丁字母的一套电脑编码系统，主要用于显示现代英语和其他西欧语言。";

Blockly.Msg.ESP32_CHR_TO_INT_HELPURL = "";
Blockly.Msg.ESP32_CHR_TO_INT_MESSAGE0 = "ASCII 单字符 %1 转 整型";
Blockly.Msg.ESP32_CHR_TO_INT_TOOLTIP = "ASCII是基于拉丁字母的一套电脑编码系统，主要用于显示现代英语和其他西欧语言。";

Blockly.Msg.ESP32_STR_TO_HEX_HELPURL = "";
Blockly.Msg.ESP32_STR_TO_HEX_MESSAGE0 = "字符串 %1 转 十六进制 字节";
Blockly.Msg.ESP32_STR_TO_HEX_TOOLTIP = "返回结果中用空格分隔两个十六进制数";

Blockly.Msg.ESP32_HEX_TO_BIN_STR_HELPURL = "";
Blockly.Msg.ESP32_HEX_TO_BIN_STR_MESSAGE0 = "十六进制字符串 %1 转 二进制 字节";
Blockly.Msg.ESP32_HEX_TO_BIN_STR_TOOLTIP = "";

Blockly.Msg.ESP32_DATA_TO_BASE64_HELPURL = "";
Blockly.Msg.ESP32_DATA_TO_BASE64_MESSAGE0 = "%1 以 base64 格式编码 返回字节对象";
Blockly.Msg.ESP32_DATA_TO_BASE64_TOOLTIP = "Base64编码是从二进制到字符的过程";

Blockly.Msg.ESP32_BASE64_TO_DATA_HELPURL = "";
Blockly.Msg.ESP32_BASE64_TO_DATA_MESSAGE0 = "解码 base64 数据 %1 返回字节对象";
Blockly.Msg.ESP32_BASE64_TO_DATA_TOOLTIP = "Base64编码是从二进制到字符的过程";

Blockly.Msg.ESP32_UJSON_DUMPS_HELPURL = "";
Blockly.Msg.ESP32_UJSON_DUMPS_MESSAGE0 = "%1 转 json 字符串";
Blockly.Msg.ESP32_UJSON_DUMPS_TOOLTIP =
    "JSON 格式的 key 必须是字符串，value 可以是合法的 JSON 数据类型（字符串, 数字, 对象, 数组, 布尔值或 none）";

Blockly.Msg.ESP32_UJSON_LOADS_HELPURL = "";
Blockly.Msg.ESP32_UJSON_LOADS_MESSAGE0 = "解析 json 字符串 %1 返回对象";
Blockly.Msg.ESP32_UJSON_LOADS_TOOLTIP =
    "JSON 格式的 key 必须是字符串，value 可以是合法的 JSON 数据类型（字符串, 数字, 对象, 数组, 布尔值或 none）";

Blockly.Msg.ESP32_CUSTOM_CODE_HELPURL = "";
Blockly.Msg.ESP32_CUSTOM_CODE_TOOLTIP = "";
Blockly.Msg.ESP32_CUSTOM_CODE_MESSAGE0 = "%1 自定义代码 %2 %3";
Blockly.Msg.ESP32_CUSTOM_TYPE_IMPORT = "置顶";
Blockly.Msg.ESP32_CUSTOM_TYPE_NORMAL = "普通";

/* 掌控板_物联网 */
Blockly.Msg.ESP32_BLYNK_TERMINAL_WIDGET_VPIN_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_TERMINAL_WIDGET_VPIN_MESSAGE0 = "自定义终端部件 Terminal 虚拟管脚 V %1";
Blockly.Msg.ESP32_BLYNK_TERMINAL_WIDGET_VPIN_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_SYNC_VIRTUAL_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SYNC_VIRTUAL_MESSAGE0 = "同步虚拟管脚的状态 V %1";
Blockly.Msg.ESP32_BLYNK_SYNC_VIRTUAL_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_ON_DISCONNECTED_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_ON_DISCONNECTED_MESSAGE0 = "当 Blynk 断开连接时";
Blockly.Msg.ESP32_BLYNK_ON_DISCONNECTED_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_ON_CONNECTED_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_ON_CONNECTED_MESSAGE0 = "当 Blynk 连接时";
Blockly.Msg.ESP32_BLYNK_ON_CONNECTED_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNKTIMER_RUN_HELPURL = "";
Blockly.Msg.ESP32_BLYNKTIMER_RUN_MESSAGE0 = "运行 Blynk 定时器进程";
Blockly.Msg.ESP32_BLYNKTIMER_RUN_TOOLTIP = "建议放在 '一直重复' 中循环执行";

Blockly.Msg.ESP32_BLYNK_GET_TIMERS_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_GET_TIMERS_MESSAGE0 = "可用的 Blynk 定时器";
Blockly.Msg.ESP32_BLYNK_GET_TIMERS_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_STOP_TIMERS_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_STOP_TIMERS_MESSAGE0 = "停止 Blynk 定时器 %1";
Blockly.Msg.ESP32_BLYNK_STOP_TIMERS_TOOLTIP =
    '注意:\n定时器序号为自动获取，自上而下，从0开始且连续，不可"定时器0，定时器2"，此处暴露序号参数为方便查看！\n参数:\nno_timers_err=False-如果所有计时器都停止，禁用异常触发';

Blockly.Msg.ESP32_UART_INPUT_HELPURL = "";
Blockly.Msg.ESP32_UART_INPUT_MESSAGE0 = "从串口获取文本 提示语句 %1";
Blockly.Msg.ESP32_UART_INPUT_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_SET_PROPERTY_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SET_PROPERTY_MESSAGE0 = "给虚拟管脚添加   属性 %1 值 %2";
Blockly.Msg.ESP32_BLYNK_SET_PROPERTY_TOOLTIP =
    "放于 read 或 write 事件中，虚拟管脚由事件决定，与该管脚绑定的组件会拥有添加的属性";

Blockly.Msg.ESP32_BLYNK_EMAIL_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_EMAIL_MESSAGE0 = "向预设邮箱发邮件 %1 主题 %2 正文 %3";
Blockly.Msg.ESP32_BLYNK_EMAIL_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNK_RUN_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_RUN_MESSAGE0 = "运行 Blynk 进程";
Blockly.Msg.ESP32_BLYNK_RUN_TOOLTIP = "建议放在 '一直重复' 中循环执行";

Blockly.Msg.ESP32_BLYNK_APP_NOTIFY_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_APP_NOTIFY_MESSAGE0 = "Blynk APP 显示通知 %1";
Blockly.Msg.ESP32_BLYNK_APP_NOTIFY_TOOLTIP = "";

Blockly.Msg.ESP32_BLYNKTIMER_HELPURL = "";
Blockly.Msg.ESP32_BLYNKTIMER_MESSAGE0 = "Blynk 定时器 %1 %2 周期 %3 秒";
Blockly.Msg.ESP32_BLYNKTIMER_TOOLTIP =
    '注意:\n定时器序号为自动获取，自上而下，从0开始且连续，不可"定时器0，定时器2"，此处暴露序号参数为方便查看！\n参数:\nno_timers_err=False-如果所有计时器都停止，禁用异常触发';

Blockly.Msg.ESP32_BLYNK_SENSOR_DATA_TO_APP_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SENSOR_DATA_TO_APP_MESSAGE0 = "发送数据 %1 到 Blynk APP 的 虚拟管脚 V %2";
Blockly.Msg.ESP32_BLYNK_SENSOR_DATA_TO_APP_TOOLTIP = "虚拟管脚：V0 ~ V255";

Blockly.Msg.ESP32_BLYNK_SETUP_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_SETUP_MESSAGE0 = "Blynk 设置 %1 服务器 %2 端口 %3 授权码 %4";
Blockly.Msg.ESP32_BLYNK_SETUP_TOOLTIP =
    "服务器可填 blynk-cloud.com（官网） 或者 blynk.mpython.cn（国内）\n默认端口为 8080\n注意：手机APP访问端口为 9443";

Blockly.Msg.ESP32_BLYNK_APP_DATA_HELPURL = "";
Blockly.Msg.ESP32_BLYNK_APP_DATA_MESSAGE0 = "当 从 Blynk APP 收到 虚拟管脚 V %1 的值 %2";
Blockly.Msg.ESP32_BLYNK_APP_DATA_TOOLTIP = "虚拟管脚：V0 ~ V255";

Blockly.Msg.ESP32_ONENET_DISCONNECT_MESSAGE0 = "OneNET 断开连接";
Blockly.Msg.ESP32_ONENET_DISCONNECT_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_DISCONNECT_HELPURL = "";

Blockly.Msg.ESP32_ONENET_RECV_MESSAGE0 = "当 从 OneNET 收到消息 %1 时";
Blockly.Msg.ESP32_ONENET_RECV_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_RECV_HELPURL = "";
Blockly.Msg.ESP32_ONENET_RECV_MSG_MESSAGE0 = "当 从 OneNET 收到特定消息 %1 时";
Blockly.Msg.ESP32_ONENET_RECV_MSG_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_RECV_MSG_HELPURL = "";

Blockly.Msg.ESP32_ONENET_PUB_VALUE_MESSAGE0 = "向 OneNET 发送数据流 名称 %1 值 %2";
Blockly.Msg.ESP32_ONENET_PUB_VALUE_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_PUB_VALUE_HELPURL = "";
Blockly.Msg.ESP32_ONENET_PUB_DICT_MESSAGE0 = "向 OneNET 发送数据流 %1";
Blockly.Msg.ESP32_ONENET_PUB_DICT_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_PUB_DICT_HELPURL = "";

Blockly.Msg.ESP32_ONENET_PUB_VALUE2_MESSAGE0 = "向 小程序 发送数据流 名称 %1 值 %2";
Blockly.Msg.ESP32_ONENET_PUB_VALUE2_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_PUB_VALUE2_HELPURL = "";

Blockly.Msg.INT_TO_CHR_HELPURL = "";
Blockly.Msg.INT_TO_CHR_MESSAGE0 = "整数 %1 转 ASCII 单字符";
Blockly.Msg.INT_TO_CHR_TOOLTIP = "";

Blockly.Msg.ESP32_ONENET_ACCEPT_MESSAGE = "收到消息";
Blockly.Msg.ESP32_ONENET = "OneNET 设置";
Blockly.Msg.ESP32_ONENET_WECHAT_APP = "小程序 设置";
Blockly.Msg.ESP32_ONENET_OPTION_BOARDS = "可选掌控板";
Blockly.Msg.ESP32_ONENET_TITLE = "OneNET";
Blockly.Msg.ESP32_SERVER = "服务器";
Blockly.Msg.ESP32_DEVICE_ID = "设备ID";
Blockly.Msg.ESP32_PRODUCT_ID = "产品ID";
Blockly.Msg.ESP32_API_KEY = "产品APIKey";
Blockly.Msg.ESP32_ONENET_CALLBACK = "回调函数";
Blockly.Msg.ESP32_TOPIC = "主题";
Blockly.Msg.ESP32_ONENET_CALLBACK_TITLE = "OneNET回调函数";

Blockly.Msg.ESP32_ONENET_OPTION_BOARDS_HELPURL = "";
Blockly.Msg.ESP32_ONENET_OPTION_BOARDS_MESSAGE0 = "小程序  选择掌控板应用 %1";
Blockly.Msg.ESP32_ONENET_OPTION_BOARDS_TOOLTIP = "";

Blockly.Msg.ESP32_HCSR04_DISTANCE_HELPURL = "https://mpython-lib.readthedocs.io/zh/master/hcsr04/index.html#hcsr04";
Blockly.Msg.ESP32_HCSR04_DISTANCE_MESSAGE0 = "%1 hcsr04 超声波距离 测量单位 %2";
Blockly.Msg.ESP32_HCSR04_DISTANCE_TOOLTIP = "";

Blockly.Msg.ESP32_HCSR04_DISTANCE_MM_HELPURL = "https://mpython-lib.readthedocs.io/zh/master/hcsr04/index.html#hcsr04";
Blockly.Msg.ESP32_HCSR04_DISTANCE_MM_MESSAGE0 = "%1 hcsr04 超声波(mm)";
Blockly.Msg.ESP32_HCSR04_DISTANCE_MM_TOOLTIP = "";

Blockly.Msg.ESP32_HCSR04_OBJ_HELPURL = "https://mpython-lib.readthedocs.io/zh/master/hcsr04/index.html#hcsr04";
Blockly.Msg.ESP32_HCSR04_OBJ_MESSAGE0 = "hcsr04 超声波初始化  名称 %1  trigger %2 echo %3";
Blockly.Msg.ESP32_HCSR04_OBJ_TOOLTIP = "";

Blockly.Msg.ESP32_PM2_5_MIC_HELPURL = "";
Blockly.Msg.ESP32_PM2_5_MIC_MESSAGE0 = "rx引脚%1 PM值浓度%2";
Blockly.Msg.ESP32_PM2_5_MIC_TOOLTIP = "";

Blockly.Msg.ESP32_PM2_5_LitresAir_HELPURL = "";
Blockly.Msg.ESP32_PM2_5_LitresAir_MESSAGE0 = "rx引脚%1 0.1升空气中直径在%2 颗粒物个数";
Blockly.Msg.ESP32_PM2_5_LitresAir_TOOLTIP = "";

Blockly.Msg.ESP32_IR_REMOTE_RECV_MESSAGE0 = "红外接收 %1 回调地址 %2 回调命令 %3";
Blockly.Msg.ESP32_IR_REMOTE_RECV_HELPURL = "";
Blockly.Msg.ESP32_IR_REMOTE_RECV_TOOLTIP = "";

Blockly.Msg.ESP32_IR_REMOTE_SEND_MESSAGE0 = "红外发送 %1 地址 %2 命令 %3";
Blockly.Msg.ESP32_IR_REMOTE_SEND_HELPURL = "";
Blockly.Msg.ESP32_IR_REMOTE_SEND_TOOLTIP = "";

// 格式化字符串 % 方式
Blockly.Msg.TEXT_FORMAT_MESSAGE0 = "格式化字符串 %1 % %2";
Blockly.Msg.TEXT_FORMAT_TOOLTIP = "";
Blockly.Msg.TEXT_FORMAT_HELPURL = "";

// 格式化字符串 format 方式
Blockly.Msg.TEXT_FORMAT2_MESSAGE0 = "格式化字符串 %1 format %2";
Blockly.Msg.TEXT_FORMAT2_TOOLTIP = "";
Blockly.Msg.TEXT_FORMAT2_HELPURL = "";

// text转字节
Blockly.Msg.TEXT_TO_BYTE_MESSAGE0 = "bytes %1";
Blockly.Msg.TEXT_TO_BYTE_TOOLTIP = "支持数据类型：字符串、列表、元组";
Blockly.Msg.TEXT_TO_BYTE_HELPURL = "";

Blockly.Msg.ESP32_BYTES_DECODE_HELPURL = "";
Blockly.Msg.ESP32_BYTES_DECODE_MESSAGE0 = "字节 %1 转 字符串";
Blockly.Msg.ESP32_BYTES_DECODE_TOOLTIP = "";

// 非文本转字节
Blockly.Msg.OTHER_TO_BYTE_MESSAGE0 = "非文本转字节 %1";
Blockly.Msg.OTHER_TO_BYTE_TOOLTIP = "";
Blockly.Msg.OTHER_TO_BYTE_HELPURL = "";

Blockly.Msg.ESP32_ONENET_TOOLTIP = "创建OneNET连接";
Blockly.Msg.ESP32_ONENET_INIT_WIFI_MESSAGE0 = "物联网 确保连接到 Wi-Fi 名称 %1 密码 %2";
Blockly.Msg.ESP32_ONENET_INIT_WIFI_TOOLTIP = "";
Blockly.Msg.ESP32_ONENET_INIT_WIFI_HELPURL = "";

Blockly.Msg.ESP32_ONENET_RECV_FROM_WECHAT_APP_HELPURL = "";
Blockly.Msg.ESP32_ONENET_RECV_FROM_WECHAT_APP_MESSAGE0 = "当从小程序收到 %1 和 %2 时";
Blockly.Msg.ESP32_ONENET_RECV_FROM_WECHAT_APP_TOOLTIP = "";

/* 掌控板_物联网 */

/* 掌控板start */
Blockly.Msg.ESP32_MAC_ADDRESS_HELPURL = "";
Blockly.Msg.ESP32_MAC_ADDRESS_MESSAGE0 = "MAC 地址";
Blockly.Msg.ESP32_MAC_ADDRESS_TOOLTIP = "";

Blockly.Msg.ESP32_RADIO_REC_HELPURL = "";
Blockly.Msg.ESP32_RADIO_REC_MESSAGE0 = "无线广播  接收消息";
Blockly.Msg.ESP32_RADIO_REC_TOOLTIP = "所接收为字节型";

Blockly.Msg.ESP32_RADIO_SEND_HELPURL = "";
Blockly.Msg.ESP32_RADIO_SEND_MESSAGE0 = "无线广播  发送 %1";
Blockly.Msg.ESP32_RADIO_SEND_TOOLTIP = "频道: 1~13";

Blockly.Msg.ESP32_RADIO_CHANNEL_HELPURL = "";
Blockly.Msg.ESP32_RADIO_CHANNEL_MESSAGE0 = "设无线广播  频道为 %1";
Blockly.Msg.ESP32_RADIO_CHANNEL_TOOLTIP = "频道: 1~13";

Blockly.Msg.ESP32_RADIO_ON_OFF_HELPURL = "";
Blockly.Msg.ESP32_RADIO_ON_OFF_MESSAGE0 = "%1 无线广播";
Blockly.Msg.ESP32_RADIO_ON_OFF_TOOLTIP = "频道: 1~13";

Blockly.Msg.ESP32_RADIO_RECV_MESSAGE0 = "当 收到无线广播消息时";
Blockly.Msg.ESP32_RADIO_RECV_TOOLTIP = "频道: 1~13";
Blockly.Msg.ESP32_RADIO_RECV_HELPURL = "";

Blockly.Msg.ESP32_RADIO_RECV_MSG_MESSAGE0 = "当 收到特定无线广播消息 %1 时";
Blockly.Msg.ESP32_RADIO_RECV_MSG_TOOLTIP = "频道: 1~13";
Blockly.Msg.ESP32_RADIO_RECV_MSG_HELPURL = "";

Blockly.Msg.ESP32_AUDIO_SET_VOLUME_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_SET_VOLUME_MESSAGE0 = "设音频音量 %1";
Blockly.Msg.ESP32_AUDIO_SET_VOLUME_TOOLTIP = "";

Blockly.Msg.ESP32_DISPCHAR_MODE_1 = "普通";
Blockly.Msg.ESP32_DISPCHAR_MODE_2 = "反转";
Blockly.Msg.ESP32_DISPCHAR_MODE_3 = "透明";

Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_MESSAGE0 = "TTS 语音播放 %1";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_TOOLTIP = "需要在 讯飞开放平台 www.xfyun.cn 上开通“在线语音合成”服务";

Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_CONFIG_HELPURL =
    "https://mpython.readthedocs.io/zh/master/extboard/tutorials/tutorials_parrot.html#id3";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_CONFIG_MESSAGE0 = "TTS 语音配置 APPID %1 APIKey %2";
Blockly.Msg.ESP32_AUDIO_XUNFEI_TTS_CONFIG_TOOLTIP =
    "输入在 讯飞开放平台 www.xfyun.cn 获取的 APPID 与 APIKey\n注意：要设置IP白名单";

Blockly.Msg.ESP32_AUDIO_PLAY_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_PLAY_MESSAGE0 = "音频 播放  %1";
Blockly.Msg.ESP32_AUDIO_PLAY_TOOLTIP =
    "需要有源音箱\nP8 左声道\nP9 右声道\nGND 接地\n播放参数: \n网络 MP3 的 url 或已上传至掌控板的 MP3, 如'music_1.mp3' ";

Blockly.Msg.ESP32_AUDIO_DEINIT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_DEINIT_MESSAGE0 = "音频 释放缓存";
Blockly.Msg.ESP32_AUDIO_DEINIT_TOOLTIP = "";

Blockly.Msg.ESP32_AUDIO_INIT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_INIT_MESSAGE0 = "音频 初始化";
Blockly.Msg.ESP32_AUDIO_INIT_TOOLTIP = "为音频解码开辟缓存";

Blockly.Msg.ESP32_AUDIO_CMD_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_CMD_MESSAGE0 = "音频  %1";
Blockly.Msg.ESP32_AUDIO_CMD_TOOLTIP = "";

//测试 --
Blockly.Msg.ESP32_AUDIO_START_RECORDING_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_START_RECORDING_MESSAGE0 = "开始录音 录音时长%1秒";
Blockly.Msg.ESP32_AUDIO_START_RECORDING_TOOLTIP = "需要掌控板v1.1以上硬件版本。录音时长不能超过5秒";

Blockly.Msg.ESP32_AUDIO_RECORDING_RESULT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_RECORDING_RESULT_MESSAGE0 = "录音结果";
Blockly.Msg.ESP32_AUDIO_RECORDING_RESULT_TOOLTIP = "需要掌控板v1.1以上硬件版本。";

Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_MESSAGE0 = "将 %1 进行识别";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_TOOLTIP = "需要掌控板v1.1以上硬件版本。";

Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_RESULT_HELPURL = "";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_RESULT_MESSAGE0 = "识别录音结果";
Blockly.Msg.ESP32_AUDIO_DISCERN_RECORDING_RESULT_TOOLTIP = "需要掌控板v1.1以上硬件版本。";

Blockly.Msg.ESP32_RECORD_INIT_HELPURL = "";
Blockly.Msg.ESP32_RECORD_INIT_MESSAGE0 = "录音 初始化";
Blockly.Msg.ESP32_RECORD_INIT_TOOLTIP = "录音初始化。\n此功能测试中，需要掌控板v1.1以上硬件版本。";

Blockly.Msg.ESP32_RECORD_DEINIT_HELPURL = "";
Blockly.Msg.ESP32_RECORD_DEINIT_MESSAGE0 = "录音 释放资源";
Blockly.Msg.ESP32_RECORD_DEINIT_TOOLTIP = "录音结束后释放资源。\n此功能测试中，需要掌控板v1.1以上硬件版本。";

Blockly.Msg.ESP32_RECORD_WAV_HELPURL = "";
Blockly.Msg.ESP32_RECORD_WAV_MESSAGE0 = "录制音频 存储路径 %1 时长 %2 秒";
Blockly.Msg.ESP32_RECORD_WAV_TOOLTIP = "录制音频，并以 WAV 格式存储。\n此功能测试中，需要掌控板v1.1以上硬件版本。";

Blockly.Msg.ESP32_ASR_HELPURL = "";
Blockly.Msg.ESP32_ASR_MESSAGE0 = "识别 %1 秒语音指令";
Blockly.Msg.ESP32_ASR_TOOLTIP = "可以识别3秒内的语音指令。\n此功能测试中，需要掌控板v1.1以上硬件版本。";
//测试 --

Blockly.Msg.wulinkpython_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_MP3_HELPURL = "https://haohaodada.com/new/learning_show.php?id=265";

Blockly.Msg.wulinkpython_button_A = "P5（按键A）";
Blockly.Msg.wulinkpython_button_B = "P11（按键B）";
Blockly.Msg.wulinkpython_PIN7_RGB = "P7（板载RGB）";

Blockly.Msg.wulinkpython_tem = "温度";
Blockly.Msg.wulinkpython_hum = "湿度";
Blockly.Msg.wulinkpython_pre = "气压";
Blockly.Msg.wulinkpython_left_right = "左右";
Blockly.Msg.ESP32_LEFT = "左";
Blockly.Msg.ESP32_RIGHT = "右";
Blockly.Msg.wulinkpython_front_back = "前后";
Blockly.Msg.wulinkpython_vertical = "垂直";
Blockly.Msg.wulinkpython_horizontal = "水平";
Blockly.Msg.wulinkpython_run_in_back = "后台运行";
Blockly.Msg.wulinkpython_run_in_front = "前台运行";
Blockly.Msg.wulinkpython_draw = "绘制";
Blockly.Msg.wulinkpython_clear = "清除";
Blockly.Msg.wulinkpython_s = "秒";
Blockly.Msg.wulinkpython_ms = "毫秒";
Blockly.Msg.wulinkpython_us = "微秒";
Blockly.Msg.wulinkpython_year = "年";
Blockly.Msg.wulinkpython_month = "月";
Blockly.Msg.wulinkpython_date = "日";
Blockly.Msg.wulinkpython_hour = "时";
Blockly.Msg.wulinkpython_minute = "分";
Blockly.Msg.wulinkpython_week = "星期数";
Blockly.Msg.wulinkpython_days = "天数";

Blockly.Msg.ESP32_ORDER = "第";
Blockly.Msg.ESP32_REVERSE_ORDER = "倒数第";

Blockly.Msg.MATH_RANDOM_RANDRANGE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.MATH_RANDOM_RANDRANGE_TOOLTIP = "返回指定递增基数集合中的一个随机数，基数缺省值为1";
Blockly.Msg.MATH_RANDOM_RANDRANGE_MESSAGE0 = "随机数 从递增区间 [%1 ,%2) 递增步长%3";

Blockly.Msg.MATH_KEEP_DECIMAL_HELPURL = "";
Blockly.Msg.MATH_KEEP_DECIMAL_TOOLTIP = "";
Blockly.Msg.MATH_KEEP_DECIMAL_MESSAGE0 = "%1 保留 %2 位小数";

Blockly.Msg.ESP32_MIN = "最小值";
Blockly.Msg.ESP32_MAX = "最大值";
Blockly.Msg.ESP32_LENTH = "长度";
Blockly.Msg.TUPLE_MIN_MAX_LEN_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.TUPLE_MIN_MAX_LEN_TOOLTIP = "";
Blockly.Msg.TUPLE_MIN_MAX_LEN_MESSAGE0 = "获取元组 %1 %2";

Blockly.Msg.TUPLE_ITEM_EXIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.TUPLE_ITEM_EXIST_TOOLTIP = "";
Blockly.Msg.TUPLE_ITEM_EXIST_MESSAGE0 = "元组%1 包含%2";

Blockly.Msg.LIST_ITEM_EXIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.LIST_ITEM_EXIST_TOOLTIP = "";
Blockly.Msg.LIST_ITEM_EXIST_MESSAGE0 = "列表%1 包含%2";

Blockly.Msg.PARTS_OF_TUPLE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.PARTS_OF_TUPLE_TOOLTIP = "正序计数从0开始，倒序计数从-1开始";
Blockly.Msg.PARTS_OF_TUPLE_MESSAGE0 = "从元组 %1 获取切片 起始索引 %2 到末尾";

Blockly.Msg.PARTS_OF_TUPLE2_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.PARTS_OF_TUPLE2_TOOLTIP = "递增顺序取项\n举例：\n 倒数第5到倒数第2；\n 第0到第5";
Blockly.Msg.PARTS_OF_TUPLE2_MESSAGE0 = "从元组 %1 获取切片 起始索引 %2 结束索引 %3";

Blockly.Msg.PARTS_OF_LIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.PARTS_OF_LIST_TOOLTIP = "递增顺序取项\n举例：\n 倒数第5到倒数第2；\n 第0到第5";
Blockly.Msg.PARTS_OF_LIST_MESSAGE0 = "从列表 %1 获取切片 起始索引 %2 结束索引 %3";

Blockly.Msg.LIST_TO_TUPLE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.LIST_TO_TUPLE_TOOLTIP = "";
Blockly.Msg.LIST_TO_TUPLE_MESSAGE0 = "列表%1 转元组";

Blockly.Msg.tuple_create_with_MESSAGE0 = "定义元组 %1 = %2 ";
Blockly.Msg.tuple_create_with_TOOLTIP = "只包含一个元素时，需要在元素后面添加逗号";
Blockly.Msg.tuple_create_with_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.tuple_order_item_MESSAGE0 = "获取元组 %1 索引 %2";
Blockly.Msg.tuple_order_item_TOOLTIP = "正序计数从0开始，倒序计数从-1开始";
Blockly.Msg.tuple_order_item_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.LIST_ORDER_ITEM_MESSAGE0 = "获取列表 %1 索引 %2 的值";
Blockly.Msg.LIST_ORDER_ITEM_TOOLTIP = "正序计数从0开始，倒序计数从-1开始";
Blockly.Msg.LIST_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.SET_LIST_ORDER_ITEM_MESSAGE0 = "设置列表 %1 索引 %2 的值为 %3";
Blockly.Msg.SET_LIST_ORDER_ITEM_TOOLTIP = "正序计数从0开始，倒序计数从-1开始";
Blockly.Msg.SET_LIST_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.INSERT_LIST_ORDER_ITEM_MESSAGE0 = "插入列表 %1 索引 %2 的值为 %3";
Blockly.Msg.INSERT_LIST_ORDER_ITEM_TOOLTIP = "正序计数从0开始，倒序计数从-1开始";
Blockly.Msg.INSERT_LIST_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.SET_TUPLE_ORDER_ITEM_MESSAGE0 = "设元组%1 %2 %3 项为%4";
Blockly.Msg.SET_TUPLE_ORDER_ITEM_TOOLTIP = "正序计数从0开始，倒序计数从-1开始";
Blockly.Msg.SET_TUPLE_ORDER_ITEM_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.DICT_CREATE_WITH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_CREATE_WITH_TOOLTIP = "";
Blockly.Msg.DICT_CREATE_WITH_MESSAGE0 = "定义字典 %1 = %2";

Blockly.Msg.SET_CREATE_WITH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SET_CREATE_WITH_TOOLTIP = "";
Blockly.Msg.SET_CREATE_WITH_MESSAGE0 = "定义集合 %1 = %2";

Blockly.Msg.SET_UPDATE_WITH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SET_UPDATE_WITH_TOOLTIP = "添加参数可为字符串、列表、元组、集合、字典（只添加key），已有元素则不进行操作";
Blockly.Msg.SET_UPDATE_WITH_MESSAGE0 = "集合 %1 添加 %2";

Blockly.Msg.INTERSECTION_OF_SETS_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.INTERSECTION_OF_SETS_TOOLTIP = "";
Blockly.Msg.INTERSECTION_OF_SETS_MESSAGE0 = "取 %1 集合 %2 集合 %3";
Blockly.Msg.ESP32_INTERSECTION = "交集";
Blockly.Msg.ESP32_UNION = "并集";
Blockly.Msg.ESP32_DIFFERENCE = "差集";
Blockly.Msg.SETS_UPDATE_WAYS_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SETS_UPDATE_WAYS_TOOLTIP = "";
Blockly.Msg.SETS_UPDATE_WAYS_MESSAGE0 = "集合 %1 更新为 与集合 %2 的 %3";
Blockly.Msg.SUBSET_SUPERSET_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SUBSET_SUPERSET_TOOLTIP = "";
Blockly.Msg.SUBSET_SUPERSET_MESSAGE0 = "集合 %1 为集合 %2 的 %3";
Blockly.Msg.ESP32_SUBSET = "子集";
Blockly.Msg.ESP32_SUPERSET = "超集";

Blockly.Msg.LEN_OF_SETS_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.LEN_OF_SETS_TOOLTIP = "";
Blockly.Msg.LEN_OF_SETS_MESSAGE0 = "集合 %1 长度";

Blockly.Msg.GET_SETS_POP_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.GET_SETS_POP_TOOLTIP = "";
Blockly.Msg.GET_SETS_POP_MESSAGE0 = "返回随机项并移除之  从集合 %1";

Blockly.Msg.CREATE_EMPTY_SET_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.CREATE_EMPTY_SET_TOOLTIP = "";
Blockly.Msg.CREATE_EMPTY_SET_MESSAGE0 = "创建空集合 %1";

Blockly.Msg.BIT_INVERSION_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.BIT_INVERSION_TOOLTIP = "对数据的每个二进制位取反";
Blockly.Msg.BIT_INVERSION_MESSAGE0 = "二进制取反 %1";

Blockly.Msg.TUPLE_CREATE_WITH_ITEMS_INSERT_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.TUPLE_CREATE_WITH_ITEMS_INSERT_TOOLTIP = "正序计数从0开始，倒序计数从-1开始";

Blockly.Msg.SET_CREATE_WITH_ITEMS_INSERT_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.SET_CREATE_WITH_ITEMS_INSERT_TOOLTIP = "项可为字符串、已创建变量变量、元组";

Blockly.Msg.DICT_CREATE_WITH_ITEMS_INSERT_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_CREATE_WITH_ITEMS_INSERT_TOOLTIP = "正序计数从0开始，倒序计数从-1开始";

Blockly.Msg.DICT_KEY_VALUE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_KEY_VALUE_TOOLTIP = "";
Blockly.Msg.DICT_KEY_VALUE_MESSAGE0 = "字典%1 键%2 的值";

Blockly.Msg.ADD_DICT_KEY_VALUE_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.ADD_DICT_KEY_VALUE_TOOLTIP = "已有该键则更新该键";
Blockly.Msg.ADD_DICT_KEY_VALUE_MESSAGE0 = "字典%1 添加键%2 值%3";

Blockly.Msg.DEL_DICT_KEY_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DEL_DICT_KEY_TOOLTIP = "删除键值";
Blockly.Msg.DEL_DICT_KEY_MESSAGE0 = "字典%1 删除键%2";

Blockly.Msg.DICT_LENGTH_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_LENGTH_TOOLTIP = "";
Blockly.Msg.DICT_LENGTH_MESSAGE0 = "字典%1 长度";

Blockly.Msg.DICT_KEY_EXIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_KEY_EXIST_TOOLTIP = "";
Blockly.Msg.DICT_KEY_EXIST_MESSAGE0 = "字典%1 包含键%2";

Blockly.Msg.DICT_KEY_OR_VAL_LIST_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.DICT_KEY_OR_VAL_LIST_TOOLTIP = "";
Blockly.Msg.DICT_KEY_OR_VAL_LIST_MESSAGE0 = "字典%1 %2的列表";
Blockly.Msg.DICT_KEYS = "键";
Blockly.Msg.DICT_VALUES = "值";

Blockly.Msg.wulinkpython_lists_append_MESSAGE0 = "列表%1 末尾添加项%2";
Blockly.Msg.wulinkpython_lists_append_TOOLTIP = "";
Blockly.Msg.wulinkpython_lists_append_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.wulinkpython_lists_extend_MESSAGE0 = "列表%1 追加列表%2";
Blockly.Msg.wulinkpython_lists_extend_TOOLTIP = "";
Blockly.Msg.wulinkpython_lists_extend_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

// Blockly.Msg.wulinkpython_lists_remove_MESSAGE0 = '列表%1 移除第%2 项';
// Blockly.Msg.wulinkpython_lists_remove_TOOLTIP = '从第0项开始';
// Blockly.Msg.wulinkpython_lists_remove_HELPURL = 'https://haohaodada.com/new/learnSource.php?id=38';

Blockly.Msg.wulinkpython_lists_clear_MESSAGE0 = "列表%1 清空";
Blockly.Msg.wulinkpython_lists_clear_TOOLTIP = "";
Blockly.Msg.wulinkpython_lists_clear_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";

Blockly.Msg.wulinkpython_Timer_value_MESSAGE0 = "定时器 %1 的计数值";
Blockly.Msg.wulinkpython_Timer_value_TOOLTIP = "获取并返回计时器当前计数值";

Blockly.Msg.wulinkpython_Timer_deinit_MESSAGE0 = "定时器 %1 对象销毁";
Blockly.Msg.wulinkpython_Timer_deinit_TOOLTIP = "取消定时器的初始化。停止计时器，并禁用计时器外围设备";

Blockly.Msg.wulinkpython_Interrupt_AB_HELPURL =
    "https://mpython.readthedocs.io/zh/latest/tutorials/basics/buttons.html#id3";
Blockly.Msg.wulinkpython_Interrupt_AB_TOOLTIP = "";
Blockly.Msg.wulinkpython_Interrupt_AB_MESSAGE0 = "当按键 %1 被 %2 时";

Blockly.Msg.wulinkpython_IRQ_FALLING = "按下";
Blockly.Msg.wulinkpython_IRQ_RISING = "松开";
Blockly.Msg.wulinkpython_PERIODIC = "周期执行";
Blockly.Msg.wulinkpython_ONE_SHOT = "单次执行";

Blockly.Msg.ESP32_IS_SHAKED_MESSAGE0 = "姿态为 %1";
Blockly.Msg.ESP32_IS_SHAKED_HELPURL = "";
Blockly.Msg.ESP32_IS_SHAKED_TOOLTIP = "";

Blockly.Msg.ESP32_IS_SHAKED = "摇晃";
Blockly.Msg.ESP32_IS_THROWN = "抛起";

Blockly.Msg.ESP32_SHAKE_DETECTOR_MESSAGE0 = "当 %1 时";
Blockly.Msg.ESP32_SHAKE_DETECTOR_HELPURL = "";
Blockly.Msg.ESP32_SHAKE_DETECTOR_TOOLTIP = "";

Blockly.Msg.ESP32_IS_TILTED_MESSAGE0 = "姿态为 %1";
Blockly.Msg.ESP32_IS_TILTED_HELPURL = "";
Blockly.Msg.ESP32_IS_TILTED_TOOLTIP = "";

Blockly.Msg.ESP32_TILT_DETECTOR_MESSAGE0 = "当 %1 时";
Blockly.Msg.ESP32_TILT_DETECTOR_HELPURL = "";
Blockly.Msg.ESP32_TILT_DETECTOR_TOOLTIP = "";

Blockly.Msg.ESP32_DIRECTION_FORWARD = "向前倾斜";
Blockly.Msg.ESP32_DIRECTION_BACK = "向后倾斜";
Blockly.Msg.ESP32_DIRECTION_RIGHT = "向右倾斜";
Blockly.Msg.ESP32_DIRECTION_LEFT = "向左倾斜";
Blockly.Msg.ESP32_DIRECTION_NONE = "平放";

Blockly.Msg.ESP32_TOUCH_EVENT_MESSAGE0 = "当触摸键 %1 被 %2 时";
Blockly.Msg.ESP32_TOUCH_EVENT_HELPURL = "";
Blockly.Msg.ESP32_TOUCH_EVENT_TOOLTIP = "";

Blockly.Msg.ESP32_TOUCH_EVENT_PRESSED = "触摸";
Blockly.Msg.ESP32_TOUCH_EVENT_UNPRESSED = "释放";

Blockly.Msg.ESP32_CUSTOM_EVENT_MESSAGE0 = "事件 %1 : 当 %2 时";
Blockly.Msg.ESP32_CUSTOM_EVENT_HELPURL = "";
Blockly.Msg.ESP32_CUSTOM_EVENT_TOOLTIP =
    "自定义事件与定时器共用 1/2/4/7/8/9/10，不可同时占用一个端口。\n最大同时创建4个事件/定时器，如果存在冲突，请尝试换一个编号。";

Blockly.Msg.wulinkpython_music_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_music_range_pitch_TOOLTIP = "时长为单个频率的时长";
Blockly.Msg.wulinkpython_music_range_pitch_MESSAGE0 = "播放音调 从%1 到%2 步长%3 时长%4 毫秒  引脚 %5";

Blockly.Msg.wulinkpython_neopixel_init_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_neopixel_init_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_init_MESSAGE0 = "灯带初始化 名称%1 引脚%2 数量%3";

Blockly.Msg.ESP32_NEOPIXEL_RAINBOW_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.ESP32_NEOPIXEL_RAINBOW_TOOLTIP = "";
Blockly.Msg.ESP32_NEOPIXEL_RAINBOW_MESSAGE0 = "彩虹灯效 灯带%1 数量 %2 亮度 %3 偏移 %4";

Blockly.Msg.ESP32_NEOPIXEL_BRIGHTNESS_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/micropython/neopixel.html#NeoPixel.brightness";
Blockly.Msg.ESP32_NEOPIXEL_BRIGHTNESS_TOOLTIP = "亮度调节, 范围 0 ~ 100";
Blockly.Msg.ESP32_NEOPIXEL_BRIGHTNESS_MESSAGE0 = "灯带 %1 设置亮度为 %2";

Blockly.Msg.wulinkpython_neopixel_single_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_single_MESSAGE0 = "灯带%1 %2号 红%3 绿%4 蓝%5";

Blockly.Msg.wulinkpython_neopixel_single_gui_MESSAGE0 = "灯带 %1 %2号 颜色为 %3";
Blockly.Msg.wulinkpython_neopixel_single_gui_TOOLTIP = "";

Blockly.Msg.wulinkpython_neopixel_show_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_show_MESSAGE0 = "灯带%1 设置生效";

Blockly.Msg.wulinkpython_neopixel_off_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_off_MESSAGE0 = "灯带%1 关闭";

Blockly.Msg.wulinkpython_neopixel_all_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_all_MESSAGE0 = "灯带%1 全亮 红%2 绿%3 蓝%4";

Blockly.Msg.wulinkpython_neopixel_all_gui_TOOLTIP = "";
Blockly.Msg.wulinkpython_neopixel_all_gui_MESSAGE0 = "灯带%1 全亮 颜色%2";

Blockly.Msg.wulinkpython_image_to_oled_MESSAGE0 = "打开图片 %1 宽 %2 高 %3";
Blockly.Msg.wulinkpython_image_to_oled_TOOLTIP = "";

Blockly.Msg.wulinkpython_time_localtime_MESSAGE0 = "本地时间 %1";
Blockly.Msg.wulinkpython_time_localtime_TOOLTIP =
    "星期数：返回0～6，周一为0，周日为6\n天数：获取当前日期是一年中的第几天\n建议先连接Wi-Fi并获取网络时间";

Blockly.Msg.wulinkpython_WiFi_config_MESSAGE0 = "Wi-Fi 配置信息 %1";
Blockly.Msg.wulinkpython_WiFi_config_TOOLTIP = "netmask-子网掩码；gateway-网关";

Blockly.Msg.wulinkpython_WiFi_AP_config_MESSAGE0 = "AP模式 配置信息 %1";
Blockly.Msg.wulinkpython_WiFi_AP_config_TOOLTIP = "netmask-子网掩码；gateway-网关";

Blockly.Msg.wulinkpython_time_ticks_HELPURL = "https://haohaodada.com/new/learnSource.php?id=38";
Blockly.Msg.wulinkpython_time_ticks_MESSAGE0 = "系统运行时间 %1";
Blockly.Msg.wulinkpython_time_ticks_TOOLTIP = "";

// Blockly.Msg.wulinkpython_Timer_HELPURL = 'https://mpython.readthedocs.io/zh/latest/tutorials/advance/timer.html?highlight=%E5%AE%9A%E6%97%B6%E5%99%A8#id1';
Blockly.Msg.wulinkpython_Timer_HELPURL = "https://mpythonx.readthedocs.io/zh_CN/latest/blocks/index.html";

Blockly.Msg.wulinkpython_sway_xyz_MESSAGE0 = "%1 摇晃掌控板";
Blockly.Msg.wulinkpython_sway_xyz_TOOLTIP = "掌控板正面朝上，触摸键 'python' 靠近使用者，开始左右或前后摇晃掌控板";

Blockly.Msg.wulinkpython_init_bluetooth_MESSAGE0 = "初始化 蓝牙名称%1";
Blockly.Msg.wulinkpython_init_bluetooth_TOOLTIP = "初始化 蓝牙名称";

Blockly.Msg.wulinkpython_OnOff_bluetooth_MESSAGE0 = "蓝牙设备 %1广播";
Blockly.Msg.wulinkpython_OnOff_bluetooth_TOOLTIP = "蓝牙设备 开启或关闭广播";

Blockly.Msg.wulinkpython_HID_keyboard_bluetooth_MESSAGE0 = "键盘 按键%1";
Blockly.Msg.wulinkpython_HID_keyboard_bluetooth_TOOLTIP = "HID键盘设备";

Blockly.Msg.wulinkpython_HID_consumer_bluetooth_MESSAGE0 = "消费类设备%1 状态%2";
Blockly.Msg.wulinkpython_HID_consumer_bluetooth_TOOLTIP = "模拟HID消费类设备的控制器，如蓝牙遥控器";

Blockly.Msg.wulinkpython_HID_release_keyboard_bluetooth_MESSAGE0 = "键盘 释放按键";
Blockly.Msg.wulinkpython_HID_release_keyboard_bluetooth_TOOLTIP = "键盘设备";

Blockly.Msg.wulinkpython_HID_mouse_bluetooth_MESSAGE0 = "鼠标%1";
Blockly.Msg.wulinkpython_HID_mouse_bluetooth_TOOLTIP = "鼠标设备";

Blockly.Msg.wulinkpython_HID_release_mouse_bluetooth_MESSAGE0 = "鼠标 释放按键";
Blockly.Msg.wulinkpython_HID_release_mouse_bluetooth_TOOLTIP = "鼠标设备";

Blockly.Msg.wulinkpython_HID_mouse_pointer_bluetooth_MESSAGE0 = "鼠标 指针移动 x%2 y%1";
Blockly.Msg.wulinkpython_HID_mouse_pointer_bluetooth_TOOLTIP = "鼠标指针坐标x,y轴的相对位移,范围-1023 ~ 1023";

Blockly.Msg.wulinkpython_HID_keyboard_group_bluetooth_MESSAGE0 = "键盘 按键%1 组合按键%2";
Blockly.Msg.wulinkpython_HID_keyboard_group_bluetooth_TOOLTIP = "如果想使用多个按键组合指令，可以用“|”或运算";

Blockly.Msg.wulinkpython_HID_keyboard_part_bluetooth_MESSAGE0 = "键盘 组合按键%1";
Blockly.Msg.wulinkpython_HID_keyboard_part_bluetooth_TOOLTIP = "如果想使用多个按键组合指令，可以用“|”或运算";
Blockly.Msg.wulinkpython_HID_keyboard_part_bluetooth_HELPURL = "";

Blockly.Msg.wulinkpython_init_wifi_MESSAGE0 = "连接 Wi-Fi 名称 %1 密码 %2";
Blockly.Msg.wulinkpython_init_wifi_TOOLTIP = "让掌控板接入Wi-Fi环境";

Blockly.Msg.wulinkpython_dis_WiFi_MESSAGE0 = "断开 Wi-Fi 连接";
Blockly.Msg.wulinkpython_dis_WiFi_TOOLTIP = "";

Blockly.Msg.ESP32_ENABLE_APWIFI_HELPURL =
    "https://mpython.readthedocs.io/zh/master/tutorials/basics/network/network_basics.html#ap";
Blockly.Msg.ESP32_ENABLE_APWIFI_TOOLTIP =
    "密码可以为空，或者8位以上的字母或数字。\nAP模式仅用于掌控板之间的相互通信，不可以作为热点，令其它设备上网。";
Blockly.Msg.ESP32_ENABLE_APWIFI_MESSAGE0 = "开启 AP模式 名称 %1 密码 %2 信道 %3";

Blockly.Msg.wulinkpython_disable_APWiFi_MESSAGE0 = "关闭 AP模式";
Blockly.Msg.wulinkpython_disable_APWiFi_TOOLTIP = "";

Blockly.Msg.wulinkpython_ntptime_settime_MESSAGE0 = "同步网络时间 时区 %1 授时服务器 %2";
Blockly.Msg.wulinkpython_ntptime_settime_TOOLTIP = "NTP时间同步是一种时间同步网络技术";

Blockly.Msg.wulinkpython_ntptime_timezone_E1 = "东1区";
Blockly.Msg.wulinkpython_ntptime_timezone_E2 = "东2区";
Blockly.Msg.wulinkpython_ntptime_timezone_E3 = "东3区";
Blockly.Msg.wulinkpython_ntptime_timezone_E4 = "东4区";
Blockly.Msg.wulinkpython_ntptime_timezone_E5 = "东5区";
Blockly.Msg.wulinkpython_ntptime_timezone_E6 = "东6区";
Blockly.Msg.wulinkpython_ntptime_timezone_E7 = "东7区";
Blockly.Msg.wulinkpython_ntptime_timezone_E8 = "东8区";
Blockly.Msg.wulinkpython_ntptime_timezone_E9 = "东9区";
Blockly.Msg.wulinkpython_ntptime_timezone_E10 = "东10区";
Blockly.Msg.wulinkpython_ntptime_timezone_E11 = "东11区";
Blockly.Msg.wulinkpython_ntptime_timezone_E12 = "东12区";
Blockly.Msg.wulinkpython_ntptime_timezone_0 = "中时区";
Blockly.Msg.wulinkpython_ntptime_timezone_W1 = "西1区";
Blockly.Msg.wulinkpython_ntptime_timezone_W2 = "西2区";
Blockly.Msg.wulinkpython_ntptime_timezone_W3 = "西3区";
Blockly.Msg.wulinkpython_ntptime_timezone_W4 = "西4区";
Blockly.Msg.wulinkpython_ntptime_timezone_W5 = "西5区";
Blockly.Msg.wulinkpython_ntptime_timezone_W6 = "西6区";
Blockly.Msg.wulinkpython_ntptime_timezone_W7 = "西7区";
Blockly.Msg.wulinkpython_ntptime_timezone_W8 = "西8区";
Blockly.Msg.wulinkpython_ntptime_timezone_W9 = "西9区";
Blockly.Msg.wulinkpython_ntptime_timezone_W10 = "西10区";
Blockly.Msg.wulinkpython_ntptime_timezone_W11 = "西11区";
Blockly.Msg.wulinkpython_ntptime_timezone_W12 = "西12区";

Blockly.Msg.FILE_TO_LIST_HELPURL = "";
Blockly.Msg.FILE_TO_LIST_TOOLTIP = "读出指定路径的文本文件内容（仅限utf-8格式），并转为列表形式，以分隔符分隔。";
Blockly.Msg.FILE_TO_LIST_MESSAGE0 = "读取文本文件 %1 为列表 ，以 %2 分隔";

Blockly.Msg.FILE_TO_BIN_HELPURL = "";
Blockly.Msg.FILE_TO_BIN_TOOLTIP = "以二进制格式读出指定路径的文件内容。";
Blockly.Msg.FILE_TO_BIN_MESSAGE0 = "读取文件 %1 的二进制内容";

Blockly.Msg.ESP32_INIT_FILE_HELPURL = "";
Blockly.Msg.ESP32_INIT_FILE_TOOLTIP = "初始化一个文本文件，如果文件不存在则创建文件，如果文件存在则清空内容。";
Blockly.Msg.ESP32_INIT_FILE_MESSAGE0 = "初始化文本文件 %1";

Blockly.Msg.ESP32_WRITE_FILE_HELPURL = "";
Blockly.Msg.ESP32_WRITE_FILE_TOOLTIP = "向指定路径的文本文件写入内容，如果文件不存在则创建文件。";
Blockly.Msg.ESP32_WRITE_FILE_MESSAGE0 = "向文本文件 %1 写入内容 %2 ，以 %3 分隔";

Blockly.Msg.ESP32_SDCARD_INIT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/sdcard.html#sdcard.SDCard";
Blockly.Msg.ESP32_SDCARD_INIT_TOOLTIP =
    "sck: P13\nmosi: P15\nmiso: P14\nsdcard: P16\n须确保 SPI 总线的引脚与 micro SD 卡物理连接正确，并预先使用 FAT 或 FAT32 文件系统格式化 micro SD 卡。";
Blockly.Msg.ESP32_SDCARD_INIT_MESSAGE0 = "初始化 SD 卡";

Blockly.Msg.ESP32_SDCARD_MOUNT_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/sdcard.html#sdcard.SDCard";
Blockly.Msg.ESP32_SDCARD_MOUNT_TOOLTIP = "挂载 SD 卡到指定路径。";
Blockly.Msg.ESP32_SDCARD_MOUNT_MESSAGE0 = "挂载 SD 卡到路径 %1";

Blockly.Msg.ESP32_ENTER = "回车";
Blockly.Msg.ESP32_COMMA = "逗号";
Blockly.Msg.ESP32_SEMICOLON = "分号";
Blockly.Msg.ESP32_SPACE = "空格";

Blockly.Msg.wulinkpython_wifi_clock_MESSAGE0 = "Wi-Fi 模拟时钟 x %1 y %2 半径 %3";
Blockly.Msg.wulinkpython_wifi_clock_TOOLTIP = "需连接 Wi-Fi 使用";

// Blockly.Msg.wulinkpython_def_clock_MESSAGE0 = "初始化时钟%1 x %2 y %3 半径 %4";
// Blockly.Msg.wulinkpython_def_clock_TOOLTIP = "";

// Blockly.Msg.wulinkpython_settime_clock_MESSAGE0 = "时钟%1 读取时间";
// Blockly.Msg.wulinkpython_settime_clock_TOOLTIP = "";

// Blockly.Msg.wulinkpython_draw_clear_clock_MESSAGE0 = "%1 时钟 %2";
// Blockly.Msg.wulinkpython_draw_clear_clock_TOOLTIP = "";

Blockly.Msg.wulinkpython_tinywebio_start_MESSAGE0 = "启动 TinyWebIO 服务 %1";
Blockly.Msg.wulinkpython_tinywebio_start_TOOLTIP =
    "启动该服务需连接Wi-Fi，TinyWebIO服务为App Inventor应用提供远程控制接口的掌控板工具包";

Blockly.Msg.wulinkpython_tinywebio_client_setup_HELPURL = "";
Blockly.Msg.wulinkpython_tinywebio_client_setup_TOOLTIP =
    "向服务器发布的数据项(逗号分隔)\nbuttona/b 按键状态\ntouchpadp/y/t/h/o/n 触摸按键值\nlight 光线值\nsound 声音值\naccelerometer 三轴加速度值\nid 掌控板标识\ntime 时间戳\npind<n> 数字IO引脚\npina<n> 模拟IO引脚\n----------\n从服务器读取的数据项(逗号分隔)\nrgb0/1/2 RGB灯珠\noled OLED显示屏\nmusic 音乐\nservo<n> 舵机\npind<n> 数字IO引脚\npina<n> 模拟IO引脚";
Blockly.Msg.wulinkpython_tinywebio_client_setup_MESSAGE0 =
    "设置 TinyWebIO 客户端参数 %1 TinyWebDB服务器地址 %2 向服务器发布的数据项 %3 从服务器读取的数据项 %4 存取服务器的时间间隔(ms) %5";

Blockly.Msg.wulinkpython_tinywebio_client_action_HELPURL = "";
Blockly.Msg.wulinkpython_tinywebio_client_action_TOOLTIP = "";
Blockly.Msg.wulinkpython_tinywebio_client_action_MESSAGE0 = "%1 TinyWebIO 客户端";

Blockly.Msg.wulinkpython_tinywebio_client_action_start = "启动";
Blockly.Msg.wulinkpython_tinywebio_client_action_stop = "停止";

Blockly.Msg.ESP32_CUSTOM_CODE_HELPURL = "";
Blockly.Msg.ESP32_CUSTOM_CODE_TOOLTIP = "";
Blockly.Msg.ESP32_CUSTOM_CODE_MESSAGE0 = "%1 自定义代码 %2 %3";

Blockly.Msg.ESP32_CUSTOM_TYPE_IMPORT = "置顶";
Blockly.Msg.ESP32_CUSTOM_TYPE_NORMAL = "普通";

Blockly.Msg.wulinkpython_servo_angle0_MESSAGE0 = "设置舵机 %1 角度为 %2";
Blockly.Msg.wulinkpython_servo_angle_MESSAGE0 = "设置舵机 %1 角度为 %2 脉宽从 %3 到 %4 最大角度 %5";
Blockly.Msg.wulinkpython_servo_angle_TOOLTIP =
    "电源线Vcc（红色）连接电源口V，地线GND(棕色)连接地线口G，控制信号线(橙色)连接所选的引脚";

Blockly.Msg.wulinkpython_dh11_hum_tem_HELPURL = "https://haohaodada.com/new/learning_show.php?id=257";
Blockly.Msg.wulinkpython_dh11_hum_tem_MESSAGE0 = "DHT11 %1 %2";
Blockly.Msg.wulinkpython_dh11_hum_tem_TOOLTIP = "DHT11上的 + 连接电源口 V ，- 连接地线口 G ，out 所选的引脚 (即选引脚)";

Blockly.Msg.ESP32_DH22_HUM_TEM_MESSAGE0 = "DHT22 %1 %2";
Blockly.Msg.ESP32_DH22_HUM_TEM_TOOLTIP = "";
Blockly.Msg.ESP32_DH22_HUM_TEM_HELPURL = "https://mpython.readthedocs.io/zh/latest/classic/dht11.html?highlight=DHT";

Blockly.Msg.ESP32_DHTXX_MESSAGE0 = "DHTXX %1 %2";
Blockly.Msg.ESP32_DHTXX_TOOLTIP = "";
Blockly.Msg.ESP32_DHTXX_HELPURL = "";

Blockly.Msg.wulinkpython_music_note_MESSAGE0 = "音符 %1 %2 :  %3";
Blockly.Msg.wulinkpython_music_note_TOOLTIP = "音符，如C4:4";

// Blockly.Msg.wulinkpython_return_list_MESSAGE0 ='列表 %1 = [ %2 ]';
Blockly.Msg.wulinkpython_return_list_MESSAGE0 = "定义列表 %1 = %2";
Blockly.Msg.wulinkpython_return_list_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_Show_MESSAGE0 = "OLED 显示生效";
Blockly.Msg.wulinkpython_display_Show_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_DispChar_MESSAGE0 = "OLED 显示文本 x %1 y %2 内容 %3 模式 %4";
Blockly.Msg.wulinkpython_display_DispChar_TOOLTIP = "OLED分辨率128x64";
Blockly.Msg.wulinkpython_display_DispChar_HELPURL =
    "https://mpython.readthedocs.io/zh/master/library/mPython/mpython.html?highlight=oled#oled.DispChar";

Blockly.Msg.wulinkpython_display_DispChar_5lines_MESSAGE0 = "OLED 第%1 行显示 %2 模式 %3";
Blockly.Msg.wulinkpython_display_DispChar_5lines_TOOLTIP = "OLED分辨率128x64";
Blockly.Msg.wulinkpython_line1 = "1";
Blockly.Msg.wulinkpython_line2 = "2";
Blockly.Msg.wulinkpython_line3 = "3";
Blockly.Msg.wulinkpython_line4 = "4";
Blockly.Msg.wulinkpython_line5 = "5";
Blockly.Msg.ESP32_CLEAR_DISPCHAR_5LINES_MESSAGE0 = "OLED 清除第 %1 行";
Blockly.Msg.ESP32_CLEAR_DISPCHAR_5LINES_TOOLTIP = "OLED分辨率128x64";
Blockly.Msg.ESP32_CLEAR_DISPCHAR_5LINES_HELPURL = "";

Blockly.Msg.wulinkpython_display_fill_0 = "清空";
Blockly.Msg.wulinkpython_display_fill_1 = "全亮";
Blockly.Msg.wulinkpython_display_invert_0 = "黑底";
Blockly.Msg.wulinkpython_display_invert_1 = "白底";
Blockly.Msg.wulinkpython_display_show = "生效";
Blockly.Msg.wulinkpython_display_fill_MESSAGE0 = "OLED 显示 %1";
Blockly.Msg.wulinkpython_display_fill_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_pixel_0 = "暗";
Blockly.Msg.wulinkpython_display_pixel_1 = "亮";
Blockly.Msg.wulinkpython_display_pixel_MESSAGE0 = "OLED 描点 x %1 y %2 为 %3";
Blockly.Msg.wulinkpython_display_pixel_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_hline_0 = "擦除";
Blockly.Msg.wulinkpython_display_hline_1 = "绘制";
Blockly.Msg.wulinkpython_display_hline_MESSAGE0 = "OLED %1 水平线%2 x%3  y%4 长度%5";
Blockly.Msg.wulinkpython_display_hline_TOOLTIP = "";

Blockly.Msg.wulinkpython_ProgressBar_MESSAGE0 = "OLED 进度条%1 x%2  y%3 宽%4 高%5 进度%6";
Blockly.Msg.wulinkpython_ProgressBar_TOOLTIP = "";

Blockly.Msg.wulinkpython_stripBar_MESSAGE0 = "OLED 柱状条%1 x%2  y%3 宽%4 高%5 进度%6";
Blockly.Msg.wulinkpython_stripBar_TOOLTIP = "";

Blockly.Msg.ESP32_QR_CODE_HELPURL = "https://mpython.readthedocs.io/zh/master/library/mPython/gui.html#gui.UI.qr_code";
Blockly.Msg.ESP32_QR_CODE_TOOLTIP = "";
Blockly.Msg.ESP32_QR_CODE_MESSAGE0 = "OLED 在坐标 x %1 y %2 绘制二维码 %3 尺寸 %4";

Blockly.Msg.ESP32_DISPLAY_MODE_0 = "擦除";
Blockly.Msg.ESP32_DISPLAY_MODE_1 = "绘制";

Blockly.Msg.ESP32_DISPLAY_HOLLOW = "空心";
Blockly.Msg.ESP32_DISPLAY_SOLID = "实心";

Blockly.Msg.ESP32_DISPLAY_HVLINE_MESSAGE0 = "OLED %1 %2 线 %3 x %4 y %5 长度 %6";
Blockly.Msg.ESP32_DISPLAY_HVLINE_TOOLTIP = "";

Blockly.Msg.ESP32_DISPLAY_SHAPE_RECT_MESSAGE0 = "OLED %1 %2 矩形 %3 x %4 y %5 宽 %6 高 %7";
Blockly.Msg.ESP32_DISPLAY_SHAPE_RECT_TOOLTIP = "";

Blockly.Msg.ESP32_DISPLAY_SHAPE_CIRCLE_MESSAGE0 = "OLED %1 %2 圆 %3 x %4 y %5 半径 %6";
Blockly.Msg.ESP32_DISPLAY_SHAPE_CIRCLE_TOOLTIP = "";

Blockly.Msg.ESP32_DISPLAY_SHAPE_TRIANGLE_MESSAGE0 = "OLED %1 %2 三角 %3 x1 %4 y1 %5 x2 %6 y2 %7 x3 %8 y3 %9";
Blockly.Msg.ESP32_DISPLAY_SHAPE_TRIANGLE_TOOLTIP = "";

Blockly.Msg.ESP32_RGB_0 = "0 #";
Blockly.Msg.ESP32_RGB_1 = "1 #";
Blockly.Msg.ESP32_RGB_2 = "2 #";
Blockly.Msg.ESP32_RGB_ALL = "所有";

Blockly.Msg.ESP32_SET_RGB_LIST_COLOR_MESSAGE0 = "设置 %1 RGB 灯颜色为 %2";
Blockly.Msg.ESP32_SET_RGB_LIST_COLOR_TOOLTIP = "原生亮度的 1/30 能较好显示色差";

Blockly.Msg.ESP32_SET_RGB_LIST_NUMBER_MESSAGE0 = "设置 %1 RGB 灯颜色为 R %2 G %3 B %4";
Blockly.Msg.ESP32_SET_RGB_LIST_NUMBER_TOOLTIP = "原生亮度的 1/30 能较好显示色差";

Blockly.Msg.ESP32_OFF_RGB_LIST_MESSAGE0 = "关闭 %1 RGB 灯";
Blockly.Msg.ESP32_OFF_RGB_LIST_TOOLTIP = "";

Blockly.Msg.ESP32_MUSIC_PLAY_MESSAGE0 = "播放音乐 %1 引脚 %2";
Blockly.Msg.ESP32_MUSIC_PLAY_TOOLTIP = "播放内置的音乐";

Blockly.Msg.ESP32_MUSIC_PLAY_UNTIL_END_MESSAGE0 = "播放音乐 %1 直到完成 , 引脚 %2";
Blockly.Msg.ESP32_MUSIC_PLAY_UNTIL_END_TOOLTIP = "播放内置的音乐";

Blockly.Msg.ESP32_MUSIC_GE_CHANG_ZU_GUO = "歌唱祖国";
Blockly.Msg.ESP32_MUSIC_DONG_FANG_HONG = "东方红";
Blockly.Msg.ESP32_MUSIC_CAI_YUN_ZHUI_YUE = "彩云追月";
Blockly.Msg.ESP32_MUSIC_ZOU_JIN_XIN_SHI_DAI = "走进新时代";
Blockly.Msg.ESP32_MUSIC_MO_LI_HUA = "茉莉花";
Blockly.Msg.ESP32_MUSIC_YI_MENG_SHAN_XIAO_DIAO = "沂蒙山小调";

Blockly.Msg.wulinkpython_display_vline_MESSAGE0 = "OLED %1 垂直线%2 x%3  y%4 长度%5";
Blockly.Msg.wulinkpython_display_vline_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_line_MESSAGE0 = "OLED %1 线%2 x1 %3  y1 %4 到  x2 %5 y2 %6";
Blockly.Msg.wulinkpython_display_line_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_rect_MESSAGE0 = "OLED %1 边框%2 x %3 y %4 宽 %5 高 %6";
Blockly.Msg.wulinkpython_display_rect_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_RoundRect_MESSAGE0 = "OLED %1 弧角边框%2 x %3  y %4 宽 %5 高 %6 半径%7";
Blockly.Msg.wulinkpython_display_RoundRect_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_fill_rect_MESSAGE0 = "OLED %1 矩形%2 x %3  y %4 宽 %5 高 %6 ";
Blockly.Msg.wulinkpython_display_fill_rect_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_fill_circle_MESSAGE0 = "OLED %1 实心圆%2 x %3  y %4 半径 %5";
Blockly.Msg.wulinkpython_display_fill_circle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_circle_MESSAGE0 = "OLED %1 空心圆%2 x %3  y %4 半径 %5";
Blockly.Msg.wulinkpython_display_circle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_triangle_MESSAGE0 = "OLED %1 空心三角%2 x%3  y%4 x2%5  y2%6 x3%7  y3%8";
Blockly.Msg.wulinkpython_display_triangle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_fill_triangle_MESSAGE0 = "OLED %1 实心三角%2 x%3  y%4 x2%5  y2%6 x3%7  y3%8";
Blockly.Msg.wulinkpython_display_fill_triangle_TOOLTIP = "";

Blockly.Msg.wulinkpython_display_Bitmap_MESSAGE0 = "OLED %1 图像 x%2  y%3 宽%4 高%5 16进制图像数据 %6";
Blockly.Msg.wulinkpython_display_Bitmap_TOOLTIP = "将16进制图像数据显示在OLED屏的指定位置";

Blockly.Msg.ESP32_GET_PBM_DATA_MESSAGE0 = "获取内置图像 %1 模式%2";
Blockly.Msg.ESP32_GET_PBM_DATA_TOOLTIP =
    "支持*.pbm 或 *.bmp 格式的单色图像文件，获取指定路径的图像文件数据，返回一个元组对象。";
Blockly.Msg.ESP32_GET_PBM_DATA_HELPURL = "https://mpython.readthedocs.io/zh/master/library/mPython/gui.html#image";

Blockly.Msg.ESP32_GET_PBM_DATA_CUSTOM_MESSAGE0 = "获取自定义图像 %1 模式%2";

Blockly.Msg.ESP32_DISPLAY_PBM_DATA_MESSAGE0 = "在坐标 x %1  y %2 显示图像 %3";
Blockly.Msg.ESP32_DISPLAY_PBM_DATA_TOOLTIP = "支持*.pbm 或 *.bmp格式的单色图像文件";
Blockly.Msg.ESP32_DISPLAY_PBM_DATA_HELPURL = "https://mpython.readthedocs.io/zh/master/library/mPython/gui.html#image";

Blockly.Msg.ESP32_BITMAP_FROM_FILE_MESSAGE0 = "在坐标 x %1  y %2 显示图像 %5 宽 %3 高 %4";
Blockly.Msg.ESP32_BITMAP_FROM_FILE_TOOLTIP = "";
Blockly.Msg.ESP32_BITMAP_FROM_FILE_HELPURL = "";

Blockly.Msg.wulinkpython_horizontal = "水平";
Blockly.Msg.wulinkpython_vertical = "垂直";
Blockly.Msg.wulinkpython_display_FrameBuffer_MESSAGE0 = "构建帧 列表 %1  长 %2 宽 %3 扫描模式 %4";
Blockly.Msg.wulinkpython_display_FrameBuffer_TOOLTIP = "用图像取模后数据的列表 ，创建128x64的帧缓存区，以储存图片帧";
/*
Blockly.Msg.ESP32_DISPLAY_DIGIFACE_FONT_MESSAGE0 = '在坐标 x %1  y %2 显示数码管字体 %3 大小 %4';
Blockly.Msg.ESP32_DISPLAY_DIGIFACE_FONT_TOOLTIP = '';
Blockly.Msg.ESP32_DISPLAY_DIGIFACE_FONT_HELPURL = '';
*/
Blockly.Msg.ESP32_FONT_DIGIFACE_11 = "仿数码管 11像素";
Blockly.Msg.ESP32_FONT_DIGIFACE_16 = "仿数码管 16像素";
Blockly.Msg.ESP32_FONT_DIGIFACE_21 = "仿数码管 21像素";
Blockly.Msg.ESP32_FONT_DIGIFACE_30 = "仿数码管 30像素";
Blockly.Msg.ESP32_FONT_DIGIFACE_44 = "仿数码管 44像素";
Blockly.Msg.ESP32_FONT_DIGIFACE_IT_30 = "仿数码管 斜体 30像素";
Blockly.Msg.ESP32_FONT_DIGIFACE_IT_42 = "仿数码管 斜体 42像素";
Blockly.Msg.ESP32_FONT_DVSM_12 = "DejaVu Sans Mono 12像素";
Blockly.Msg.ESP32_FONT_DVSM_16 = "DejaVu Sans Mono 16像素";
Blockly.Msg.ESP32_FONT_DVSM_21 = "DejaVu Sans Mono 21像素";
Blockly.Msg.ESP32_FONT_DVSMB_12 = "DejaVu Sans Mono 黑体 12像素";
Blockly.Msg.ESP32_FONT_DVSMB_16 = "DejaVu Sans Mono 黑体 16像素";
Blockly.Msg.ESP32_FONT_DVSMB_21 = "DejaVu Sans Mono 黑体 21像素";

Blockly.Msg.ESP32_FONT_WRAP = "自动换行";
Blockly.Msg.ESP32_FONT_NO_WRAP = "不换行";

Blockly.Msg.ESP32_FACE_1 = "心形";
Blockly.Msg.ESP32_FACE_2 = "心形（小）";
Blockly.Msg.ESP32_FACE_3 = "高兴";
Blockly.Msg.ESP32_FACE_4 = "笑脸";
Blockly.Msg.ESP32_FACE_5 = "伤心";
Blockly.Msg.ESP32_FACE_6 = "困惑";
Blockly.Msg.ESP32_FACE_7 = "生气";
Blockly.Msg.ESP32_FACE_8 = "睡着";
Blockly.Msg.ESP32_FACE_9 = "惊讶";
Blockly.Msg.ESP32_FACE_10 = "愚蠢";
Blockly.Msg.ESP32_FACE_11 = "极妙";
Blockly.Msg.ESP32_FACE_12 = "无聊";
Blockly.Msg.ESP32_FACE_ROCK = "石头";
Blockly.Msg.ESP32_FACE_PAPER = "布";
Blockly.Msg.ESP32_FACE_SCISSORS = "剪刀";
Blockly.Msg.ESP32_FACE_ROCK_S = "石头（小）";
Blockly.Msg.ESP32_FACE_PAPER_S = "布（小）";
Blockly.Msg.ESP32_FACE_SCISSORS_S = "剪刀（小）";

Blockly.Msg.ESP32_DISPLAY_FONT_MESSAGE0 = "在坐标 x %1 y %2 显示 %3 以 %4 字体 %5";
Blockly.Msg.ESP32_DISPLAY_FONT_TOOLTIP = "";
Blockly.Msg.ESP32_DISPLAY_FONT_HELPURL = "";

Blockly.Msg.wulinkpython_front = "正向";
Blockly.Msg.wulinkpython_reverse = "反转";
Blockly.Msg.wulinkpython_display_blit_MESSAGE0 = "显示帧 坐标x  %1  y %2";
Blockly.Msg.wulinkpython_display_blit_TOOLTIP = "";

Blockly.Msg.wulinkpython_front_reverse_MESSAGE0 = "像素点bit %1";
Blockly.Msg.wulinkpython_front_reverse_TOOLTIP = "用于显示之前";

Blockly.Msg.wulinkpython_images_append_MESSAGE0 = "动图显示 帧数%1  周期%2 长%3 宽%4";
Blockly.Msg.wulinkpython_images_append_TOOLTIP =
    "上传至掌控板的pbm图片需命名为IMAGE.数字，后缀为pbm。如：IMAGE.1.pbm。帧数为7则数字为1至7";

Blockly.Msg.wulinkpython_button_is_pressed_MESSAGE0 = "按键%1 被按下";
Blockly.Msg.wulinkpython_button_is_pressed_TOOLTIP = "";

Blockly.Msg.wulinkpython_button_both_pressed_MESSAGE0 = "AB按键都按下";
Blockly.Msg.wulinkpython_button_both_pressed_TOOLTIP = "";

Blockly.Msg.wulinkpython_touchPad_value_MESSAGE0 = "按键%1 被触摸";
Blockly.Msg.wulinkpython_touchPad_value_TOOLTIP = "";

Blockly.Msg.wulinkpython_touchPad_value_num_MESSAGE0 = "按键%1 触摸值";
Blockly.Msg.wulinkpython_touchPad_value_num_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_DS18B20_MESSAGE0 = "DS18B20 防水温度传感器 引脚 %1";
Blockly.Msg.wulinkpython_read_DS18B20_TOOLTIP = "";
Blockly.Msg.wulinkpython_read_DS18B20_HELPURL = "https://haohaodada.com/new/learning_show.php?id=387";

Blockly.Msg.wulinkpython_read_NTC_MESSAGE0 = "NTC 温度传感器 引脚 %1";
Blockly.Msg.wulinkpython_read_NTC_TOOLTIP = "";
Blockly.Msg.wulinkpython_read_NTC_HELPURL = "";

Blockly.Msg.wulinkpython_set_relay_MESSAGE0 = "设置继电器数字值为 %1";
Blockly.Msg.wulinkpython_set_relay_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_analog_MESSAGE0 = "读取引脚 %1 模拟值";
Blockly.Msg.wulinkpython_read_analog_TOOLTIP = "返回值0~4095";

Blockly.Msg.wulinkpython_read_voltage_MESSAGE0 = "读取引脚 %1 电压值（uV）";
Blockly.Msg.wulinkpython_read_analog_TOOLTIP = "返回值0~3300，单位是uV";

Blockly.Msg.wulinkpython_set_analog_MESSAGE0 = "设置引脚 %2 占空比为 %1";
Blockly.Msg.wulinkpython_set_analog_TOOLTIP =
    "占空比范围0~1023，频率默认1kHz。\n任意GPIO均可作为PWM脚，编号与GPIO一致，但同时只能开启4路PWM，务必注意";
Blockly.Msg.wulinkpython_set_pwm_MESSAGE0 = "设置引脚 %2 频率为 %1 占空比为 %3";
Blockly.Msg.wulinkpython_set_pwm_TOOLTIP =
    "频率范围1Hz~40MHz，占空比范围0~1023。\n任意GPIO均可作为PWM脚，编号与GPIO一致，但同时只能开启4路PWM，务必注意";

Blockly.Msg.wulinkpython_set_analog_led_MESSAGE0 = "设置LED灯亮度（0~100） %1 在 %2";
Blockly.Msg.wulinkpython_set_frequency_MESSAGE0 = "设置引脚 %2 频率为 %1 占空比为 %3";
Blockly.Msg.wulinkpython_set_frequency_TOOLTIP = "模拟输出是通过IO引脚输出脉宽调制信号，输出指定的电压值，简称PWM。";

Blockly.Msg.wulinkpython_set_RGB_MESSAGE0 = "设置 %1 号 RGB 灯颜色为 R %2 G %3 B %4";
Blockly.Msg.wulinkpython_set_RGB_TOOLTIP = "原生亮度的 1/30 能较好显示色差";

Blockly.Msg.wulinkpython_set_RGB_color_MESSAGE0 = "设置 %1 号 RGB 灯颜色为 %2";
Blockly.Msg.wulinkpython_set_RGB_color_TOOLTIP = "原生亮度的 1/30 能较好显示色差";

Blockly.Msg.wulinkpython_set_RGB_all_MESSAGE0 = "设置所有 RGB 灯颜色为 R %1 G %2 B %3";
Blockly.Msg.wulinkpython_set_RGB_all_TOOLTIP = "原生亮度的 1/30 能较好显示色差";

Blockly.Msg.wulinkpython_set_RGB_color_all_MESSAGE0 = "设置所有 RGB 灯颜色为 %1";
Blockly.Msg.wulinkpython_set_RGB_color_all_TOOLTIP = "原生亮度的 1/30 能较好显示色差";

Blockly.Msg.wulinkpython_fresh_RGB_MESSAGE0 = "RGB 灯设置生效";
Blockly.Msg.wulinkpython_fresh_RGB_TOOLTIP = "";

Blockly.Msg.wulinkpython_off_RGB_MESSAGE0 = "关闭 RGB 灯";
Blockly.Msg.wulinkpython_off_RGB_TOOLTIP = "";

Blockly.Msg.wulinkpython_buzz_state_MESSAGE0 = "停止播放音乐";
Blockly.Msg.wulinkpython_buzz_state_TOOLTIP = "";

Blockly.Msg.wulinkpython_buzz_freq_MESSAGE0 = "播放连续音调 %1 引脚 %2";
Blockly.Msg.wulinkpython_buzz_freq_TOOLTIP = "";

Blockly.Msg.wulinkpython_buzz_tone_MESSAGE0 = "播放音调 %1";
Blockly.Msg.wulinkpython_buzz_tone_TOOLTIP = "";

Blockly.Msg.ESP32_MUSIC_TONE_TEMPO_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_TONE_TEMPO_TOOLTIP = "默认是掌控板的P6引脚";
Blockly.Msg.ESP32_MUSIC_TONE_TEMPO_MESSAGE0 = "播放音符 %1 引脚 %2";

Blockly.Msg.ESP32_MUSIC_TONE_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_TONE_TOOLTIP = "";
Blockly.Msg.ESP32_MUSIC_TONE_MESSAGE0 = "音调 %1";

Blockly.Msg.ESP32_MUSIC_MUSICAL_NOTE_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_MUSICAL_NOTE_TOOLTIP = "";
Blockly.Msg.ESP32_MUSIC_MUSICAL_NOTE_MESSAGE0 = "音符 %1 节拍 %2";

Blockly.Msg.ESP32_MUSIC_TICK_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_TICK_TOOLTIP = "";
Blockly.Msg.ESP32_MUSIC_TICK_MESSAGE0 = "节拍 %1";

Blockly.Msg.ESP32_4_LINES_HELPURL = "";
Blockly.Msg.ESP32_4_LINES_TOOLTIP = "";
Blockly.Msg.ESP32_4_LINES_MESSAGE0 = "%1";

Blockly.Msg.NUMBER_1 = "1";
Blockly.Msg.NUMBER_1_2 = "1/2";
Blockly.Msg.NUMBER_1_4 = "1/4";
Blockly.Msg.NUMBER_2 = "2";
Blockly.Msg.NUMBER_4 = "4";

Blockly.Msg.wulinkpython_read_sound_MESSAGE0 = "声音值";
Blockly.Msg.wulinkpython_read_sound_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_light_MESSAGE0 = "光线值";
Blockly.Msg.wulinkpython_read_light_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_pir_MESSAGE0 = "人体红外";
Blockly.Msg.wulinkpython_read_pir_TOOLTIP = "";

Blockly.Msg.wulinkpython_read_ntc_MESSAGE0 = "恒温加热模块NTC温度";
Blockly.Msg.wulinkpython_read_ntc_TOOLTIP = "";

Blockly.Msg.wulinkpython_accelerometer_get_MESSAGE0 = "%1 轴加速度";
Blockly.Msg.wulinkpython_accelerometer_get_TOOLTIP = "";
Blockly.Msg.wulinkpython_accelerometer_get_z_MESSAGE0 = "z轴加速度";
Blockly.Msg.wulinkpython_accelerometer_get_z_TOOLTIP = "";
Blockly.Msg.wulinkpython_accelerometer_get_y_MESSAGE0 = "y轴加速度";
Blockly.Msg.wulinkpython_accelerometer_get_y_TOOLTIP = "";
Blockly.Msg.wulinkpython_accelerometer_get_x_MESSAGE0 = "x轴加速度";
Blockly.Msg.wulinkpython_accelerometer_get_x_TOOLTIP = "";

Blockly.Msg.ESP32_ACCELEROMETER_RANGE_2G = "±2g";
Blockly.Msg.ESP32_ACCELEROMETER_RANGE_4G = "±4g";
Blockly.Msg.ESP32_ACCELEROMETER_RANGE_8G = "±8g";
Blockly.Msg.ESP32_ACCELEROMETER_RANGE_16G = "±16g";

Blockly.Msg.ESP32_ACCELEROMETER_RES_10_BIT = "10bits";
Blockly.Msg.ESP32_ACCELEROMETER_RES_12_BIT = "12bits";
Blockly.Msg.ESP32_ACCELEROMETER_RES_14_BIT = "14bits";

Blockly.Msg.ESP32_ACCELEROMETER_SET_RANGE_TOOLTIP = "设置加速度范围，默认为 ±2g。";
Blockly.Msg.ESP32_ACCELEROMETER_SET_RANGE_MESSAGE0 = "设置加速度范围为 %1";

Blockly.Msg.ESP32_ACCELEROMETER_SET_RESOLUSTION_TOOLTIP = "设置加速度分辨率，默认为 10bits。";
Blockly.Msg.ESP32_ACCELEROMETER_SET_RESOLUSTION_MESSAGE0 = "设置加速度分辨率为 %1";

Blockly.Msg.ESP32_ACCELEROMETER_SET_OFFSET_TOOLTIP =
    "校准加速度计的3个轴(x,y,z)的加速值偏差。\n一般情况下无需校准，只有遇到加速度偏差较大时才要校准。\n x , y , z 为调整偏差值，可修正范围为 ±1g。\n注意：校准数据断电后不会保存。";
Blockly.Msg.ESP32_ACCELEROMETER_SET_OFFSET_MESSAGE0 = "校准加速度值 %1 X轴偏差 %2 Y轴偏差 %3 Z轴偏差 %4";

Blockly.Msg.ESP32_MAGNETIC_GET_AXIS_TOOLTIP = "仅适用于掌控板2.0及以上版本";
Blockly.Msg.ESP32_MAGNETIC_GET_AXIS_MESSAGE0 = "%1 轴 磁力";

Blockly.Msg.ESP32_MAGNETIC_GET_HEADING_TOOLTIP = "仅适用于掌控板2.0及以上版本";
Blockly.Msg.ESP32_MAGNETIC_GET_HEADING_MESSAGE0 = "指南针方向";

Blockly.Msg.ESP32_MAGNETIC_CALIBRATE_TOOLTIP = "仅适用于掌控板2.0及以上版本";
Blockly.Msg.ESP32_MAGNETIC_CALIBRATE_MESSAGE0 = "校准指南针";

Blockly.Msg.ESP32_MAGNETIC_PEELING_TOOLTIP = "仅适用于掌控板2.0及以上版本";
Blockly.Msg.ESP32_MAGNETIC_PEELING_MESSAGE0 = "去除当前环境磁场";

Blockly.Msg.ESP32_MAGNETIC_GET_FIELD_STRENGTH_TOOLTIP = "仅适用于掌控板2.0及以上版本";
Blockly.Msg.ESP32_MAGNETIC_GET_FIELD_STRENGTH_MESSAGE0 = "磁场强度";

Blockly.Msg.ESP32_TILT_ANGLE_HELPURL = "";
Blockly.Msg.ESP32_TILT_ANGLE_TOOLTIP = "";
Blockly.Msg.ESP32_TILT_ANGLE_MESSAGE0 = "%1 轴倾斜角";

Blockly.Msg.wulinkpython_random_choice_MESSAGE0 = "返回随机项%1";
Blockly.Msg.wulinkpython_random_choice_TOOLTIP = "以String格式，返回列表或字符串中的随机项";

Blockly.Msg.MACHINE_TIME_PULSE_US_HELPURL = "";
Blockly.Msg.MACHINE_TIME_PULSE_US_MESSAGE0 = "%1 外部 %2 电平持续时间(微秒)";
Blockly.Msg.MACHINE_TIME_PULSE_US_TOOLTIP = "";

Blockly.Msg.wulinkpython_i2c_init_MESSAGE0 = "初始化I2C 波特率%1";
Blockly.Msg.wulinkpython_i2c_init_TOOLTIP = "SCL引脚19，SDA引脚20，与内部的OLED和加速度传感器共享I2C总线";

Blockly.Msg.wulinkpython_dev_i2c_init_MESSAGE0 = "硬件I2C SCL %2 SDA %3 波特率 %1";
Blockly.Msg.wulinkpython_dev_i2c_init_TOOLTIP = "SCL引脚IO05，SDA引脚IO04，与内部OLED共享I2C总线";
Blockly.Msg.wulinkpython_dev_i2c_init_HELPURL = "";

Blockly.Msg.wulinkpython_i2c_read_write_MESSAGE0 = "硬件I2C 地址 %1 写入 %2";
Blockly.Msg.wulinkpython_i2c_read_write_TOOLTIP = "地址：Number\n写入：Number、String";

Blockly.Msg.wulinkpython_i2c_readfrom_MESSAGE0 = "硬件I2C 地址 %1 读取bytes数量 %2";
Blockly.Msg.wulinkpython_i2c_readfrom_TOOLTIP = "地址：Number\n返回：读取数据的 bytes 对象的字符串";

Blockly.Msg.wulinkpython_i2c_scan_TOOLTIP = "返回一个数组对象";
Blockly.Msg.wulinkpython_i2c_scan_MESSAGE0 = "硬件I2C 扫描结果";

Blockly.Msg.wulinkpython_dev_softi2c_init_MESSAGE0 = "软件I2C %4 SCL %2 SDA %3 波特率 %1";
Blockly.Msg.wulinkpython_dev_softi2c_init_TOOLTIP = "SCL引脚IO05，SDA引脚IO04，与内部OLED共享I2C总线";
Blockly.Msg.wulinkpython_dev_softi2c_init_HELPURL = "";

Blockly.Msg.wulinkpython_softi2c_read_write_MESSAGE0 = "软件I2C %3 地址 %1 写入 %2";
Blockly.Msg.wulinkpython_softi2c_read_write_TOOLTIP = "地址：Number\n写入：Number、String";

Blockly.Msg.wulinkpython_softi2c_readfrom_MESSAGE0 = "软件I2C %3 地址 %1 读取bytes数量 %2";
Blockly.Msg.wulinkpython_softi2c_readfrom_TOOLTIP = "地址：Number\n返回：读取数据的 bytes 对象的字符串";

Blockly.Msg.wulinkpython_softi2c_scan_TOOLTIP = "返回一个数组对象";
Blockly.Msg.wulinkpython_softi2c_scan_MESSAGE0 = "软件I2C %1 扫描结果";

Blockly.Msg.wulinkpython_print_MESSAGE0 = "调试输出 %1";
Blockly.Msg.wulinkpython_print_TOOLTIP = "通过串口调试，输出字符串";

Blockly.Msg.ESP32_PRINT_TO_CHART_TOOLTIP = "";
Blockly.Msg.ESP32_PRINT_TO_CHART_EMPTY_TITLE = "打印数据到图表";
Blockly.Msg.ESP32_PRINT_TO_CHART_INPUT_WITH = "打印数据到图表";
Blockly.Msg.ESP32_PRINT_TO_CHART_ITEM_TITLE = "数据";
Blockly.Msg.ESP32_PRINT_TO_CHART_ITEM_TOOLTIP = "";
Blockly.Msg.ESP32_PRINT_TO_CHART_CONTAINER_TITLE_ADD = "数据内容";
Blockly.Msg.ESP32_PRINT_TO_CHART_CONTAINER_TOOLTIP = "";

Blockly.Msg.ESP32_INIT_CHART_TOOLTIP = "";
Blockly.Msg.ESP32_INIT_CHART_EMPTY_TITLE = "初始化图表列标题";
Blockly.Msg.ESP32_INIT_CHART_INPUT_WITH = "初始化图表列标题";
Blockly.Msg.ESP32_INIT_CHART_ITEM_TITLE = "标题";
Blockly.Msg.ESP32_INIT_CHART_ITEM_TOOLTIP = "";
Blockly.Msg.ESP32_INIT_CHART_CONTAINER_TITLE_ADD = "数据列标题";
Blockly.Msg.ESP32_INIT_CHART_CONTAINER_TOOLTIP = "";

Blockly.Msg.ESP32_MS = "毫秒";
Blockly.Msg.ESP32_US = "微秒";

Blockly.Msg.ESP32_TIME_DIFFERENCE_HELPURL = "";
Blockly.Msg.ESP32_TIME_DIFFERENCE_MESSAGE0 = "获取两个时间的差值 %1 减 %2";
Blockly.Msg.ESP32_TIME_DIFFERENCE_TOOLTIP = "测量连续调用ticks_ms()、ticks_us()间的周期";

Blockly.Msg.ESP32_TYPE_HELPURL = "";
Blockly.Msg.ESP32_TYPE_MESSAGE0 = "值 %1 的类型";
Blockly.Msg.ESP32_TYPE_TOOLTIP = "";

Blockly.Msg.ESP32_TYPE_IS_HELPURL = "";
Blockly.Msg.ESP32_TYPE_IS_MESSAGE0 = "值 %1 的类型为 %2";
Blockly.Msg.ESP32_TYPE_IS_TOOLTIP = "";

Blockly.Msg.ESP32_EVAL_HELPURL = "";
Blockly.Msg.ESP32_EVAL_MESSAGE0 = "计算表达式 %1 的结果";
Blockly.Msg.ESP32_EVAL_TOOLTIP = "计算字符串表达式，并返回结果";

Blockly.Msg.ESP32_RETURN_HELPURL = "";
Blockly.Msg.ESP32_RETURN_MESSAGE0 = "返回 %1";
Blockly.Msg.ESP32_RETURN_TOOLTIP = "";

Blockly.Msg.ESP32_WIFI_ALL_CONFIG_HELPURL = "";
Blockly.Msg.ESP32_WIFI_ALL_CONFIG_MESSAGE0 = "Wi-Fi 配置信息";
Blockly.Msg.ESP32_WIFI_ALL_CONFIG_TOOLTIP = "以元组形式返回所有Wi-Fi配置信息";

Blockly.Msg.ESP32_WIFI_AP_ALL_CONFIG_HELPURL = "";
Blockly.Msg.ESP32_WIFI_AP_ALL_CONFIG_MESSAGE0 = "AP模式 配置信息";
Blockly.Msg.ESP32_WIFI_AP_ALL_CONFIG_TOOLTIP = "以元组形式返回所有AP模式配置信息";

Blockly.Msg.ESP32_WIFI_ISCONNECTED_HELPURL = "";
Blockly.Msg.ESP32_WIFI_ISCONNECTED_MESSAGE0 = "已连接到 Wi-Fi";
Blockly.Msg.ESP32_WIFI_ISCONNECTED_TOOLTIP = "";

Blockly.Msg.ESP32_INIT_ASSISTANT_WIFI_HELPURL = "";
Blockly.Msg.ESP32_INIT_ASSISTANT_WIFI_MESSAGE0 = "Wi-Fi连接 语音助手 Wi-Fi 名称 %1 密码 %2";
Blockly.Msg.ESP32_INIT_ASSISTANT_WIFI_TOOLTIP = "掌控板通过串口把WIF传给语音助手";

Blockly.Msg.ESP32_INIT_ASSISTANT_PROFILE_HELPURL = "";
Blockly.Msg.ESP32_INIT_ASSISTANT_PROFILE_TOOLTIP = "需要先在文件系统将文件上传到板。";
Blockly.Msg.ESP32_INIT_ASSISTANT_PROFILE_MESSAGE0 = "读取 语音助手 文本文件 %1";

Blockly.Msg.ESP32_MACHINE_RESET_HELPURL = "";
Blockly.Msg.ESP32_MACHINE_RESET_MESSAGE0 = "复位";
Blockly.Msg.ESP32_MACHINE_RESET_TOOLTIP = "与按下外部 RESET按键效果一样";

Blockly.Msg.ESP32_M1M2_LED_OFF_HELPURL = "";
Blockly.Msg.ESP32_M1M2_LED_OFF_MESSAGE0 = "扩展板 关灯 %1";
Blockly.Msg.ESP32_M1M2_LED_OFF_TOOLTIP = "";

Blockly.Msg.ESP32_M1M2_LED_ON_HELPURL = "";
Blockly.Msg.ESP32_M1M2_LED_ON_MESSAGE0 = "扩展板 设灯 %1 亮度 %2";
Blockly.Msg.ESP32_M1M2_LED_ON_TOOLTIP = "";

Blockly.Msg.ESP32_MUSIC_PIN_P6 = "默认";
Blockly.Msg.ESP32_MUSIC_PIN_P6_HELPURL = "";
Blockly.Msg.ESP32_MUSIC_PIN_P6_MESSAGE0 = "%1";
Blockly.Msg.ESP32_MUSIC_PIN_P6_TOOLTIP = "";

Blockly.Msg.ESP32_SLEEP_MESSAGE0 = "等待 %1 %2";
Blockly.Msg.ESP32_SLEEP_TOOLTIP =
    "在进行下一个命令前，等待设定的时间。\n1秒(s) = 1,000毫秒(ms)\n1秒(s) = 1,000,000微秒(μs)\n毫秒，符号ms（millisecond）\n微秒，符号μs（microsecond）";

//Blockly.Msg.MICROBIT_MICROBIT_SLEEP_MESSAGE0 = '等待 %1 %2';
//Blockly.Msg.MICROBIT_MICROBIT_SLEEP_TOOLTIP = '在进行下一个命令前，等待设定的时间。\n1秒(s) = 1,000毫秒(ms)\n1秒(s) = 1,000,000微秒(μs)\n毫秒，符号ms（millisecond）\n微秒，符号μs（microsecond）';
//Blockly.Msg.MICROBIT_MICROBIT_SLEEP_HELPURL = 'https://microbit-micropython.readthedocs.io/en/latest/microbit.html#microbit.sleep';
Blockly.Msg.MICROBIT_MICROBIT_RUNNING_TIME_MESSAGE0 = "运行时间";
Blockly.Msg.MICROBIT_MICROBIT_RUNNING_TIME_TOOLTIP = "获取开机或复位后的运行时间（毫秒）。";
Blockly.Msg.MICROBIT_MICROBIT_RUNNING_TIME_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/microbit.html#microbit.running_time";
Blockly.Msg.MICROBIT_MICROBIT_TEMPERATURE_MESSAGE0 = "温度";
Blockly.Msg.MICROBIT_MICROBIT_TEMPERATURE_TOOLTIP = "获取 micro:bit 的温度（℃）。";
Blockly.Msg.MICROBIT_MICROBIT_TEMPERATURE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/microbit.html#microbit.temperature";
Blockly.Msg.MICROBIT_MUSIC_PLAY_BUILT_IN_MESSAGE0 = "播放音乐 %1 等待 %2 循环 %3 引脚 %4";
Blockly.Msg.MICROBIT_MUSIC_PLAY_BUILT_IN_TOOLTIP = "播放内置的音乐，可以设置等待模式和循环播放。";
Blockly.Msg.MICROBIT_MUSIC_PLAY_BUILT_IN_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#built-in-melodies";
Blockly.Msg.MICROBIT_MUSIC_PITCH_MESSAGE0 = "播放音调 %1 %2 延时  %3 毫秒 引脚 %4";
Blockly.Msg.MICROBIT_MUSIC_PITCH_TOOLTIP = "在设定的时间长度里播放音调。";
Blockly.Msg.MICROBIT_MUSIC_PITCH_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.pitch";
Blockly.Msg.MICROBIT_MUSIC_PLAY_LIST_OF_NOTES_MESSAGE0 = "引脚 %5 播放音符列表 %1 等待 %2 循环 %4";
Blockly.Msg.MICROBIT_MUSIC_PLAY_LIST_OF_NOTES_TOOLTIP =
    "播放音符列表，如C4:4、G4:8等，音符为字符串形式。默认是掌控板的P6引脚";
Blockly.Msg.MICROBIT_MUSIC_PLAY_LIST_OF_NOTES_HELPURL =
    "https://mpython.readthedocs.io/zh/latest/tutorials/basics/buzz.html";
Blockly.Msg.MICROBIT_MUSIC_RESET_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.reset";
Blockly.Msg.MICROBIT_MUSIC_RESET_MESSAGE0 = "恢复音乐设置";
Blockly.Msg.MICROBIT_MUSIC_RESET_TOOLTIP = "将所有音乐设置 (当前节拍, 音阶和周期) 恢复成默认值。";
Blockly.Msg.MICROBIT_MUSIC_STOP_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.stop";
Blockly.Msg.MICROBIT_MUSIC_STOP_MESSAGE0 = "停止播放音乐 引脚 %1";
Blockly.Msg.MICROBIT_MUSIC_STOP_TOOLTIP = "默认是好搭掌控板载蜂鸣器";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_MESSAGE0 = "设置每一拍等同 %1 分音符，每分钟节拍数 %2";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_TOOLTIP =
    "设置回放速度 (节拍)。一定数量的滴答代表一拍，每拍每分钟播放次数 (BPM 每分钟节拍)。";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.set_tempo";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_SPEED_MESSAGE0 = "设置播放速度为 %1 倍";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_SPEED_TOOLTIP = "4分音符为1拍，每分钟节拍数默认120，为1倍的播放速度";
Blockly.Msg.MICROBIT_MUSIC_SET_TEMPO_SPEED_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.set_tempo";
Blockly.Msg.MICROBIT_MUSIC_GET_TEMPO_MESSAGE0 = "获取当前节拍";
Blockly.Msg.MICROBIT_MUSIC_GET_TEMPO_TOOLTIP = "获取当前节拍: 每节拍滴答数, 每分钟节拍 (BPM)。";
Blockly.Msg.MICROBIT_MUSIC_GET_TEMPO_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/music.html#music.get_tempo";
Blockly.Msg.MICROBIT_NEOPIXEL_INITIALISE_MESSAGE0 = "使用 引脚 %1 控制， neopixel 彩灯数  %2 ";
Blockly.Msg.MICROBIT_NEOPIXEL_INITIALISE_TOOLTIP = "控制 neopixels 彩灯。需要设定 neopixels 彩灯数量和控制脚。";
Blockly.Msg.MICROBIT_NEOPIXEL_INITIALISE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#neopixel.NeoPixel";
Blockly.Msg.MICROBIT_NEOPIXEL_CLEAR_MESSAGE0 = "清除 neopixels 彩灯 %1";
Blockly.Msg.MICROBIT_NEOPIXEL_CLEAR_TOOLTIP = "清除所有 neopixels 彩灯";
Blockly.Msg.MICROBIT_NEOPIXEL_CLEAR_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#neopixel.NeoPixel.clear";
Blockly.Msg.MICROBIT_NEOPIXEL_SHOW_MESSAGE0 = "显示 neopixels 彩灯 %1";
Blockly.Msg.MICROBIT_NEOPIXEL_SHOW_TOOLTIP = "显示 / 更新全部 neopixels 彩灯。";
Blockly.Msg.MICROBIT_NEOPIXEL_SHOW_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#neopixel.NeoPixel.show";
Blockly.Msg.MICROBIT_NEOPIXEL_SET_MESSAGE0 = "neopixels 彩灯控制 %1 设置位置 %2 红色 %3 绿色 %4 蓝色 %5";
Blockly.Msg.MICROBIT_NEOPIXEL_SET_TOOLTIP = "更新指定的 neopixel 彩灯的红、绿、蓝 (RGB) 颜色";
Blockly.Msg.MICROBIT_NEOPIXEL_SET_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/neopixel.html#using-neopixels";
Blockly.Msg.MICROBIT_PIN_TOUCHED_MESSAGE0 = "引脚 %1 被触摸";
Blockly.Msg.MICROBIT_PIN_TOUCHED_TOOLTIP = "如果引脚被触摸将返回 “真”。";
Blockly.Msg.MICROBIT_PIN_TOUCHED_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitTouchPin.is_touched";
Blockly.Msg.MICROBIT_PIN_WAS_PRESSED_MESSAGE0 = "引脚 %1 曾经被触摸";
Blockly.Msg.MICROBIT_PIN_WAS_PRESSED_TOOLTIP = "如果引脚曾经被触摸将返回 “真”。";
Blockly.Msg.MICROBIT_PIN_WAS_PRESSED_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitTouchPin.was_pressed";
Blockly.Msg.MICROBIT_PIN_GET_PRESSES_MESSAGE0 = "引脚 %1 被触摸的次数";
Blockly.Msg.MICROBIT_PIN_GET_PRESSES_TOOLTIP = "返回被触摸的次数，然后清零。";
Blockly.Msg.MICROBIT_PIN_GET_PRESSES_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitTouchPin.get_presses";
Blockly.Msg.MICROBIT_PIN_READ_ANALOG_MESSAGE0 = "读取引脚 %1 模拟电压";
Blockly.Msg.MICROBIT_PIN_READ_ANALOG_TOOLTIP = "读取引脚的模拟输入电压。";
Blockly.Msg.MICROBIT_PIN_READ_ANALOG_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitAnalogDigitalPin.read_analog";
Blockly.Msg.MICROBIT_PIN_WRITE_ANALOG_MESSAGE0 = "设置模拟量 %1 到引脚 %2";
Blockly.Msg.MICROBIT_PIN_WRITE_ANALOG_TOOLTIP = "写入模拟参数到指定引脚上。";
Blockly.Msg.MICROBIT_PIN_WRITE_ANALOG_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitAnalogDigitalPin.write_analog";
Blockly.Msg.MICROBIT_PIN_READ_DIGITAL_MESSAGE0 = "读取引脚 %1 的数字输入";
Blockly.Msg.MICROBIT_PIN_READ_DIGITAL_TOOLTIP = "读取引脚的数字输入 (真 或 假)。";
Blockly.Msg.MICROBIT_PIN_READ_DIGITAL_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitDigitalPin.read_digital";
Blockly.Msg.MICROBIT_PIN_WRITE_DIGITAL_MESSAGE0 = "设置数字输出 %1 到引脚 %2";
Blockly.Msg.MICROBIT_PIN_WRITE_DIGITAL_TOOLTIP = "写入数字量 (真 或 假) 到指定引脚。";
Blockly.Msg.MICROBIT_PIN_WRITE_DIGITAL_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/pin.html#microbit.MicroBitDigitalPin.write_digital";
Blockly.Msg.MICROBIT_RADIO_ON_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.on";
Blockly.Msg.MICROBIT_RADIO_ON_MESSAGE0 = "打开无线广播";
Blockly.Msg.MICROBIT_RADIO_ON_TOOLTIP = "打开无线广播。需要明确声明调用，因为它会消耗更多功率和占用更多内存。";
Blockly.Msg.MICROBIT_RADIO_OFF_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.off";
Blockly.Msg.MICROBIT_RADIO_OFF_MESSAGE0 = "关闭无线广播";
Blockly.Msg.MICROBIT_RADIO_OFF_TOOLTIP = "关闭无线广播，节省功耗和内存。";
Blockly.Msg.MICROBIT_RADIO_CONFIG_MESSAGE0 =
    "配置无线广播消息长度 %1 %2 最大队列数量 %3 %4 信道 %5 %6 广播功率 %7 %8 地址 %9 %10 组 %11 %12 数据速率 %13";
Blockly.Msg.MICROBIT_RADIO_CONFIG_TOOLTIP =
    "配置无线广播。\n 长度指单个消息的最大长度； \n 队列指可以存放在消息队列中消息的数量； \n 信道指无线广播使用的无线频率； \n 功率指发射广播信号的强度； \n 地址：32位值； \n 组：8位值(0-255)； \n 数据速率指数据传输的速度。";
Blockly.Msg.MICROBIT_RADIO_CONFIG_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.config";
Blockly.Msg.MICROBIT_RADIO_RESET_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.reset";
Blockly.Msg.MICROBIT_RADIO_RESET_MESSAGE0 = "复位无线广播";
Blockly.Msg.MICROBIT_RADIO_RESET_TOOLTIP = "恢复无线广播到默认设置。";
Blockly.Msg.MICROBIT_RADIO_SEND_STRING_MESSAGE0 = "发送消息 %1";
Blockly.Msg.MICROBIT_RADIO_SEND_STRING_TOOLTIP = "广播文字消息。";
Blockly.Msg.MICROBIT_RADIO_SEND_STRING_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.send";
Blockly.Msg.MICROBIT_RADIO_SEND_BYTES_MESSAGE0 = "发送字节 %1";
Blockly.Msg.MICROBIT_RADIO_SEND_BYTES_TOOLTIP = "广播字节。";
Blockly.Msg.MICROBIT_RADIO_SEND_BYTES_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.send";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_MESSAGE0 = "接收消息";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_TOOLTIP = "接收消息。";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.receive";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_BYTES_MESSAGE0 = "接收字节";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_BYTES_TOOLTIP = "接收字节。";
Blockly.Msg.MICROBIT_RADIO_RECEIVE_BYTES_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/radio.html#radio.receive";
Blockly.Msg.MICROBIT_SPEECH_SAY_MESSAGE0 = "说 %1";
Blockly.Msg.MICROBIT_SPEECH_SAY_TOOLTIP = "尝试说英语";
Blockly.Msg.MICROBIT_SPEECH_SAY_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/speech.html#speech.say";
Blockly.Msg.MICROBIT_SPEECH_PRONOUNCE_MESSAGE0 = "读 %1";
Blockly.Msg.MICROBIT_SPEECH_PRONOUNCE_TOOLTIP = "精确发音。";
Blockly.Msg.MICROBIT_SPEECH_PRONOUNCE_HELPURL =
    "https://microbit-micropython.readthedocs.io/en/latest/speech.html#phonemes";
Blockly.Msg.MICROBIT_SPEECH_SING_MESSAGE0 = "唱 %1";
Blockly.Msg.MICROBIT_SPEECH_SING_TOOLTIP = "象机器人一样唱歌。";
Blockly.Msg.MICROBIT_SPEECH_SING_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/speech.html#singing";

//MENUS
Blockly.Msg.MICROBIT_GESTURE_SHAKE = "摇晃";
Blockly.Msg.MICROBIT_GESTURE_UP = "上";
Blockly.Msg.MICROBIT_GESTURE_DOWN = "下";
Blockly.Msg.MICROBIT_GESTURE_LEFT = "左";
Blockly.Msg.MICROBIT_GESTURE_RIGHT = "右";
Blockly.Msg.MICROBIT_GESTURE_FACE_UP = "朝上";
Blockly.Msg.MICROBIT_GESTURE_FACE_DOWN = "朝下";
Blockly.Msg.MICROBIT_GESTURE_FREEFAIL = "自由下落";
Blockly.Msg.MICROBIT_IMAGE_HEART = "心形";
Blockly.Msg.MICROBIT_IMAGE_HEART_SMALL = "心(小)";
Blockly.Msg.MICROBIT_IMAGE_HAPPY = "高兴";
Blockly.Msg.MICROBIT_IMAGE_SMILE = "笑脸";
Blockly.Msg.MICROBIT_IMAGE_SAD = "伤心";
Blockly.Msg.MICROBIT_IMAGE_CONFUSED = "困惑";
Blockly.Msg.MICROBIT_IMAGE_ANGRY = "生气";
Blockly.Msg.MICROBIT_IMAGE_ASLEEP = "睡着";
Blockly.Msg.MICROBIT_IMAGE_SUPRISED = "惊讶";
Blockly.Msg.MICROBIT_IMAGE_SILLY = "愚蠢";
Blockly.Msg.MICROBIT_IMAGE_FABULOUS = "极妙";
Blockly.Msg.MICROBIT_IMAGE_MEH = "无聊";
Blockly.Msg.MICROBIT_IMAGE_YES = "是";
Blockly.Msg.MICROBIT_IMAGE_NO = "否";
Blockly.Msg.MICROBIT_IMAGE_CLOCK12 = "12点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK11 = "11点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK10 = "10点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK9 = "9点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK8 = "8点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK7 = "7点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK6 = "6点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK5 = "5点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK4 = "4点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK3 = "3点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK2 = "2点";
Blockly.Msg.MICROBIT_IMAGE_CLOCK1 = "1点";
Blockly.Msg.MICROBIT_IMAGE_ARROW_N = "箭头－北";
Blockly.Msg.MICROBIT_IMAGE_ARROW_NE = "箭头－东北";
Blockly.Msg.MICROBIT_IMAGE_ARROW_E = "箭头－东";
Blockly.Msg.MICROBIT_IMAGE_ARROW_SE = "箭头－东南";
Blockly.Msg.MICROBIT_IMAGE_ARROW_S = "箭头－南";
Blockly.Msg.MICROBIT_IMAGE_ARROW_SW = "箭头－西南";
Blockly.Msg.MICROBIT_IMAGE_ARROW_W = "箭头－西";
Blockly.Msg.MICROBIT_IMAGE_ARROW_NW = "箭头－西北";
Blockly.Msg.MICROBIT_IMAGE_TRIANGLE = "三角形";
Blockly.Msg.MICROBIT_IMAGE_TRIANGLE_LEFT = "左三角形";
Blockly.Msg.MICROBIT_IMAGE_CHESSBOARD = "棋盘";
Blockly.Msg.MICROBIT_IMAGE_DIAMOND = "菱形";
Blockly.Msg.MICROBIT_IMAGE_DIAMOND_SMALL = "菱形(小)";
Blockly.Msg.MICROBIT_IMAGE_SQUARE = "方形";
Blockly.Msg.MICROBIT_IMAGE_SQUARE_SMALL = "方形(小)";
Blockly.Msg.MICROBIT_IMAGE_RABBIT = "兔子";
Blockly.Msg.MICROBIT_IMAGE_COW = "牛";
Blockly.Msg.MICROBIT_IMAGE_MUSIC_CROTCHET = "四分音符";
Blockly.Msg.MICROBIT_IMAGE_MUSIC_QUAVER = "八分音符";
Blockly.Msg.MICROBIT_IMAGE_MUSIC_QUAVERS = "颤音";
Blockly.Msg.MICROBIT_IMAGE_PITCHFORK = "叉子";
Blockly.Msg.MICROBIT_IMAGE_XMAS = "圣诞树";
Blockly.Msg.MICROBIT_IMAGE_PACMAN = "吃豆人";
Blockly.Msg.MICROBIT_IMAGE_TARGET = "目标";
Blockly.Msg.MICROBIT_IMAGE_TSHIRT = "T恤衫";
Blockly.Msg.MICROBIT_IMAGE_ROLLERSKATE = "轮滑";
Blockly.Msg.MICROBIT_IMAGE_DUCK = "鸭子";
Blockly.Msg.MICROBIT_IMAGE_HOUSE = "房子";
Blockly.Msg.MICROBIT_IMAGE_TORTOISE = "乌龟";
Blockly.Msg.MICROBIT_IMAGE_BUTTERFLY = "蝴蝶";
Blockly.Msg.MICROBIT_IMAGE_STICKFIGURE = "线条画";
Blockly.Msg.MICROBIT_IMAGE_GHOST = "幽灵";
Blockly.Msg.MICROBIT_IMAGE_SWORD = "宝剑";
Blockly.Msg.MICROBIT_IMAGE_GIRAFFE = "长颈鹿";
Blockly.Msg.MICROBIT_IMAGE_SKULL = "头";
Blockly.Msg.MICROBIT_IMAGE_UMBRELLA = "伞";
Blockly.Msg.MICROBIT_IMAGE_SNAKE = "蛇";
Blockly.Msg.MICROBIT_IMAGE_ALL_CLOCKS = "所有时钟";
Blockly.Msg.MICROBIT_IMAGE_ALL_ARROWS = "所有箭头";
Blockly.Msg.MICROBIT_PIN_SET_SERVO_HELPURL = "";
Blockly.Msg.MICROBIT_PIN_SET_SERVO_TOOLTIP = "设置舵机角度，范围为 0 ～ 180度";
Blockly.Msg.MICROBIT_PIN_SET_SERVO_MESSAGE0 = "设置舵机 引脚 %1 角度为 %2";
Blockly.Msg.MICROBIT_PIN_SET_MODE_HELPURL = "";
Blockly.Msg.MICROBIT_PIN_SET_MODE_TOOLTIP = "引脚模式有三种：悬空、上拉、下拉";
Blockly.Msg.MICROBIT_PIN_SET_MODE_MESSAGE0 = "设置引脚 %1 模式为 %2";
Blockly.Msg.MICROBIT_PIN_MODE_NO = "悬空";
Blockly.Msg.MICROBIT_PIN_MODE_UP = "上拉";
Blockly.Msg.MICROBIT_PIN_MODE_DOWN = "下拉";

//uart
Blockly.Msg.MICROBIT_UART_INIT_MESSAGE0 = "初始化串口波特率为 %3 TX为 %1 RX为 %2";
Blockly.Msg.MICROBIT_UART_INIT_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_INIT_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_ANY_MSG_RECEIVED_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_ANY_MSG_RECEIVED_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_ANY_MSG_RECEIVED_MESSAGE0 = "串口接收到数据";
Blockly.Msg.MICROBIT_UART_READ_MSG_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_READ_MSG_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_READ_MSG_MESSAGE0 = "读取串口 %1 字节";
Blockly.Msg.MICROBIT_UART_READ_MSG_TO_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_READ_MSG_TO_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_READ_MSG_TO_MESSAGE0 = "读取串口 %1 字节存至 %2";
Blockly.Msg.MICROBIT_UART_WRITE_MSG_HELPURL = "https://microbit-micropython.readthedocs.io/en/latest/uart.html";
Blockly.Msg.MICROBIT_UART_WRITE_MSG_TOOLTIP = "";
Blockly.Msg.MICROBIT_UART_WRITE_MSG_MESSAGE0 = "串口发送数据 %1";
Blockly.Msg.MICROBIT_ALL_BYTES = "全部";
Blockly.Msg.MICROBIT_ALINE_BYTES = "一行";

Blockly.Msg.SWITCH_ON = "打开";
Blockly.Msg.SWITCH_OFF = "关闭";

//映射数字范围，放在math目录里
Blockly.Msg.mapping_MESSAGE0 = "映射%1 从%2 , %3到%4 , %5";
Blockly.Msg.mapping_TOOLTIP = "将0~100中的10映射到0~200中并返回映射值";
Blockly.Msg.mapping_HELPURL = "";

Blockly.Msg.JOINT_MIDI_PIANO = "平台钢琴"; //Acoustic Grand Piano
Blockly.Msg.JOINT_MIDI_BRIGHTACOUSTICPIANO = "亮音钢琴";
Blockly.Msg.JOINT_MIDI_ELECTRICGRANDPIANO = "电钢琴";
Blockly.Msg.JOINT_MIDI_HARPSICHORD = "大键琴";
Blockly.Msg.JOINT_MIDI_Celesta = "钢片琴";
Blockly.Msg.JOINT_MIDI_Glockenspiel = "钟琴";
Blockly.Msg.JOINT_MIDI_Musicalbox = "音乐盒";
Blockly.Msg.JOINT_MIDI_Marimba = "马林巴琴";
Blockly.Msg.JOINT_MIDI_Xylophone = "木琴";
Blockly.Msg.JOINT_MIDI_TubularBell = "管钟";
Blockly.Msg.JOINT_MIDI_Dulcimer = "洋琴";
Blockly.Msg.JOINT_Vibraphone = "颤音琴"; //Vibraphone
Blockly.Msg.JOINT_MIDI_ORGAN = "音栓风琴"; //Drawbar Organ
Blockly.Msg.JOINT_Acoustic_Guitar = "木吉他"; //Acoustic Guitar
Blockly.Msg.JOINT_Electric_Guitar = "电吉他"; //Electric Guitar
Blockly.Msg.JOINT_Acoustic_Bass = "民谣贝斯"; //Acoustic Bass
Blockly.Msg.JOINT_String_Ensemble = "弦乐合奏"; //String Ensemble
Blockly.Msg.JOINT_Violin = "小提琴"; //Violin
Blockly.Msg.JOINT_Trumpet = "小号"; //Trumpet
Blockly.Msg.JOINT_Sax = "萨克斯"; //Sax
Blockly.Msg.JOINT_Steel_Drums = "钢鼓"; //Steel Drums
Blockly.Msg.JOINT_Lead = "合成音主旋律"; //Lead
Blockly.Msg.JOINT_Pad = "合成音衬底"; //Pad

Blockly.Msg.HIGH = "高";
Blockly.Msg.LOW = "低";

// WebSocket
Blockly.Msg.WEBSOCKET_CLIENT_CONNECT_TOOLTIP = "连接到WebSocket服务器";
Blockly.Msg.WEBSOCKET_CLIENT_CONNECT_HELPURL = "";

Blockly.Msg.WEBSOCKET_CLIENT_SEND_TOOLTIP = "向WebSocket服务器发送消息";
Blockly.Msg.WEBSOCKET_CLIENT_SEND_HELPURL = "";

Blockly.Msg.WEBSOCKET_CLIENT_RECV_TOOLTIP = "从WebSocket服务器接收消息";
Blockly.Msg.WEBSOCKET_CLIENT_RECV_HELPURL = "";

Blockly.Msg.WEBSOCKET_CLIENT_CLOSE_TOOLTIP = "关闭WebSocket连接";
Blockly.Msg.WEBSOCKET_CLIENT_CLOSE_HELPURL = "";

Blockly.Msg.WEBSOCKET_SERVER_CREATE_TOOLTIP = "创建WebSocket服务器";
Blockly.Msg.WEBSOCKET_SERVER_CREATE_HELPURL = "";

Blockly.Msg.WEBSOCKET_SERVER_SERVE_TOOLTIP = "启动WebSocket服务器监听";
Blockly.Msg.WEBSOCKET_SERVER_SERVE_HELPURL = "";

Blockly.Msg.WEBSOCKET_SERVER_BROADCAST_TOOLTIP = "向所有连接的客户端广播消息";
Blockly.Msg.WEBSOCKET_SERVER_BROADCAST_HELPURL = "";

// Asyncio
Blockly.Msg.ASYNCIO_DEFINE_FUNCTION_TOOLTIP = "定义一个异步函数";
Blockly.Msg.ASYNCIO_DEFINE_FUNCTION_HELPURL = "";

Blockly.Msg.ASYNCIO_CREATE_TASK_TOOLTIP = "创建并启动一个异步任务";
Blockly.Msg.ASYNCIO_CREATE_TASK_HELPURL = "";

Blockly.Msg.ASYNCIO_AWAIT_TASK_TOOLTIP = "等待异步任务完成";
Blockly.Msg.ASYNCIO_AWAIT_TASK_HELPURL = "";

Blockly.Msg.ASYNCIO_CANCEL_TASK_TOOLTIP = "取消异步任务";
Blockly.Msg.ASYNCIO_CANCEL_TASK_HELPURL = "";

Blockly.Msg.ASYNCIO_SLEEP_TOOLTIP = "异步延时指定秒数";
Blockly.Msg.ASYNCIO_SLEEP_HELPURL = "";

Blockly.Msg.ASYNCIO_GATHER_TOOLTIP = "并发执行多个协程并等待所有完成";
Blockly.Msg.ASYNCIO_GATHER_HELPURL = "";

Blockly.Msg.ASYNCIO_WAIT_TOOLTIP = "等待多个任务完成";
Blockly.Msg.ASYNCIO_WAIT_HELPURL = "";

Blockly.Msg.ASYNCIO_DEFINE_THREAD_TOOLTIP = "定义一个线程函数";
Blockly.Msg.ASYNCIO_DEFINE_THREAD_HELPURL = "";

Blockly.Msg.ASYNCIO_START_THREAD_TOOLTIP = "启动线程";
Blockly.Msg.ASYNCIO_START_THREAD_HELPURL = "";

Blockly.Msg.ASYNCIO_CREATE_QUEUE_TOOLTIP = "创建异步队列";
Blockly.Msg.ASYNCIO_CREATE_QUEUE_HELPURL = "";

Blockly.Msg.ASYNCIO_QUEUE_PUT_TOOLTIP = "向队列发送数据";
Blockly.Msg.ASYNCIO_QUEUE_PUT_HELPURL = "";

Blockly.Msg.ASYNCIO_QUEUE_GET_TOOLTIP = "从队列接收数据";
Blockly.Msg.ASYNCIO_QUEUE_GET_HELPURL = "";

Blockly.Msg.ASYNCIO_CREATE_EVENT_TOOLTIP = "创建异步事件";
Blockly.Msg.ASYNCIO_CREATE_EVENT_HELPURL = "";

Blockly.Msg.ASYNCIO_WAIT_EVENT_TOOLTIP = "等待事件被设置";
Blockly.Msg.ASYNCIO_WAIT_EVENT_HELPURL = "";

Blockly.Msg.ASYNCIO_SET_EVENT_TOOLTIP = "设置事件，唤醒等待的协程";
Blockly.Msg.ASYNCIO_SET_EVENT_HELPURL = "";

Blockly.Msg.ASYNCIO_CLEAR_EVENT_TOOLTIP = "清除事件";
Blockly.Msg.ASYNCIO_CLEAR_EVENT_HELPURL = "";

// Device - Accelerometer (加速度计)
Blockly.Msg.accel_init_MESSAGE0 = "初始化加速度计";
Blockly.Msg.accel_init_TOOLTIP = "初始化加速度计";
Blockly.Msg.accel_init_HELPURL = "";

Blockly.Msg.accel_get_value_MESSAGE0 = "加速度计获取 %1 值";
Blockly.Msg.accel_get_value_TOOLTIP = "获取加速度计的X/Y/Z轴值";
Blockly.Msg.accel_get_value_HELPURL = "";

// Device - DHT11 (温湿度传感器)
Blockly.Msg.dhtxx_init_MESSAGE0 = "初始化DHT11 引脚 %1";
Blockly.Msg.dhtxx_init_TOOLTIP = "初始化DHT11温湿度传感器";
Blockly.Msg.dhtxx_init_HELPURL = "";

Blockly.Msg.dhtxx_get_value_MESSAGE0 = "DHT11 引脚 %1 获取 %2";
Blockly.Msg.dhtxx_get_value_TOOLTIP = "获取DHT11传感器的温度或湿度";
Blockly.Msg.dhtxx_get_value_HELPURL = "";

// Device - DS18B20 (温度传感器)
Blockly.Msg.ds18b20_init_MESSAGE0 = "初始化DS18B20 引脚 %1";
Blockly.Msg.ds18b20_init_TOOLTIP = "初始化DS18B20温度传感器";
Blockly.Msg.ds18b20_init_HELPURL = "";

Blockly.Msg.ds18b20_temperature_MESSAGE0 = "DS18B20 引脚 %1 获取温度";
Blockly.Msg.ds18b20_temperature_TOOLTIP = "获取DS18B20传感器的温度值";
Blockly.Msg.ds18b20_temperature_HELPURL = "";

// Device - WS2812 Pixel (灯带)
Blockly.Msg.pixel_init_MESSAGE0 = "初始化灯带 引脚 %1 数量 %2";
Blockly.Msg.pixel_init_TOOLTIP = "初始化WS2812灯带";
Blockly.Msg.pixel_init_HELPURL = "";

Blockly.Msg.pixel_set_color_MESSAGE0 = "灯带 引脚 %1 设置第 %2 号灯 红%3 绿%4 蓝%5";
Blockly.Msg.pixel_set_color_TOOLTIP = "设置灯带中指定LED的颜色";
Blockly.Msg.pixel_set_color_HELPURL = "";

Blockly.Msg.pixel_set_all_color_MESSAGE0 = "灯带 引脚 %1 设置所有灯 红%2 绿%3 蓝%4";
Blockly.Msg.pixel_set_all_color_TOOLTIP = "设置灯带中所有LED的颜色";
Blockly.Msg.pixel_set_all_color_HELPURL = "";

Blockly.Msg.pixel_clear_MESSAGE0 = "灯带 引脚 %1 关闭";
Blockly.Msg.pixel_clear_TOOLTIP = "关闭灯带中所有LED";
Blockly.Msg.pixel_clear_HELPURL = "";

Blockly.Msg.pixel_show_MESSAGE0 = "灯带 引脚 %1 设置生效";
Blockly.Msg.pixel_show_TOOLTIP = "使灯带的设置生效";
Blockly.Msg.pixel_show_HELPURL = "";

// Device - PMU (电源管理单元)
Blockly.Msg.pmu_get_bool_MESSAGE0 = "PMU %1";
Blockly.Msg.pmu_get_bool_HELPURL = "";
Blockly.Msg.pmu_get_bool_TOOLTIP = "获取PMU布尔值状态";

Blockly.Msg.pmu_get_number_MESSAGE0 = "PMU 获取 %1";
Blockly.Msg.pmu_get_number_HELPURL = "";
Blockly.Msg.pmu_get_number_TOOLTIP = "获取PMU数值状态";

Blockly.Msg.pmu_get_charger_status_MESSAGE0 = "PMU 获取充电状态";
Blockly.Msg.pmu_get_charger_status_HELPURL = "";
Blockly.Msg.pmu_get_charger_status_TOOLTIP = "获取PMU充电状态";

Blockly.Msg.pmu_charger_status_MESSAGE0 = "PMU 充电状态 %1";
Blockly.Msg.pmu_charger_status_HELPURL = "";
Blockly.Msg.pmu_charger_status_TOOLTIP = "PMU充电状态枚举值";

Blockly.Msg.pmu_get_number_MESSAGE0 = "PMU获取 %1";
Blockly.Msg.pmu_get_number_TOOLTIP = "获取PMU的数值状态";
Blockly.Msg.pmu_get_number_HELPURL = "";
