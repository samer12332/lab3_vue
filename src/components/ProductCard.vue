<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cartStore'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const cartStore = useCartStore()

const discountedPrice = computed(() => {
  return props.product.price - (props.product.price * props.product.discount) / 100
})
</script>

<template>
  <div class="card h-100 shadow-sm">
    <img :src="product.image" class="card-img-top" alt="product image" />

    <div class="card-body d-flex flex-column">
      <div class="d-flex align-items-start justify-content-between gap-2 mb-2">
        <h5 class="card-title mb-0">{{ product.name }}</h5>

        <span
          v-if="product.badge"
          class="badge flex-shrink-0"
          :class="product.badge === 'NEW' ? 'text-bg-success' : 'text-bg-warning'"
        >
          {{ product.badge }}
        </span>
      </div>

      <p>
        <span class="fw-bold text-primary me-2">${{ discountedPrice }}</span>
        <span v-if="product.discount > 0" class="text-muted text-decoration-line-through">
          ${{ product.price }}
        </span>
      </p>

      <div class="d-flex gap-2 mt-auto">
        <RouterLink :to="`/product/${product.id}`" class="btn btn-outline-dark"> View </RouterLink>

        <button
          class="btn btn-dark"
          :disabled="product.stock === 0"
          @click="cartStore.addToCart(product)"
        >
          {{ product.stock === 0 ? 'Out of Stock' : 'Add to Cart' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-img-top {
  height: 220px;
  object-fit: contain;
}
</style>
