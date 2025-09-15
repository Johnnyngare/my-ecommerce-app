<!-- client/components/ProductGrid.vue -->
<template>
  <div v-if="products && products.length > 0" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
    <ProductCard
      v-for="product in products"
      :key="product._id"
      :product="product"
    />
  </div>
  <div v-else class="p-4 text-center text-gray-600 text-lg">
    No products found.
  </div>
</template>

<script setup lang="ts">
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

const props = defineProps<{
  products: Product[]; // Array of products to display
}>();
</script>