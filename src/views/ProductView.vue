<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../stores/productStore'
import ProductDetails from '../components/ProductDetails.vue'
import ProductCard from '../components/ProductCard.vue'

const route = useRoute()
const productStore = useProductStore()

const product = computed(() => {
  return productStore.getProductById(route.params.id)
})

const relatedProducts = computed(() => {
  return productStore.products.filter((p) => String(p.id) !== String(route.params.id))
})
</script>

<template>
  <div v-if="product">
    <ProductDetails :product="product" />

    <div class="mt-5">
      <h2 class="mb-4">Related Products</h2>

      <div class="row">
        <div class="col-md-4 mb-4" v-for="item in relatedProducts" :key="item.id">
          <ProductCard :product="item" />
        </div>
      </div>
    </div>
  </div>

  <div v-else class="alert alert-danger">Product not found.</div>
</template>
