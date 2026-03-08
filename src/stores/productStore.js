import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useApi } from '../composables/useApi'

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  const api = useApi('http://localhost:3000/products')

  const fetchProducts = async () => {
    const result = await api.getAll()
    products.value = result || []
    loading.value = api.loading.value
    error.value = api.error.value
  }

  const decreaseStock = async (productId) => {
    const product = products.value.find((p) => String(p.id) === String(productId))

    if (!product || product.stock <= 0) return

    const updatedProduct = {
      ...product,
      stock: product.stock - 1,
    }

    const result = await api.update(productId, updatedProduct)

    if (result) {
      const index = products.value.findIndex((p) => String(p.id) === String(productId))
      products.value[index] = result
    }

    error.value = api.error.value
  }

  const increaseStock = async (id, qty) => {
    const product = products.value.find((p) => String(p.id) === String(id))

    const updatedProduct = {
      ...product,
      stock: product.stock + qty,
    }

    await api.update(id, updatedProduct)
  }

  const getProductById = (id) => {
    return products.value.find((p) => String(p.id) === String(id))
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
    decreaseStock,
    increaseStock,
    getProductById,
  }
})
