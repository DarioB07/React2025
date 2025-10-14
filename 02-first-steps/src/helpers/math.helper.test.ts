import {describe, expect, test} from 'vitest'
import { add, divide, multiply, subtract } from './math.helper'

describe('add', () => {

    test('should add two positives numbers', () => {
    
        // 1. Arrange / arranque
        const a = 1
        const b = 2
    
        // 2. Act / Actuar
        const result = add(a, b)
    
        // 3. Assert
        expect(result).toBe(a + b)
    })
})

describe('subtract', () => {
    test('should aa two negative numbers', () => {
    
        // 1. Arrange / arranque
        const c = -1
        const d = -5
    
        // 2. Act / Actuar
        const resultSubtract = subtract(c, d)
    
        // 3. Assert
        expect(resultSubtract).toBe(c - d)
    })
})

describe('subtract', () => {
    test('should quitar two negative numbers', () => {
    
        // 1. Arrange / arranque
        const c = 10
        const d = -5
    
        // 2. Act / Actuar
        const resultSubtract = subtract(c, d)
    
        // 3. Assert
        expect(resultSubtract).toBe(c - d)
    })
})

describe('multiply', () => {
    test('should multiply two positive numbers', () => {
    
        // 1. Arrange / arranque
        const e = 5
        const f = 5
    
        // 2. Act / Actuar
        const resultMultply = multiply(e, f)
    
        // 3. Assert
        expect(resultMultply).toBe(e * f)
    })
})

describe('multiply', () => {
    test('should multiply two positive numbers', () => {
    
        // 1. Arrange / arranque
        const e = 25
        const f = 5
    
        // 2. Act / Actuar
        const resultMultply = multiply(e, f)
    
        // 3. Assert
        expect(resultMultply).toBe(e * f)
    })
})

describe('divide', () => {
    test('should divide two positive numbers', () => {
    
        // 1. Arrange / arranque
        const e = 25
        const f = 5
    
        // 2. Act / Actuar
        const resultDivide = divide(e, f)
    
        // 3. Assert
        expect(resultDivide).toBe(e / f)
    })
})