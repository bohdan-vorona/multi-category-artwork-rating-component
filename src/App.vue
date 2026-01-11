<script setup lang="ts">
import { ref, computed } from 'vue'
import ArtworkRating from './components/ArtworkRating.vue'

interface Artwork {
  id: string
  title: string
  artist: string
}

const artworks: Artwork[] = [
  { id: 'artwork-1', title: 'Starry Night', artist: 'Vincent van Gogh' },
  { id: 'artwork-2', title: 'The Persistence of Memory', artist: 'Salvador Dalí' },
  { id: 'artwork-3', title: 'The Scream', artist: 'Edvard Munch' }
]

const categories = [
  { key: 'wall', label: 'Wall' },
  { key: 'style', label: 'Style' },
  { key: 'artist', label: 'Artist' }
]

const selectedArtworkId = ref<string>(artworks[0].id)

const currentArtwork = computed(() => {
  return artworks.find(a => a.id === selectedArtworkId.value)
})

const handleSubmit = (payload: { artworkId: string; ratings: Record<string, number> }) => {
  console.log('App received submit event:', payload)
}
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1 class="app-title">Multi-Category Artwork Rating</h1>
      <p class="app-subtitle">Rate artworks across multiple categories</p>
    </header>

    <main class="app-main">
      <div class="artwork-selector">
        <label for="artwork-select" class="selector-label">
          Select Artwork:
        </label>
        <select
          id="artwork-select"
          v-model="selectedArtworkId"
          class="selector-dropdown"
        >
          <option
            v-for="artwork in artworks"
            :key="artwork.id"
            :value="artwork.id"
          >
            {{ artwork.title }} - {{ artwork.artist }}
          </option>
        </select>
      </div>

      <div class="artwork-card">
        <div class="artwork-info">
          <h2 class="artwork-title">{{ currentArtwork?.title }}</h2>
          <p class="artwork-artist">by {{ currentArtwork?.artist }}</p>
        </div>

        <div class="rating-section">
          <h3 class="section-title">Rate this artwork</h3>
          
          <ArtworkRating
            :artwork-id="selectedArtworkId"
            :artwork-title="currentArtwork?.title"
            :categories="categories"
            @submit="handleSubmit"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  padding: 24px;
}

.app-header {
  text-align: center;
  margin-bottom: 48px;
}

.app-title {
  font-size: 32px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 8px 0;
}

.app-subtitle {
  font-size: 18px;
  color: #666666;
  margin: 0;
}

.app-main {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.artwork-selector {
  display: flex;
  align-items: center;
  gap: 16px;
}

.selector-label {
  font-size: 16px;
  font-weight: 600;
  color: #000000;
}

.selector-dropdown {
  flex: 1;
  padding: 12px 16px;
  font-size: 16px;
  font-family: 'Archivo', sans-serif;
  border: 2px solid #F3F3F3;
  border-radius: 4px;
  background-color: #FFFFFF;
  color: #000000;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.selector-dropdown:hover {
  border-color: #582C83;
}

.selector-dropdown:focus {
  outline: none;
  border-color: #582C83;
}

.artwork-card {
  background-color: #FFFFFF;
  border: 2px solid #F3F3F3;
  border-radius: 8px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.artwork-info {
  border-bottom: 2px solid #F3F3F3;
  padding-bottom: 24px;
}

.artwork-title {
  font-size: 24px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 8px 0;
}

.artwork-artist {
  font-size: 16px;
  color: #666666;
  margin: 0;
  font-style: italic;
}

.rating-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #000000;
  margin: 0;
}

@media (max-width: 768px) {
  .app {
    padding: 16px;
  }

  .app-title {
    font-size: 24px;
  }

  .app-subtitle {
    font-size: 16px;
  }

  .artwork-selector {
    flex-direction: column;
    align-items: stretch;
  }

  .artwork-card {
    padding: 24px;
  }

  .artwork-title {
    font-size: 20px;
  }
}
</style>
