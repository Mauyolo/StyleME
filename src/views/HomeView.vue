<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="page hero">
    <div class="hero-copy">
      <p class="eyebrow">Zero-Party Data Commerce</p>
      <h1>StyleMe</h1>
      <p class="lead">
        Una tienda online de ropa que personaliza tu catalogo con datos que tu decides compartir:
        estilo, presupuesto, talla, color favorito y frecuencia de compra.
      </p>

      <div class="button-row">
        <RouterLink class="btn" to="/quiz">Comenzar Quiz</RouterLink>
        <RouterLink class="btn secondary" to="/catalog">Ver catalogo</RouterLink>
      </div>

      <div class="info-band">
        StyleMe demuestra como un e-Commerce puede recomendar productos relevantes sin depender de
        cookies de terceros. La experiencia se construye con preferencias voluntarias guardadas en
        Pinia y LocalStorage.
      </div>
    </div>

    <div class="hero-media" aria-label="Banner principal de moda StyleMe"></div>
  </section>
</template>

