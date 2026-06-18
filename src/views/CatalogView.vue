<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { useProductStore } from '../stores/productStore'
import { useUserStore } from '../stores/userStore'

const userStore = useUserStore()
const productStore = useProductStore()
const pendingPurchase = ref(null)
const lastPurchase = ref(null)
const formError = ref('')
const buyer = reactive({
  name: '',
  email: '',
  address: '',
})

onMounted(() => {
  userStore.loadPreferences()
  productStore.loadProducts()
})

const recommendedProducts = computed(() => productStore.getRecommendedProducts())
const visibleProducts = computed(() => {
  if (!userStore.hasPreferences) return productStore.products
  if (!recommendedProducts.value.length) return productStore.products

  return recommendedProducts.value
})
const catalogMessage = computed(() => {
  if (!userStore.hasPreferences) {
    return 'Explora el catalogo completo o completa el quiz para personalizar tus recomendaciones.'
  }

  if (!recommendedProducts.value.length) {
    return 'No encontramos coincidencias exactas, asi que te mostramos todo el catalogo disponible.'
  }

  return 'Estas recomendaciones fueron generadas a partir de la informacion que compartiste voluntariamente.'
})
const purchaseTotal = computed(() => {
  if (!pendingPurchase.value) return 0

  return pendingPurchase.value.product.price * pendingPurchase.value.quantity
})

function openPurchase(payload) {
  pendingPurchase.value = payload
  lastPurchase.value = null
  formError.value = ''
}

function closePurchase() {
  pendingPurchase.value = null
  formError.value = ''
}

function confirmPurchase() {
  if (!buyer.name || !buyer.email || !buyer.address) {
    formError.value = 'Completa tus datos para confirmar la compra.'
    return
  }

  lastPurchase.value = productStore.buyProduct({
    ...pendingPurchase.value,
    customer: {
      name: buyer.name,
      email: buyer.email,
      address: buyer.address,
    },
  })

  pendingPurchase.value = null
  formError.value = ''
}
</script>

<template>
  <section class="page">
    <div class="grid-header">
      <div>
        <p class="eyebrow">Catalogo personalizado</p>
        <h1 class="section-title">Productos recomendados para ti</h1>
      </div>

      <RouterLink class="btn secondary" to="/quiz">Actualizar quiz</RouterLink>
    </div>

    <div v-if="userStore.couponGenerated" class="coupon-banner">
      Tu cupon de descuento esta activo: <strong>{{ userStore.couponGenerated }}</strong>
    </div>

    <p class="info-band">{{ catalogMessage }}</p>

    <div v-if="!userStore.hasPreferences" class="empty-state">
      Aun no hay preferencias guardadas. Completa el quiz para generar tus recomendaciones.
      <div class="button-row" style="margin-top: 16px">
        <RouterLink class="btn" to="/quiz">Comenzar Quiz</RouterLink>
      </div>
    </div>

    <div v-if="visibleProducts.length" class="product-grid">
      <ProductCard
        v-for="product in visibleProducts"
        :key="product.id"
        :product="product"
        @buy="openPurchase"
      />
    </div>

    <div v-if="lastPurchase" class="purchase-success" role="status">
      <strong>{{ lastPurchase.status }}</strong>
      Pedido #{{ lastPurchase.id }}: {{ lastPurchase.productName }} en talla
      {{ lastPurchase.selectedSize }} por S/ {{ lastPurchase.total }}.
    </div>

    <div v-if="productStore.purchases.length" class="purchase-history">
      <div class="history-header">
        <p class="eyebrow">Mis compras</p>
        <strong>{{ productStore.purchases.length }} pedidos guardados</strong>
      </div>

      <div
        v-for="purchase in productStore.purchases.slice(0, 3)"
        :key="purchase.id"
        class="history-item"
      >
        <span>{{ purchase.productName }}</span>
        <strong>S/ {{ purchase.total }}</strong>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="pendingPurchase" class="modal-backdrop">
        <form class="purchase-modal" @submit.prevent="confirmPurchase">
          <div class="modal-header">
            <div>
              <p class="eyebrow">Finalizar compra</p>
              <h2>{{ pendingPurchase.product.name }}</h2>
            </div>
            <button class="icon-button" type="button" aria-label="Cerrar compra" @click="closePurchase">
              X
            </button>
          </div>

          <div class="purchase-summary">
            <img :src="pendingPurchase.product.image" :alt="pendingPurchase.product.name" />
            <div>
              <span>{{ pendingPurchase.product.category }}</span>
              <strong>S/ {{ pendingPurchase.product.price }}</strong>
              <p>
                Talla {{ pendingPurchase.selectedSize }} - Cantidad {{ pendingPurchase.quantity }}
              </p>
            </div>
          </div>

          <div class="checkout-grid">
            <label class="field">
              <span>Nombre completo</span>
              <input v-model.trim="buyer.name" autocomplete="name" type="text" />
            </label>

            <label class="field">
              <span>Email</span>
              <input v-model.trim="buyer.email" autocomplete="email" type="email" />
            </label>

            <label class="field full">
              <span>Direccion de envio</span>
              <input v-model.trim="buyer.address" autocomplete="street-address" type="text" />
            </label>
          </div>

          <p v-if="formError" class="error">{{ formError }}</p>

          <div class="checkout-total">
            <span>Total</span>
            <strong>S/ {{ purchaseTotal }}</strong>
          </div>

          <div class="button-row">
            <button class="btn" type="submit">Confirmar compra</button>
            <button class="btn secondary" type="button" @click="closePurchase">Cancelar</button>
          </div>
        </form>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.purchase-success,
