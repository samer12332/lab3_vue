<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('AboutView mounted')
})

onUnmounted(() => {
  console.log('AboutView unmounted')
})
</script>

<template>
  <div class="card p-4 shadow">
    <h1>About This Store</h1>
    <h5 class="text-muted">Samer Yousry — VueJS Course — ITI</h5>
    <p class="mt-3">
      This store is a simple Vue SPA built as part of the ITI VueJS course. It demonstrates routing,
      reusable components, props, emits, and lifecycle hooks in a product-based shopping interface.
    </p>
  </div>
</template>
