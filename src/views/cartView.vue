<script setup>
import { useCartStore } from '../stores/cartStore'

const cartStore = useCartStore()
</script>

<template>
  <div>
    <h1 class="mb-4">Your Cart</h1>

    <div v-if="cartStore.items.length === 0" class="alert alert-info">Your cart is empty.</div>

    <div v-else>
      <table class="table table-bordered align-middle">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in cartStore.items" :key="item.id">
            <td>{{ item.name }}</td>
            <td>${{ item.price }}</td>
            <td>{{ item.qty }}</td>
            <td>${{ item.price * item.qty }}</td>
            <td>
              <button class="btn btn-danger btn-sm" @click="cartStore.removeFromCart(item.id)">
                Remove
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <h4 class="text-end">Total: ${{ cartStore.totalPrice }}</h4>

      <div class="text-end mt-3">
        <button class="btn btn-outline-danger" @click="cartStore.clearCart()">Clear Cart</button>
      </div>
    </div>
  </div>
</template>
