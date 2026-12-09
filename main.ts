input.onButtonPressed(Button.A, function () {
    警戒 = true
    警報 = false
    可觸發時間 = input.runningTime() + 3000
})
input.onGesture(Gesture.Shake, function () {
    if (警戒 && input.runningTime() >= 可觸發時間) {
        警報 = true
    }
})
input.onButtonPressed(Button.B, function () {
    警戒 = false
    警報 = false
})
let 可觸發時間 = 0
let 警報 = false
let 警戒 = false
let strip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)
strip.clear()
strip.show()
警戒 = false
警報 = false
可觸發時間 = 0
basic.forever(function () {
    if (!(警戒)) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Black))
    } else if (警報) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Red))
    } else if (input.runningTime() < 可觸發時間) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Yellow))
    } else {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Green))
    }
    strip.show()
    basic.pause(200)
})
