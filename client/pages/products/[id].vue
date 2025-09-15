<!-- client/pages/products/[id].vue -->
<template>
  <div>
    <Navbar />
    <div class="container mx-auto mt-8 p-4">
      <NuxtLink to="/" class="text-blue-600 hover:underline mb-4 block"
        >&larr; Back to Products</NuxtLink
      >

      <div v-if="pending" class="text-center p-8 text-blue-600 text-lg">
        Loading product details...
      </div>
      <div v-else-if="error" class="text-center p-8 text-red-600 text-lg">
        Error loading product: {{ error.message }}
      </div>
      <div v-else-if="!product" class="text-center p-8 text-gray-600 text-lg">
        Product not found.
      </div>
      <div v-else class="bg-white shadow-lg rounded-lg overflow-hidden md:flex">
        <div class="md:w-1/2">
          <img
            :src="product.imageUrl"
            :alt="product.name"
            class="w-full h-96 object-cover"
          />
        </div>
        <div class="md:w-1/2 p-6">
          <h1 class="text-4xl font-bold text-gray-900 mb-3">
            {{ product.name }}
          </h1>
          <p class="text-blue-600 text-xl font-semibold mb-4">
            {{ product.category }}
          </p>
          <p class="text-gray-700 text-lg mb-6 leading-relaxed">
            {{ product.description }}
          </p>
          <div class="flex items-center justify-between mb-6">
            <span class="text-5xl font-extrabold text-gray-900"
              >${{ product.price.toFixed(2) }}</span
            >
            <span
              v-if="product.stock > 0"
              class="text-green-600 text-xl font-semibold"
              >In Stock ({{ product.stock }})</span
            >
            <span v-else class="text-red-600 text-xl font-semibold"
              >Out of Stock</span
            >
          </div>
          <button
            class="w-full bg-blue-600 text-white py-3 px-6 rounded-md text-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
          >
            Add to Cart (Coming Soon!)
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useRoute } from "vue-router"; // To get route parameters
import { useApi } from "../../composables/useApi";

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

const route = useRoute();
const productId = route.params.id; // Get the ID from the URL (e.g., /products/123 -> productId = "123")

// Fetch single product data
// The URL will be /api/products/:id, e.g., /api/products/65b...
const {
  data: product,
  pending,
  error,
  fetchData,
} = useApi<Product>(`/products/${productId}`);

onMounted(() => {
  fetchData();
});

// You can also use Nuxt's built-in useFetch for simpler cases or SSR:
/*
const { data: product, pending, error } = await useFetch<Product>(
  `/api/products/${productId}`, // Nuxt automatically proxies /api to your backend if configured, or use full URL
  { baseURL: useRuntimeConfig().public.apiBase }
);
*/
</script>
