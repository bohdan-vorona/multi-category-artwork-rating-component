<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
  value?: number
  max?: number
  label: string
  readonly?: boolean
  disabled?: boolean
  categoryKey: string
}

const props = withDefaults(defineProps<Props>(), {
  max: 5,
  readonly: false,
  disabled: false
})

const emit = defineEmits<{
  'update:value': [payload: { value: number; categoryKey: string }]
}>()

// Internal state for uncontrolled mode.
// When `value` prop is provided, component operates in controlled mode.
const internalValue = ref(0)

const hoverValue = ref(0)

const currentValue = computed(() => {
  return props.value !== undefined ? props.value : internalValue.value
})

const displayValue = computed(() => {
  return hoverValue.value > 0 ? hoverValue.value : currentValue.value
})

watch(() => props.value, (newValue) => {
  if (newValue !== undefined) {
    internalValue.value = newValue
  } else {
    internalValue.value = 0
  }
})

// Clicking the same value toggles rating to 0
const handleClick = (starValue: number) => {
  if (props.readonly || props.disabled) return

  const newValue = currentValue.value === starValue ? 0 : starValue
  
  internalValue.value = newValue
  
  emit('update:value', { value: newValue, categoryKey: props.categoryKey })
}

const handleMouseEnter = (starValue: number) => {
  if (props.readonly || props.disabled) return
  hoverValue.value = starValue
}

const handleMouseLeave = () => {
  hoverValue.value = 0
}

// Keyboard navigation: Arrow keys, Home, End, Enter, Space
const handleKeyDown = (event: KeyboardEvent) => {
  if (props.readonly || props.disabled) return

  let newValue = currentValue.value

  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowUp':
      event.preventDefault()
      newValue = Math.min(currentValue.value + 1, props.max)
      break
    case 'ArrowLeft':
    case 'ArrowDown':
      event.preventDefault()
      newValue = Math.max(currentValue.value - 1, 0)
      break
    case 'Home':
      event.preventDefault()
      newValue = 1
      break
    case 'End':
      event.preventDefault()
      newValue = props.max
      break
    case 'Enter':
    case ' ':
      event.preventDefault()
      if (hoverValue.value > 0) {
        newValue = hoverValue.value
      }
      break
    default:
      return
  }

  if (newValue !== currentValue.value) {
    internalValue.value = newValue
    emit('update:value', { value: newValue, categoryKey: props.categoryKey })
  }
}

const isStarFilled = (starValue: number) => {
  return starValue <= displayValue.value
}

const isStarChecked = (starValue: number) => {
  return starValue === currentValue.value
}

const ariaLabel = computed(() => {
  const value = currentValue.value
  return `${props.label} rating: ${value} out of ${props.max}`
})
</script>

<template>
  <div
    class="star-rating"
    role="radiogroup"
    :aria-label="ariaLabel"
    :aria-disabled="disabled"
    :aria-readonly="readonly"
    @keydown="handleKeyDown"
    @mouseleave="handleMouseLeave"
    tabindex="0"
  >
    <button
      v-for="star in max"
      :key="star"
      type="button"
      class="star"
      :class="{
        'star--filled': isStarFilled(star),
        'star--disabled': disabled,
        'star--readonly': readonly
      }"
      role="radio"
      :aria-checked="isStarChecked(star)"
      :aria-label="`${star} star${star !== 1 ? 's' : ''}`"
      :disabled="disabled || readonly"
      @click="handleClick(star)"
      @mouseenter="handleMouseEnter(star)"
      tabindex="-1"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        class="star-icon"
        aria-hidden="true"
      >
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.star-rating {
  display: inline-flex;
  gap: 4px;
  outline: none;
}

.star-rating:focus-visible {
  outline: 2px solid #582C83;
  outline-offset: 4px;
  border-radius: 4px;
}

.star {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  width: 32px;
  height: 32px;
  transition: transform 0.15s ease, opacity 0.15s ease;
  color: #F3F3F3;
  display: flex;
  align-items: center;
  justify-content: center;
}

.star:hover:not(.star--disabled):not(.star--readonly) {
  transform: scale(1.1);
}

.star:active:not(.star--disabled):not(.star--readonly) {
  transform: scale(0.95);
}

.star--filled {
  color: #582C83;
}

.star--disabled,
.star--readonly {
  cursor: default;
  opacity: 0.6;
}

.star--disabled {
  cursor: not-allowed;
}

.star-icon {
  width: 100%;
  height: 100%;
  pointer-events: none;
}

@media (max-width: 768px) {
  .star {
    width: 28px;
    height: 28px;
  }
  
  .star-rating {
    gap: 2px;
  }
}
</style>