.purchase-history {
  margin-top: 28px;
  border: 1px solid #111111;
  background: #ffffff;
  padding: 18px;
  color: #353535;
  line-height: 1.6;
}

.product-grid {
  margin-top: 28px;
}

.purchase-success strong {
  display: block;
  color: #111111;
  text-transform: uppercase;
}

.purchase-history {
  border-color: #dddddd;
}

.history-header,
.history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.history-header {
  margin-bottom: 14px;
}

.history-header .eyebrow {
  margin: 0;
}

.history-item {
  border-top: 1px solid #eeeeee;
  padding: 12px 0;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 30;
  display: grid;
  place-items: center;
  padding: 18px;
  background: rgba(0, 0, 0, 0.54);
}

.purchase-modal {
  width: min(620px, 100%);
  max-height: calc(100vh - 36px);
  overflow: auto;
  border: 1px solid #dddddd;
  background: #ffffff;
  padding: clamp(20px, 4vw, 32px);
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.modal-header h2 {
  margin: 4px 0 0;
  color: #111111;
  font-size: clamp(1.4rem, 4vw, 2rem);
  line-height: 1.1;
}

.icon-button {
  width: 42px;
  height: 42px;
  border: 1px solid #111111;
  background: #ffffff;
  color: #111111;
  font-weight: 900;
}

.purchase-summary {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 16px;
  align-items: center;
  border: 1px solid #eeeeee;
  padding: 12px;
}

.purchase-summary img {
  width: 96px;
  aspect-ratio: 1;
  display: block;
  object-fit: cover;
}

.purchase-summary span {
  color: #737373;
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: uppercase;
}

.purchase-summary strong {
  display: block;
  margin-top: 4px;
  color: #111111;
  font-size: 1.2rem;
}

.purchase-summary p {
  margin: 6px 0 0;
  color: #353535;
}

.checkout-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 20px;
}

.checkout-grid .field {
  margin: 0;
}

.checkout-grid .field span {
  color: #111111;
  font-size: 0.82rem;
  font-weight: 800;
  text-transform: uppercase;
}

.checkout-grid .full {
  grid-column: 1 / -1;
}

.checkout-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 20px 0;
  border-top: 1px solid #eeeeee;
  padding-top: 18px;
  color: #111111;
  font-size: 1.15rem;
  font-weight: 800;
}

@media (max-width: 640px) {
  .checkout-grid,
  .purchase-summary {
    grid-template-columns: 1fr;
  }

  .purchase-summary img {
    width: 100%;
    aspect-ratio: 4 / 3;
  }
}
</style>
