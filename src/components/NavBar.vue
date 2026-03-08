<script setup>
import { useCartStore } from '../stores/cartStore'

const cartStore = useCartStore()
</script>

<template>
  <nav class="navbar navbar-dark bg-dark">
    <div class="container d-flex justify-content-between align-items-center">
      <div class="d-flex gap-3 align-items-center">
        <RouterLink class="navbar-brand mb-0" to="/">My Store</RouterLink>
        <RouterLink class="nav-link nav-item-link" to="/" exact-active-class="active-link">Home</RouterLink>
        <RouterLink class="nav-link nav-item-link" to="/cart" exact-active-class="active-link">
          Cart ({{ cartStore.totalItems }})
        </RouterLink>
        <RouterLink class="nav-link nav-item-link" to="/about" exact-active-class="active-link">
          About
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav-item-link {
  color: rgba(255, 255, 255, 0.8);
}

.nav-item-link:hover {
  color: #fff;
}

.nav-item-link.active-link {
  color: #fff;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.3rem;
}
</style>
