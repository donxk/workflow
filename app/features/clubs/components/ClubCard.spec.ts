import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ClubCard from './ClubCard.vue'

describe('ClubCard', () => {
  const mockClub = {
    id: '1',
    name: 'Робототехника',
    category: 'Технологии',
    age: '8–12 лет',
    price: 5200,
    description: 'Создание роботов'
  }

  const mountOptions = {
    props: { club: mockClub },
    global: {
      stubs: {
        NuxtLink: {
          props: ['to'],
          template: '<a :href="to"><slot /></a>'
        }
      }
    }
  }

  it('правильно отображает название и цену', () => {
    const wrapper = mount(ClubCard, mountOptions)
    expect(wrapper.text()).toContain('Робототехника')
    expect(wrapper.text()).toContain('5200')
  })

  it('содержит ссылку на подробную страницу кружка', () => {
    const wrapper = mount(ClubCard, mountOptions)
    const link = wrapper.find('a')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('/clubs/1')
  })

  it('корректно рендерится без изображения', () => {
    const wrapper = mount(ClubCard, mountOptions)
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.exists()).toBe(true)
  })
})
