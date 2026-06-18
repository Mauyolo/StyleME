<script setup>
import { onMounted } from 'vue'
import QuizForm from '../components/QuizForm.vue'
import { useUserStore } from '../stores/userStore'

const userStore = useUserStore()

onMounted(() => {
  userStore.loadPreferences()
})
</script>

<template>
  <section class="page">
    <div class="grid-header">
      <div>
        <p class="eyebrow">Perfil StyleMe</p>
        <h1 class="section-title">Tus preferencias</h1>
      </div>
    </div>

    <div class="profile-grid">
      <div class="panel">
        <dl v-if="userStore.hasPreferences" class="preference-list">
          <div>
            <dt>Estilo</dt>
            <dd>{{ userStore.style }}</dd>
          </div>
          <div>
            <dt>Presupuesto maximo</dt>
            <dd>S/ {{ userStore.budget }}</dd>
          </div>
          <div>
            <dt>Talla</dt>
            <dd>{{ userStore.size }}</dd>
          </div>
          <div>
            <dt>Color favorito</dt>
            <dd>{{ userStore.favoriteColor }}</dd>
          </div>
          <div>
            <dt>Frecuencia</dt>
            <dd>{{ userStore.frequency }}</dd>
          </div>
          <div>
            <dt>Cupon</dt>
            <dd>{{ userStore.couponGenerated }}</dd>
          </div>
        </dl>

        <p v-else class="lead">
          Todavia no completaste el quiz. Cuando lo hagas, tus preferencias apareceran aqui.
        </p>
      </div>

      <div class="panel">
        <p class="eyebrow">Editar preferencias</p>
        <QuizForm submit-label="Guardar cambios" redirect-to="/profile" />
      </div>
    </div>
  </section>
</template>
