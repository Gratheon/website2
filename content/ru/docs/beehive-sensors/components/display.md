---
title: Дисплей LCD1602
price: "2.64"
hideNav: true
---
https://www.aliexpress.com/item/1005006100081942.html
https://github.com/blackhack/LCD_I2C

![Плата расширения ESP32, подключённая к дисплею LCD1602 с зелёной подсветкой и надписью Gratheon IoT Sensors](docs/beehive-sensors/components/img/20250119_131627.webp)

![Схема подключения платы ESP32 через GPIO 21 и GPIO 22 к I2C-дисплею LCD1602](docs/beehive-sensors/components/img/esp32_LCD_bb.webp)

```cpp
#include <LCD_I2C.h>

LCD_I2C lcd(0x27, 16, 2); // Default address of most PCF8574 modules, change according

void setup()
{
    lcd.begin(); // If you are using more I2C devices using the Wire library use lcd.begin(false)
                 // this stop the library(LCD_I2C) from calling Wire.begin()
    // Note: On ESP32 you would rather use:
    //
    //   lcd.begin(4,5);
    //
    // which maps 'Wire' sda to pin 4 and scl to pin 5 in this example.

    lcd.backlight();
}

void loop()
{
    lcd.print("     Hello"); // You can make spaces using well... spaces
    lcd.setCursor(5, 1); // Or setting the cursor in the desired position.
}
```

<iframe width="100%" height="400" src="https://www.youtube.com/embed/COssWn4Pcm4" title="Using LCD1602 or LCD2004 with ESP32" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
