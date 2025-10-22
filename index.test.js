import {capitalize} from "./index"
import {reverseString} from "./index"

test('Capitalize',()=>{
    expect(capitalize('string')).toBe('String')
})

test('Reverse String',()=>{
    expect(reverseString('Python')).toBe('nohtyP')
})