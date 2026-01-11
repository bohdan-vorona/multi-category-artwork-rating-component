<script setup lang="ts">
import {computed, ref, watch} from 'vue'
import StarRating from './StarRating.vue'

interface Category {
  key: string
  label: string
}

interface Props {
  categories: Category[]
  artworkId: string
  artworkTitle?: string
  modelValue?: Record<string, number>
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: Record<string, number>]
  'submit': [value: { artworkId: string; ratings: Record<string, number> }]
}>()

// Internal state for uncontrolled mode.
// When modelValue prop is provided, component operates in controlled mode.
const internalRatings = ref<Record<string, number>>({})

const validationErrors = ref<Record<string, string>>({})

const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submitMessage = ref('')

const currentRatings = computed(() => {
  return props.modelValue !== undefined ? props.modelValue : internalRatings.value
})

const loadRatings = () => {
  if (props.modelValue !== undefined) {
    return
  }

  const stored = localStorage.getItem(`artwork-ratings-${props.artworkId}`)

  if (stored) {
    try {
      internalRatings.value = JSON.parse(stored)
    } catch (e) {
      console.error('Failed to parse stored ratings:', e)
      internalRatings.value = {}
    }
  } else {
    internalRatings.value = {}
  }
}

const saveRatings = (ratingsData: Record<string, number>) => {
  localStorage.setItem(`artwork-ratings-${props.artworkId}`, JSON.stringify(ratingsData))
}

watch(() => props.modelValue, (newValue) => {
  if (newValue !== undefined) {
    internalRatings.value = { ...newValue }
  }
}, { immediate: true, deep: true })

watch(() => props.artworkId, () => {
  isSubmitting.value = false
  submitSuccess.value = false
  submitMessage.value = ''
  validationErrors.value = {}
  loadRatings()
}, { immediate: true })

const handleRatingChange = (payload: { value: number; categoryKey: string }) => {
  const { value, categoryKey } = payload
  
  if (validationErrors.value[categoryKey]) {
    delete validationErrors.value[categoryKey]
  }
  
  const updatedRatings = { ...currentRatings.value, [categoryKey]: value }
  internalRatings.value = updatedRatings
  
  emit('update:modelValue', updatedRatings)
}

const validateRatings = (): boolean => {
  validationErrors.value = {}
  let isValid = true
  
  for (const category of props.categories) {
    const rating = currentRatings.value[category.key]
    
    if (!rating || rating < 1 || rating > 5) {
      validationErrors.value[category.key] = 'Please provide rating for this category'
      isValid = false
    }
  }
  
  return isValid
}

const handleSubmit = async () => {
  if (!validateRatings()) {
    return
  }
  
  isSubmitting.value = true
  submitSuccess.value = false
  submitMessage.value = ''
  
  try {
    const normalizedRatings: Record<string, number> = {}
    
    for (const category of props.categories) {
      normalizedRatings[category.key] = currentRatings.value[category.key] || 0
    }
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    saveRatings(normalizedRatings)
    
    console.log('Ratings submitted:', normalizedRatings)
    
    submitSuccess.value = true
    const artworkTitle = props.artworkTitle || props.artworkId
    submitMessage.value = `Successfully submitted ratings for "${artworkTitle}"!`
    
    emit('submit', { artworkId: props.artworkId, ratings: normalizedRatings })
    
    setTimeout(() => {
      submitSuccess.value = false
      submitMessage.value = ''
    }, 5000)
  } catch (error) {
    console.error('Submit failed:', error)
    submitMessage.value = 'Failed to submit ratings. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}

const getRatingValue = (categoryKey: string): number | undefined => {
  return currentRatings.value[categoryKey]
}

const hasError = (categoryKey: string): boolean => {
  return !!validationErrors.value[categoryKey]
}

const getErrorMessage = (categoryKey: string): string => {
  return validationErrors.value[categoryKey] || ''
}
</script>

<template>
  <div class="artwork-rating">
    <div
      v-for="category in categories"
      :key="category.key"
      class="rating-category"
      :class="{ 'rating-category--error': hasError(category.key) }"
    >
      <div class="rating-category__content">
        <label
          :for="`rating-${category.key}`"
          class="rating-category__label"
        >
          {{ category.label }}
        </label>
        <StarRating
          :id="`rating-${category.key}`"
          :value="getRatingValue(category.key)"
          :label="category.label"
          :category-key="category.key"
          @update:value="handleRatingChange"
        />
      </div>
      <div
        v-if="hasError(category.key)"
        class="rating-category__error"
        role="alert"
        aria-live="polite"
      >
        {{ getErrorMessage(category.key) }}
      </div>
    </div>
    
    <button
      type="button"
      class="submit-button"
      :disabled="isSubmitting"
      @click="handleSubmit"
    >
      {{ isSubmitting ? 'Submitting...' : 'Submit Ratings' }}
    </button>
    
    <div
      v-if="submitMessage"
      class="submit-message"
      :class="{ 'submit-message--success': submitSuccess, 'submit-message--error': !submitSuccess }"
      role="status"
      aria-live="polite"
    >
      {{ submitMessage }}
    </div>
  </div>
</template>

<style scoped>
.artwork-rating {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.rating-category {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rating-category__content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.rating-category__label {
  font-size: 16px;
  font-weight: 500;
  color: #000000;
  min-width: 120px;
}

.rating-category__error {
  font-size: 14px;
  color: #d32f2f;
  margin-left: 136px;
}

.rating-category--error .rating-category__label {
  color: #d32f2f;
}

.submit-button {
  background-color: #582C83;
  color: #FFFFFF;
  border: none;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  font-family: 'Archivo', sans-serif;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.1s ease;
  align-self: flex-start;
}

.submit-button:hover {
  background-color: #6d3a9e;
}

.submit-button:active {
  transform: scale(0.98);
}

.submit-button:focus-visible {
  outline: 2px solid #582C83;
  outline-offset: 2px;
}

.submit-button:disabled {
  background-color: #9e9e9e;
  cursor: not-allowed;
  opacity: 0.6;
}

.submit-button:disabled:hover {
  background-color: #9e9e9e;
  transform: none;
}

.submit-message {
  padding: 12px 16px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  margin-top: -8px;
}

.submit-message--success {
  background-color: #e8f5e9;
  color: #2e7d32;
  border: 1px solid #a5d6a7;
}

.submit-message--error {
  background-color: #ffebee;
  color: #c62828;
  border: 1px solid #ef9a9a;
}

/* Mobile layout - stack label above stars */
@media (max-width: 768px) {
  .rating-category__content {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .rating-category__label {
    min-width: auto;
  }
  
  .rating-category__error {
    margin-left: 0;
  }
  
  .submit-button {
    width: 100%;
  }
}
</style>
