'use strict'

console.log('Привет!')

// Переменные в JavaScript (var, let, const), строгий режим (use strict).

let message = 'Привет'

console.log(message)

message = 'Пока'

console.log(message)

const 
    name = 'Владимир', 
    age = 28, 
    isDaveloper = false

const BASE_URL = 'vova.27.04.2003@gmail.com' //Иногда верхний регистр используется для констант

// Типы данных в JavaScript. Проверка типов (typeof), преобразование типов. Интерполяция строк.

const greeting = 'Добрый день'
const Name = "Владимир"
const goodbye = `Пока`

const Message = `${greeting}, ${Name}`

console.log(Message)

const a = 10
const b = 2

console.log(`Сумма а и b ровна ${a + b}`)

const posX = 20
const posY = 30
const posZ = -1

const point = (posX + posY + posZ) * 2 / posX

console.log(point)

console.log('Слово' / 10)

console.log(100 / 0)

console.log(-100 / 0)

console.log(9900000000000091n + 1n)
console.log(9900000000000091n + 2n)

const number = 1_000_000_000
console.log(number)

const Age = 23
const isChild = age < 18

console.log(isChild)

let name3 
console.log(name3)