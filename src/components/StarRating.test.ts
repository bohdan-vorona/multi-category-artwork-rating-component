import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StarRating from './StarRating.vue'

describe('StarRating', () => {
  describe('Click Interactions', () => {
    it('should set rating when clicking a star', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test'
        }
      })

      const stars = wrapper.findAll('.star')
      await stars[2].trigger('click') // Click 3rd star

      expect(wrapper.emitted('update:value')).toBeTruthy()
      expect(wrapper.emitted('update:value')?.[0]).toEqual([
        { value: 3, categoryKey: 'test' }
      ])
    })

    it('should toggle rating to 0 when clicking the same star twice', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test'
        }
      })

      const stars = wrapper.findAll('.star')
      
      // First click - set to 3
      await stars[2].trigger('click')
      expect(wrapper.emitted('update:value')?.[0]).toEqual([
        { value: 3, categoryKey: 'test' }
      ])

      // Second click on same star - toggle to 0
      await stars[2].trigger('click')
      expect(wrapper.emitted('update:value')?.[1]).toEqual([
        { value: 0, categoryKey: 'test' }
      ])
    })

    it('should not emit when readonly', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          readonly: true
        }
      })

      const stars = wrapper.findAll('.star')
      await stars[2].trigger('click')

      expect(wrapper.emitted('update:value')).toBeFalsy()
    })

    it('should not emit when disabled', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          disabled: true
        }
      })

      const stars = wrapper.findAll('.star')
      await stars[2].trigger('click')

      expect(wrapper.emitted('update:value')).toBeFalsy()
    })

    it('should show hover preview on mouse enter', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test'
        }
      })

      const stars = wrapper.findAll('.star')
      await stars[3].trigger('mouseenter') // Hover 4th star

      // Check that 4 stars are filled (hover preview)
      const filledStars = wrapper.findAll('.star--filled')
      expect(filledStars.length).toBe(4)
    })

    it('should restore committed value on mouse leave', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 2
        }
      })

      const container = wrapper.find('.star-rating')
      const stars = wrapper.findAll('.star')

      // Hover over 4th star
      await stars[3].trigger('mouseenter')
      let filledStars = wrapper.findAll('.star--filled')
      expect(filledStars.length).toBe(4)

      // Mouse leave - should restore to committed value (2)
      await container.trigger('mouseleave')
      filledStars = wrapper.findAll('.star--filled')
      expect(filledStars.length).toBe(2)
    })
  })

  describe('Keyboard Interactions', () => {
    it('should increase rating with ArrowRight', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 2
        }
      })

      const container = wrapper.find('.star-rating')
      await container.trigger('keydown', { key: 'ArrowRight' })

      expect(wrapper.emitted('update:value')?.[0]).toEqual([
        { value: 3, categoryKey: 'test' }
      ])
    })

    it('should increase rating with ArrowUp', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 2
        }
      })

      const container = wrapper.find('.star-rating')
      await container.trigger('keydown', { key: 'ArrowUp' })

      expect(wrapper.emitted('update:value')?.[0]).toEqual([
        { value: 3, categoryKey: 'test' }
      ])
    })

    it('should decrease rating with ArrowLeft', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 3
        }
      })

      const container = wrapper.find('.star-rating')
      await container.trigger('keydown', { key: 'ArrowLeft' })

      expect(wrapper.emitted('update:value')?.[0]).toEqual([
        { value: 2, categoryKey: 'test' }
      ])
    })

    it('should decrease rating with ArrowDown', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 3
        }
      })

      const container = wrapper.find('.star-rating')
      await container.trigger('keydown', { key: 'ArrowDown' })

      expect(wrapper.emitted('update:value')?.[0]).toEqual([
        { value: 2, categoryKey: 'test' }
      ])
    })

    it('should set rating to 1 with Home key', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 3
        }
      })

      const container = wrapper.find('.star-rating')
      await container.trigger('keydown', { key: 'Home' })

      expect(wrapper.emitted('update:value')?.[0]).toEqual([
        { value: 1, categoryKey: 'test' }
      ])
    })

    it('should set rating to max with End key', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 2,
          max: 5
        }
      })

      const container = wrapper.find('.star-rating')
      await container.trigger('keydown', { key: 'End' })

      expect(wrapper.emitted('update:value')?.[0]).toEqual([
        { value: 5, categoryKey: 'test' }
      ])
    })

    it('should not exceed max rating', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 5,
          max: 5
        }
      })

      const container = wrapper.find('.star-rating')
      await container.trigger('keydown', { key: 'ArrowRight' })

      // Should stay at 5, not emit
      expect(wrapper.emitted('update:value')).toBeFalsy()
    })

    it('should not go below 0', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 0
        }
      })

      const container = wrapper.find('.star-rating')
      await container.trigger('keydown', { key: 'ArrowLeft' })

      // Should stay at 0, not emit
      expect(wrapper.emitted('update:value')).toBeFalsy()
    })
  })

  describe('Controlled Mode', () => {
    it('should use value prop in controlled mode', () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 3
        }
      })

      const filledStars = wrapper.findAll('.star--filled')
      expect(filledStars.length).toBe(3)
    })

    it('should update display when value prop changes', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 2
        }
      })

      let filledStars = wrapper.findAll('.star--filled')
      expect(filledStars.length).toBe(2)

      // Update value prop
      await wrapper.setProps({ value: 4 })

      filledStars = wrapper.findAll('.star--filled')
      expect(filledStars.length).toBe(4)
    })

    it('should emit update:value in controlled mode', async () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 2
        }
      })

      const stars = wrapper.findAll('.star')
      await stars[3].trigger('click')

      expect(wrapper.emitted('update:value')?.[0]).toEqual([
        { value: 4, categoryKey: 'test' }
      ])
    })
  })

  describe('Accessibility', () => {
    it('should have role="radiogroup" on container', () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test Rating',
          categoryKey: 'test'
        }
      })

      const container = wrapper.find('.star-rating')
      expect(container.attributes('role')).toBe('radiogroup')
    })

    it('should have proper aria-label on container', () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Wall',
          categoryKey: 'wall',
          value: 3,
          max: 5
        }
      })

      const container = wrapper.find('.star-rating')
      expect(container.attributes('aria-label')).toBe('Wall rating: 3 out of 5')
    })

    it('should have role="radio" on each star', () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test'
        }
      })

      const stars = wrapper.findAll('.star')
      stars.forEach(star => {
        expect(star.attributes('role')).toBe('radio')
      })
    })

    it('should have aria-checked="true" on selected star', () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test',
          value: 3
        }
      })

      const stars = wrapper.findAll('.star')
      expect(stars[2].attributes('aria-checked')).toBe('true')
      expect(stars[0].attributes('aria-checked')).toBe('false')
      expect(stars[4].attributes('aria-checked')).toBe('false')
    })

    it('should have tabindex="0" on container for keyboard focus', () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test'
        }
      })

      const container = wrapper.find('.star-rating')
      expect(container.attributes('tabindex')).toBe('0')
    })

    it('should have tabindex="-1" on individual stars', () => {
      const wrapper = mount(StarRating, {
        props: {
          label: 'Test',
          categoryKey: 'test'
        }
      })

      const stars = wrapper.findAll('.star')
      stars.forEach(star => {
        expect(star.attributes('tabindex')).toBe('-1')
      })
    })
  })
})
