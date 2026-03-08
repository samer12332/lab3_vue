<script setup>
import { onMounted } from 'vue'
import { useProductStore } from '../stores/productStore'
import CarouselBanner from '../components/CarouselBanner.vue'
import ProductCard from '../components/ProductCard.vue'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchProducts()
})
</script>

<template>
  <div>
    <CarouselBanner />

    <div v-if="productStore.loading" class="alert alert-info mt-4">Loading products...</div>

    <div v-else-if="productStore.error" class="alert alert-danger mt-4">
      {{ productStore.error }}
    </div>

    <div v-else class="row mt-4">
      <div class="col-md-4 mb-4" v-for="product in productStore.products" :key="product.id">
        <ProductCard :product="product" />
      </div>
    </div>
  </div>
</template>
