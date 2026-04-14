<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import PostItCard from '../components/PostItCard.vue'
import type { PostIt } from '../types'

const router = useRouter()

// Dummy data for phase 1 testing, will be replaced by Pinia store
const notes = ref<PostIt[]>([
  {
    id: '1',
    title: 'Faire les courses',
    content: 'Acheter du lait, du pain et des œufs.\n- Lait d\'amande\n- Pain complet',
    color: 'yellow',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPinned: true,
    tags: ['course', 'perso']
  },
  {
    id: '2',
    title: 'Projet Vue.js',
    content: 'Finir l\'interface utilisateur de l\'application Post-it. Implémenter le Pinia store ensuite.',
    color: 'blue',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPinned: false,
    tags: ['Epitech', 'dev']
  },
  {
    id: '3',
    title: 'Idée de génie',
    content: 'Créer une application qui fait le café à distance via IOT.',
    color: 'pink',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPinned: false,
    tags: ['startup']
  }
])

const handleEdit = (id: string) => {
  router.push(`/note/${id}`)
}

const handleDelete = (id: string) => {
  if (confirm('Voulez-vous vraiment supprimer cette note ?')) {
    notes.value = notes.value.filter(n => n.id !== id)
  }
}

const createNew = () => {
  router.push('/note/new')
}
</script>

<template>
  <div class="notes-view">
    <div class="header-actions">
      <h2>Mes Post-its</h2>
      <button @click="createNew" class="btn-primary">
        <span class="icon">➕</span> Nouvelle note
      </button>
    </div>

    <div v-if="notes.length === 0" class="empty-state">
      <div class="empty-icon">📝</div>
      <h3>Aucun post-it</h3>
      <p>Commencez par créer votre première note.</p>
    </div>

    <div v-else class="post-its-grid">
      <PostItCard 
        v-for="note in notes" 
        :key="note.id" 
        :note="note" 
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<style scoped>
.notes-view {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-actions h2 {
  font-size: 2rem;
  color: var(--color-text);
}

.btn-primary {
  background-color: var(--color-primary);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  background: var(--color-surface);
  border-radius: 12px;
  border: 2px dashed var(--color-border);
  text-align: center;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: var(--color-text);
}

.empty-state p {
  color: var(--color-text-light);
}

.post-its-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}
</style>
