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

    <div class="card-body">
      <span
        v-if="product.badge"
        class="badge mb-2"
        :class="product.badge === 'NEW' ? 'text-bg-success' : 'text-bg-warning'"
      >
        {{ product.badge }}
      </span>

      <h5 class="card-title">{{ product.name }}</h5>

      <p>
        <span class="fw-bold text-primary me-2">${{ discountedPrice }}</span>
        <span v-if="product.discount > 0" class="text-muted text-decoration-line-through">
          ${{ product.price }}
        </span>
      </p>

      <div class="d-flex gap-2">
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
