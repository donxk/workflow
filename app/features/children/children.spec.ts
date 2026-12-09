import { describe, it, expect } from 'vitest'
import { featureFlags } from '../../shared/utils/featureFlags'

describe('Функциональность профилей детей (Уровень 8)', () => {
  it('включает флаг childProfiles по умолчанию', () => {
    expect(featureFlags.childProfiles).toBe(true)
  })

  it('фильтрует и находит выбранного ребёнка по ID', () => {
    const children = [
      { id: 1, name: 'Алиса', age: 8 },
      { id: 2, name: 'Максим', age: 11 }
    ]
    const selected = children.find((c) => c.id === 2)
    expect(selected?.name).toBe('Максим')
    expect(selected?.age).toBe(11)
  })
})
