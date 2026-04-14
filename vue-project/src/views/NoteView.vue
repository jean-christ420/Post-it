<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import type { PostIt } from '../types'

const router = useRouter()
const route = useRoute()

const isEditing = ref(false)
const isSaving = ref(false)

const note = ref<PostIt>({
  id: '',
  title: '',
  content: '',
  color: 'yellow',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  isPinned: false,
  tags: []
})

// Temporary tags string for input binding
const tagsInput = ref('')

const availableColors = [
  { value: 'yellow', label: 'Jaune' },
  { value: 'green', label: 'Vert' },
  { value: 'blue', label: 'Bleu' },
  { value: 'pink', label: 'Rose' },
  { value: 'purple', label: 'Violet' }
]

onMounted(() => {
  const noteId = route.params.id as string
  if (noteId && noteId !== 'new') {
    isEditing.value = true
    // Simulate fetching from store for now
    // We will replace this with Pinia
    note.value.id = noteId
    note.value.title = "Edition Note " + noteId
    note.value.content = "Contenu temporaire simulé"
    tagsInput.value = note.value.tags?.join(', ') || ''
  } else {
    // New note
    note.value.id = Date.now().toString()
  }
})

const goBack = () => {
  router.push('/')
}

const save = async () => {
  if (!note.value.title.trim()) {
    alert("Le titre est requis")
    return
  }
  
  isSaving.value = true
  
  // Process tags
  note.value.tags = tagsInput.value
    .split(',')
    .map(t => t.trim())
    .filter(t => t.length > 0)
    
  // Update timestamp
  note.value.updatedAt = new Date().toISOString()
  if (!isEditing.value) {
    note.value.createdAt = note.value.updatedAt
  }

  // Simulate save delay
  await new Promise(r => setTimeout(r, 500))
  
  console.log('Saved note:', note.value)
  // We will call Pinia action here later
  
  isSaving.value = false
  router.push('/')
}
</script>

<template>
  <div class="note-view">
    <div class="header">
      <button @click="goBack" class="btn-icon" title="Retour">⬅️</button>
      <h2>{{ isEditing ? 'Éditer le Post-it' : 'Nouveau Post-it' }}</h2>
    </div>

    <div class="form-container" :class="`bg-${note.color}`">
      <div class="form-group">
        <input 
          v-model="note.title" 
          type="text" 
          id="title" 
          class="title-input"
          placeholder="Titre de la note"
          autocomplete="off"
        />
      </div>

      <div class="form-group">
        <textarea 
          v-model="note.content" 
          id="content" 
          class="content-input"
          placeholder="Tapez votre contenu ici..."
          rows="10"
        ></textarea>
      </div>

      <div class="form-grid">
        <div class="form-group">
          <label for="color">Couleur</label>
          <div class="color-picker">
            <button 
              v-for="color in availableColors" 
              :key="color.value"
              class="color-btn"
              :class="{ active: note.color === color.value }"
              :style="{ backgroundColor: `var(--note-${color.value})` }"
              @click="note.color = color.value"
              type="button"
              :title="color.label"
            ></button>
          </div>
        </div>

        <div class="form-group">
          <label for="tags">Tags (séparés par des virgules)</label>
          <input 
            v-model="tagsInput" 
            type="text" 
            id="tags" 
            class="standard-input"
            placeholder="ex: urgent, perso, idée"
            autocomplete="off"
          />
        </div>
        
        <div class="form-group checkbox-group">
          <label class="checkbox-label">
            <input type="checkbox" v-model="note.isPinned">
            Épingler ce post-it 📌
          </label>
        </div>
      </div>

      <div class="form-actions">
        <button @click="goBack" class="btn-secondary" :disabled="isSaving">Annuler</button>
        <button @click="save" class="btn-primary" :disabled="isSaving">
          {{ isSaving ? 'Sauvegarde...' : 'Sauvegarder' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.note-view {
  max-width: 800px;
  margin: 0 auto;
}

.header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.btn-icon {
  font-size: 1.5rem;
  padding: 0.5rem;
  border-radius: 50%;
  background: var(--color-surface);
  transition: all 0.2s ease;
  box-shadow: var(--shadow-sm);
}

.btn-icon:hover {
  transform: scale(1.1);
  box-shadow: var(--shadow-md);
}

.header h2 {
  font-size: 2rem;
  color: var(--color-text);
  margin: 0;
}

.form-container {
  padding: 2rem;
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
  transition: background-color 0.3s ease;
  
  /* subtle paper texture */
  background-image: linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px);
  background-size: 20px 20px;
}

/* Background classes for the form */
.bg-yellow { background-color: var(--note-yellow); }
.bg-green { background-color: var(--note-green); }
.bg-blue { background-color: var(--note-blue); }
.bg-pink { background-color: var(--note-pink); }
.bg-purple { background-color: var(--note-purple); }

.form-group {
  margin-bottom: 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  align-items: end;
  background: rgba(255, 255, 255, 0.4);
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

@media (max-width: 640px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #374151;
}

.title-input {
  width: 100%;
  font-size: 2rem;
  font-weight: 700;
  border: none;
  background: transparent;
  padding: 0.5rem 0;
  color: #111827;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s ease;
}

.title-input:focus {
  outline: none;
  border-bottom-color: rgba(0,0,0,0.2);
}

.title-input::placeholder {
  color: rgba(0,0,0,0.3);
}

.content-input {
  width: 100%;
  font-size: 1.1rem;
  line-height: 1.6;
  border: none;
  background: transparent;
  padding: 0.5rem 0;
  color: #374151;
  resize: vertical;
  min-height: 200px;
}

.content-input:focus {
  outline: none;
}

.content-input::placeholder {
  color: rgba(0,0,0,0.3);
}

.standard-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 6px;
  background: rgba(255,255,255,0.8);
  font-size: 1rem;
  transition: all 0.2s ease;
}

.standard-input:focus {
  outline: none;
  border-color: var(--color-primary);
  background: white;
  box-shadow: 0 0 0 3px var(--color-primary-light);
}

.color-picker {
  display: flex;
  gap: 0.75rem;
}

.color-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}

.color-btn:hover {
  transform: scale(1.1);
}

.color-btn.active {
  transform: scale(1.1);
  box-shadow: 0 0 0 2px var(--color-text), var(--shadow-md);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  margin: 0;
}

.checkbox-label input[type="checkbox"] {
  width: 1.2rem;
  height: 1.2rem;
  cursor: pointer;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}

.btn-secondary {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  color: #374151;
  background: rgba(255,255,255,0.5);
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: white;
}

.btn-primary {
  background-color: var(--color-text);
  color: var(--color-surface);
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  background-color: black;
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
