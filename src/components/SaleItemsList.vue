<template>
    <ul class="submenu-sale" id="submenuSale">
      <li v-if="saleItems.length === 0" class="sale-item">
        <strong>No items on sale right now.</strong>
      </li>
      <li v-for="product in saleItems" :key="product.name" class="sale-item">
        <h3>
            <router-link :to="`/${product.name.toLowerCase()}`" style="cursor: pointer">{{product.name}}</router-link>
        </h3>  
        <p style="color: #CA8833">
          Now only ${{ product.price }}, reduced from ${{ product.originalPrice }}
        </p>
      </li>
    </ul>
  </template>
  
  <script setup lang="ts">
  import { computed } from 'vue';
  import { useCartStore } from '../stores/cartStore';
  
  const cartStore = useCartStore();
  
  const saleItems = computed(() =>
    cartStore.allProducts.filter(p => p.originalPrice != null && p.price < p.originalPrice)
  )
  
  </script>
  
  <style scoped>
        .sale-item {
            padding: 8px;
            border-bottom: 1px solid #eee;
        }
  </style>