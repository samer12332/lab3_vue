<script setup>
import { useCartStore } from '../stores/cartStore'

const cartStore = useCartStore()
</script>

<template>
  <nav class="navbar navbar-dark bg-dark">
    <div class="container d-flex justify-content-between align-items-center">
      <div class="d-flex gap-3 align-items-center">
        <RouterLink class="navbar-brand mb-0" to="/">My Store</RouterLink>
        <RouterLink class="nav-link text-light" to="/">Home</RouterLink>
        <RouterLink class="nav-link text-light" to="/cart">
          Cart ({{ cartStore.totalItems }})
        </RouterLink>
        <RouterLink class="nav-link text-light" to="/about">About</RouterLink>
      </div>
    </div>
  </nav>
</template>
