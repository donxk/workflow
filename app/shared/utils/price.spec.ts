import { describe, it, expect } from 'vitest'
import { calculatePrice } from './price'

describe('calculatePrice', () => {
  it('вычисляет стоимость со скидкой', () => {
    expect(calculatePrice(100, 20)).toBe(80)
  })
})
