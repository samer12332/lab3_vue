import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage'
import { useProductStore } from './productStore'

export const useCartStore = defineStore('cart', () => {
  const items = useLocalStorage('cart', [])
  const productStore = useProductStore()

  const totalItems = computed(() => {
    return items.value.reduce((sum, item) => sum + item.qty, 0)
  })

  const totalPrice = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price * item.qty, 0)
  })

  const addToCart = async (product) => {
    if (product.stock <= 0) return

    const existingItem = items.value.find((item) => item.id === product.id)

    if (existingItem) {
      existingItem.qty++
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price - (product.price * product.discount) / 100,
        image: product.image,
        qty: 1,
      })
    }

    await productStore.decreaseStock(product.id)
  }

  const removeFromCart = (id) => {
    const item = items.value.find((item) => item.id === id)

    if (item) {
      productStore.increaseStock(id, item.qty)
    }

    items.value = items.value.filter((item) => item.id !== id)
  }

  const clearCart = async () => {
    for (const item of items.value) {
      await productStore.increaseStock(item.id, item.qty)
    }

    items.value = []
  }

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    clearCart,
  }
})
