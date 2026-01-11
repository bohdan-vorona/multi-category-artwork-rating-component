# Multi-Category Artwork Rating System

Vue 3 rating component system that allows users to rate artworks across multiple categories.

## Features

- **1-5 Star Rating System**: Intuitive star-based rating interface;
- **Full Keyboard Navigation**: Arrow keys, Home, End, Enter, and Space support with complete WAI-ARIA compliance;
- **ARIA Roles**: `role="radiogroup"` for star containers, `role="radio"` for individual stars;
- **Focus Management**: Container is focusable (`tabindex="0"`), stars are not (`tabindex="-1"`);
- **Screen Reader Support**: Dynamic `aria-label` announces current state (e.g., "Wall rating: 3 out of 5");
- **Live Regions**: Validation errors use `role="alert"` and `aria-live="polite"`;
- **LocalStorage Persistence**: Ratings saved to localStorage after successful submission (Uncontrolled mode);
- **Responsive Design**: Works seamlessly on mobile and desktop;
- **Validation**: Ensures all categories are rated before submission;
- **Controlled & Uncontrolled Modes**: Flexible state management;
- **Click-to-toggle**: Clicking the same star twice clears the rating (toggles to 0);
- **Hover preview**: Visual feedback on hover (enhancement for non-touch devices).

## Installation

1. Clone the project;

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode
Start the development server with hot-reload:
```bash
npm run dev
```

### Production Build
Build the application for production:
```bash
npm run build
```

### Preview Production Build
Preview the production build locally:
```bash
npm run preview
```

## Testing

Run the unit tests:
```bash
npm test
```

The tests include comprehensive coverage for:
- Click interactions (setting ratings, toggling, hover preview);
- Keyboard navigation (all arrow keys, Home, End, Enter, Space);
- Controlled mode behavior (prop updates, event emissions);
- Accessibility attributes (ARIA roles, labels, tabindex).

## Usage

### Basic Usage (Uncontrolled Mode)

```vue
<script setup>
import ArtworkRating from './components/ArtworkRating.vue'

const categories = [
  { key: 'wall', label: 'Wall' },
  { key: 'style', label: 'Style' },
  { key: 'artist', label: 'Artist' }
]

const handleSubmit = ({ artworkId, ratings }) => {
  console.log('Submitted ratings for artwork:', artworkId, ratings)
}
</script>

<template>
  <ArtworkRating
    artwork-id="artwork-1"
    artwork-title="Starry Night"
    :categories="categories"
    @submit="handleSubmit"
  />
</template>
```

### Controlled Mode

```vue
<script setup>
import { ref } from 'vue'
import ArtworkRating from './components/ArtworkRating.vue'

const categories = [
  { key: 'wall', label: 'Wall' },
  { key: 'style', label: 'Style' }
]

const ratings = ref({ wall: 4, style: 5 })

const handleSubmit = ({ artworkId, ratings: submittedRatings }) => {
  console.log('Submitted ratings for artwork:', artworkId, submittedRatings)
}
</script>

<template>
  <ArtworkRating
    v-model="ratings"
    artwork-id="artwork-2"
    artwork-title="The Persistence of Memory"
    :categories="categories"
    @submit="handleSubmit"
  />
</template>
```

### Individual StarRating Component

```vue
<script setup>
import StarRating from './components/StarRating.vue'

const handleRatingChange = ({ value, categoryKey }) => {
  console.log(`${categoryKey} rated: ${value}`)
}
</script>

<template>
  <StarRating
    label="Quality"
    category-key="quality"
    :value="3"
    @update:value="handleRatingChange"
  />
</template>
```

## Component API

### StarRating

**Props:**
- `value` (optional number): Current rating value (enables controlled mode);
- `max` (number, default: 5): Maximum rating value;
- `label` (string, required): Label for screen readers;
- `readonly` (boolean): Prevents interaction;
- `disabled` (boolean): Disables the component;
- `categoryKey` (string, required): Identifier for the category.

**Events:**
- `update:value`: Emitted when rating changes:
  - Payload: `{ value: number, categoryKey: string }`

**Keyboard Controls:**
- `Tab`: Focus the rating group;
- `Arrow Right/Up`: Increase rating by 1;
- `Arrow Left/Down`: Decrease rating by 1;
- `Home`: Set rating to 1;
- `End`: Set rating to maximum;
- `Enter/Space`: Commit focused value.

### ArtworkRating

**Props:**
- `categories` (array, required): Array of `{ key: string, label: string }`;
- `artworkId` (string, required): Unique identifier for the artwork (used for localStorage key);
- `artworkTitle` (string, optional): Title of the artwork (used in success message);
- `modelValue` (optional object): Ratings object (enables controlled mode):
  - Format: `{ categoryKey: ratingValue }`

**Events:**
- `update:modelValue`: Emitted when any rating changes;
- `submit`: Emitted when validation passes and form is submitted:
  - Payload: `{ artworkId: string, ratings: Record<string, number> }`

**Features:**
- localStorage persistence per artwork (saved only on successful submit);
- Built-in async submit simulation with loading and success states;
- Inline validation with error messages;
- Success message display with auto-dismiss.

## State Management

Supports both **controlled** (parent manages state via `v-model`) and **uncontrolled** (component manages internal state) modes. 

- **Uncontrolled mode**: Component manages internal state and persists to localStorage only on successful submit. Ideal for most use cases with built-in persistence.
- **Controlled mode**: Parent owns state completely via `v-model`. localStorage is not used; parent can implement custom persistence strategies or state synchronization across components.
