<script setup>
import { ref } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['buy'])

const selectedSize = ref(props.product.size[0])
const quantity = ref(1)
const hasImageError = ref(false)

function handleBuy() {
  const safeQuantity = Math.min(Math.max(Number(quantity.value) || 1, 1), 10)
  quantity.value = safeQuantity

  emit('buy', {
    product: props.product,
    selectedSize: selectedSize.value,
    quantity: safeQuantity,
  })
}
</script>

<template>
  <article class="product-card">
    <div class="product-image" :class="{ 'image-fallback': hasImageError }">
      <img
        v-if="!hasImageError"
        :src="product.image"
        :alt="product.name"
        loading="lazy"
        @error="hasImageError = true"
      />
      <div v-else class="fallback-content">
        <span>{{ product.category }}</span>
        <strong>{{ product.name }}</strong>
      </div>
    </div>

    <div class="product-content">
      <p class="category">{{ product.category }}</p>
      <h3>{{ product.name }}</h3>

      <div class="product-meta">
        <span>{{ product.style }}</span>
        <span>{{ product.color }}</span>
      </div>

      <div class="purchase-options">
        <label>
          Talla
          <select v-model="selectedSize">
            <option v-for="size in product.size" :key="size" :value="size">
              {{ size }}
            </option>
          </select>
        </label>

        <label>
          Cant.
          <input v-model.number="quantity" min="1" max="10" type="number" />
        </label>
      </div>

      <div class="product-footer">
        <strong>S/ {{ product.price }}</strong>
        <button class="buy-button" type="button" @click="handleBuy">Comprar</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  overflow: hidden;
  border: 1px solid #eeeeee;
  background: #ffffff;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.1);
}

.product-image {
  aspect-ratio: 3 / 4;
  background: #f7f7f7;
}

.image-fallback {
  display: grid;
  place-items: center;
  padding: 22px;
  background: linear-gradient(135deg, #f7f7f7, #dedede);
}

.product-image img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.fallback-content {
  display: grid;
  gap: 10px;
  text-align: center;
}

.fallback-content span {
  color: #737373;
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: uppercase;
}

.fallback-content strong {
  color: #111111;
  font-size: 1.1rem;
  line-height: 1.3;
}

.product-content {
  display: grid;
  gap: 12px;
  padding: 16px;
}

.category {
  margin: 0;
  color: #737373;
  font-size: 0.74rem;
  font-weight: 800;
  text-transform: uppercase;
}

h3 {
  min-height: 46px;
  margin: 0;
  color: #111111;
  font-size: 1rem;
  line-height: 1.35;
}

.product-meta,
.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.product-meta {
  color: #737373;
  font-size: 0.86rem;
}

.purchase-options {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 78px;
  gap: 10px;
}

.purchase-options label {
  display: grid;
  gap: 6px;
  color: #737373;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
}

.purchase-options select,
.purchase-options input {
  width: 100%;
  min-height: 38px;
  border: 1px solid #dddddd;
  border-radius: 0;
  background: #ffffff;
  color: #111111;
  padding: 0 10px;
}

.purchase-options select:focus,
.purchase-options input:focus {
  border-color: #111111;
  outline: none;
}

.product-footer strong {
  color: #111111;
  font-size: 1.08rem;
}

.buy-button {
  min-height: 38px;
  border: 1px solid #111111;
  border-radius: 0;
  background: #111111;
  color: #ffffff;
  padding: 0 14px;
  font-size: 0.8rem;
  font-weight: 800;
  text-transform: uppercase;
  transition:
    background 160ms ease,
    color 160ms ease;
}

.buy-button:hover {
  background: #ffffff;
  color: #111111;
}
</style>
