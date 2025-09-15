<!-- client/components/ProductCard.vue -->
<template>
  <NuxtLink :to="`/products/${product._id}`" class="block bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
    <img :src="product.imageUrl" :alt="product.name" class="w-full h-48 object-cover">
    <div class="p-4">
      <h3 class="text-lg font-semibold text-gray-800 truncate">{{ product.name }}</h3>
      <p class="text-gray-600 text-sm mb-2">{{ product.category }}</p>
      <div class="flex justify-between items-center mt-3">
        <span class="text-xl font-bold text-gray-900">${{ product.price.toFixed(2) }}</span>
        <span v-if="product.stock > 0" class="text-green-600 text-sm">In Stock ({{ product.stock }})</span>
        <span v-else class="text-red-600 text-sm">Out of Stock</span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
// Define the type for a product to ensure proper structure and autocomplete
interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
  createdAt: string;
}

// Define props for the component
const props = defineProps<{
  product: Product;
}>();
</script>