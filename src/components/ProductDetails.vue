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
  <div class="card p-4 shadow">
    <div class="row align-items-start">
      <div class="col-md-5 text-center mb-3 mb-md-0">
        <img :src="product.image" class="main-product-img img-fluid rounded" alt="product image" />
      </div>

      <div class="col-md-7">
        <span v-if="product.stock === 0" class="badge text-bg-danger mb-2"> Out of Stock </span>

        <span
          v-else-if="product.badge"
          class="badge mb-2"
          :class="product.badge === 'NEW' ? 'text-bg-success' : 'text-bg-warning'"
        >
          {{ product.badge }}
        </span>

        <h1 class="mb-3">{{ product.name }}</h1>
        <p class="text-muted">{{ product.description }}</p>

        <div class="mb-3">
          <span class="fs-4 fw-bold text-primary me-3">${{ discountedPrice }}</span>
          <span v-if="product.discount > 0" class="text-muted text-decoration-line-through">
            ${{ product.price }}
          </span>
        </div>

        <p><strong>Stock:</strong> {{ product.stock }}</p>

        <div class="mb-3">
          <strong>Tags:</strong>
          <div class="mt-2 d-flex gap-2 flex-wrap">
            <span v-for="tag in product.tags" :key="tag" class="badge text-bg-light border">
              {{ tag }}
            </span>
          </div>
        </div>

        <button
          class="btn btn-dark"
          :disabled="product.stock === 0"
          @click="cartStore.addToCart(product)"
        >
          {{ product.stock === 0 ? 'Out of Stock' : 'Buy Now' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.main-product-img {
  max-height: 400px;
  width: 100%;
  object-fit: cover;
}
</style>
