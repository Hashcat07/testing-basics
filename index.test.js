import {capitalize} from "./index"
import {reverseString} from "./index"
import {calculator} from "./index"
import {caesarCipher} from "./index"
import {analyzeArray} from "./index"

test('Capitalize',()=>{
    expect(capitalize('string')).toBe('String')
})

test('Reverse String',()=>{
    expect(reverseString('Python')).toBe('nohtyP')
})

test("Calculator",()=>{
    expect(calculator.add(1,2)).toBe(3)
    expect(calculator.sub(5,4)).toBe(1)
    expect(calculator.mul(2,3)).toBe(6)
    expect(calculator.div(6,2)).toBe(3)
})

test("Ceasar Cipher",()=>{
    expect(caesarCipher('xyz',3)).toMatch('abc')
})

test("Caesar Cipher (Case Preserved)",()=>{
    expect(caesarCipher('HeLLo',3)).toMatch('KhOOr')
})

test("Caesar Cipher (Punctuations)",()=>{
    expect(caesarCipher('Hello, World!',3)).toMatch('Khoor, Zruog!')
})

test("Analyze Array",()=>{
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
        average:4,
        min:1,
        max:8,
        length:6
    })
})