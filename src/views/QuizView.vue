<script setup>
import QuizForm from '../components/QuizForm.vue'
</script>

<template>
  <section class="page form-layout">
    <div>
      <p class="eyebrow">Quiz de preferencias</p>
      <h1 class="section-title">Define tu estilo</h1>
      <p class="lead">
        Responde cinco preguntas para generar un catalogo personalizado y recibir tu cupon
        STYLEME10.
      </p>
    </div>

    <div class="panel">
      <QuizForm />
    </div>
  </section>
</template>

