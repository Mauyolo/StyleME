<script setup>
import { onMounted } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useUserStore } from './stores/userStore'

const userStore = useUserStore()

onMounted(() => {
  userStore.loadPreferences()
})
</script>

<template>
  <div class="app-shell">
    <header class="navbar">
      <RouterLink class="brand" to="/">StyleMe</RouterLink>

      <nav class="nav-links" aria-label="Navegacion principal">
        <RouterLink to="/">Inicio</RouterLink>
        <RouterLink to="/quiz">Quiz</RouterLink>
        <RouterLink to="/catalog">Catalogo</RouterLink>
        <RouterLink to="/profile">Perfil</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>

    <footer class="footer">
      <p>StyleMe - Proyecto de Negocios Electronicos</p>
      <span>Personalizacion con Zero-Party Data, sin cookies de terceros.</span>
    </footer>
  </div>
</template>
