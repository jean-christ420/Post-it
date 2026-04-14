<script setup lang="ts">
import type { PostIt } from '../types'
import { computed } from 'vue'

const props = defineProps<{
  note: PostIt
}>()

const emit = defineEmits<{
  (e: 'delete', id: string): void
  (e: 'edit', id: string): void
}>()

// Calculate dynamic styles based on note color
const cardStyle = computed(() => {
  return {
    backgroundColor: `var(--note-${props.note.color})`,
  }
})

// Format date nicely
const formattedDate = computed(() => {
  return new Date(props.note.createdAt).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
})
</script>

<template>
  <div class="post-it-card" :style="cardStyle">
    <div class="card-header">
      <h3 class="title">{{ note.title || 'Sans titre' }}</h3>
      <div class="actions">
        <button @click="emit('edit', note.id)" class="action-btn edit-btn" title="Éditer">✏️</button>
        <button @click="emit('delete', note.id)" class="action-btn delete-btn" title="Supprimer">🗑️</button>
      </div>
    </div>
    
    <div class="card-body">
      <p class="content">{{ note.content }}</p>
    </div>
    
    <div class="card-footer">
      <span class="date">{{ formattedDate }}</span>
      <div class="tags" v-if="note.tags && note.tags.length">
        <span v-for="tag in note.tags" :key="tag" class="tag">#{{ tag }}</span>
      </div>
    </div>
    
    <!-- Pin indicator -->
    <div v-if="note.isPinned" class="pin-indicator">📌</div>
  </div>
</template>

<style scoped>
.post-it-card {
  border-radius: 4px;
  padding: 1.5rem;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  position: relative;
  min-height: 200px;
  /* subtle paper texture */
  background-image: linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px);
  background-size: 20px 20px;
}

.post-it-card:hover {
  transform: translateY(-5px) rotate(-1deg);
  box-shadow: var(--shadow-lg);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937; /* Dark text for contrast on colored notes */
  margin: 0;
  /* Truncate long titles */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.actions {
  display: flex;
  gap: 0.5rem;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.post-it-card:hover .actions {
  opacity: 1;
}

.action-btn {
  background: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: white;
  transform: scale(1.1);
}

.card-body {
  flex: 1;
  overflow: hidden;
}

.content {
  color: #374151; /* Dark gray */
  font-size: 1rem;
  line-height: 1.5;
  white-space: pre-wrap; /* Preserve line breaks */
  /* Truncate long content */
  display: -webkit-box;
  -webkit-line-clamp: 6;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  font-size: 0.85rem;
  color: #4b5563; /* Medium gray */
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  justify-content: flex-end;
}

.tag {
  background: rgba(255, 255, 255, 0.6);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-weight: 500;
}

.pin-indicator {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 1.5rem;
  filter: drop-shadow(0 2px 2px rgba(0,0,0,0.2));
}

@media (max-width: 768px) {
  .actions {
    opacity: 1; /* Always show actions on mobile */
  }
}
</style>
