<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const props = defineProps({
  submitLabel: {
    type: String,
    default: 'Ver catalogo personalizado',
  },
  redirectTo: {
    type: String,
    default: '/catalog',
  },
})

const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  style: userStore.style || '',
  budget: userStore.budget || '',
  size: userStore.size || '',
  favoriteColor: userStore.favoriteColor || '',
  frequency: userStore.frequency || '',
})

const errors = reactive({})

const colorOptions = computed(() => ['Negro', 'Blanco', 'Gris', 'Azul'])

const validateForm = () => {
  errors.style = form.style ? '' : 'Selecciona un estilo.'
  errors.budget =
    Number(form.budget) > 0 ? '' : 'Ingresa un presupuesto valido mayor a cero.'
  errors.size = form.size ? '' : 'Selecciona una talla.'
  errors.favoriteColor = form.favoriteColor ? '' : 'Selecciona un color.'
  errors.frequency = form.frequency ? '' : 'Indica tu frecuencia de compra.'

  return !Object.values(errors).some(Boolean)
}

const handleSubmit = () => {
  if (!validateForm()) return

  userStore.savePreferences(form)
  router.push(props.redirectTo)
}
</script>

<template>
  <form class="form-grid" @submit.prevent="handleSubmit">
    <div class="field">
      <label for="style">Que estilo prefieres?</label>
      <select id="style" v-model="form.style">
        <option value="" disabled>Selecciona una opcion</option>
        <option>Casual</option>
        <option>Formal</option>
        <option>Deportivo</option>
      </select>
      <span v-if="errors.style" class="error">{{ errors.style }}</span>
    </div>

    <div class="field">
      <label for="budget">Cual es tu presupuesto maximo?</label>
      <input id="budget" v-model="form.budget" type="number" min="1" placeholder="Ej. 180" />
      <span v-if="errors.budget" class="error">{{ errors.budget }}</span>
    </div>

    <div class="field">
      <label for="size">Que talla utilizas?</label>
      <select id="size" v-model="form.size">
        <option value="" disabled>Selecciona una talla</option>
        <option>S</option>
        <option>M</option>
        <option>L</option>
        <option>XL</option>
      </select>
      <span v-if="errors.size" class="error">{{ errors.size }}</span>
    </div>

    <div class="field">
      <label for="favoriteColor">Que color prefieres?</label>
      <select id="favoriteColor" v-model="form.favoriteColor">
        <option value="" disabled>Selecciona un color</option>
        <option v-for="color in colorOptions" :key="color">{{ color }}</option>
      </select>
      <span v-if="errors.favoriteColor" class="error">{{ errors.favoriteColor }}</span>
    </div>

    <div class="field">
      <label for="frequency">Con que frecuencia compras ropa?</label>
      <select id="frequency" v-model="form.frequency">
        <option value="" disabled>Selecciona una frecuencia</option>
        <option>Semanalmente</option>
        <option>Mensualmente</option>
        <option>Cada temporada</option>
        <option>Solo en promociones</option>
      </select>
      <span v-if="errors.frequency" class="error">{{ errors.frequency }}</span>
    </div>

    <button class="btn" type="submit">{{ submitLabel }}</button>
  </form>
</template>

