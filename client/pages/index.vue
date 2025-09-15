<!-- client/pages/index.vue -->
<template>
  <div>
    <Navbar />
    <div class="container mx-auto mt-8">
      <h1 class="text-4xl font-bold text-center text-gray-800 mb-8">
        Product Catalog
      </h1>

      <div class="flex flex-col md:flex-row gap-4 mb-6 px-4">
        <!-- Search Bar -->
        <div class="md:w-3/4">
          <SearchBar v-model="searchTerm" />
        </div>
        <!-- Category Filter -->
        <div class="md:w-1/4">
          <ProductFilters
            v-model="selectedCategory"
            :categories="availableCategories"
          />
        </div>
      </div>

      <!-- Loading, Error, Empty States -->
      <div v-if="pending" class="text-center p-8 text-blue-600 text-lg">
        Loading products...
      </div>
      <div v-else-if="error" class="text-center p-8 text-red-600 text-lg">
        Error loading products: {{ error.message }}
      </div>
      <div v-else>
        <ProductGrid :products="filteredProducts" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import { useApi } from "../composables/useApi";

// Define Product interface (can also be moved to a types file if it grows)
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

// --- State Management ---
const searchTerm = ref("");
const selectedCategory = ref("");

// Fetch all products from the API
const {
  data: allProducts,
  pending,
  error,
  fetchData,
} = useApi<Product[]>("/products");

// Available categories, derived from fetched products
const availableCategories = computed(() => {
  if (!allProducts.value) return [];
  // Use a Set to get unique categories, then convert to array
  return [...new Set(allProducts.value.map((p) => p.category))];
});

// Filtered products based on search term and selected category
const filteredProducts = computed(() => {
  if (!allProducts.value) return [];

  let products = allProducts.value;

  // Apply search filter
  if (searchTerm.value) {
    const lowerSearchTerm = searchTerm.value.toLowerCase();
    products = products.filter(
      (product) =>
        product.name.toLowerCase().includes(lowerSearchTerm) ||
        product.description.toLowerCase().includes(lowerSearchTerm)
    );
  }

  // Apply category filter
  if (selectedCategory.value) {
    products = products.filter(
      (product) => product.category === selectedCategory.value
    );
  }

  return products;
});

// --- Watchers for interactivity ---

// Debounce for search term
let searchTimeout: ReturnType<typeof setTimeout> | null = null;
watch(searchTerm, () => {
  if (searchTimeout) clearTimeout(searchTimeout);
  // We don't need to re-fetch from the backend for search/filter,
  // as we're filtering the `allProducts` array directly.
  // If search/filter were done on the backend, we would call fetchData() here.
});

// Re-fetch data on mount
onMounted(() => {
  fetchData();
});

// If you wanted to fetch based on search/filter from the backend,
// you would uncomment and modify this:
/*
watch([searchTerm, selectedCategory], () => {
    // Construct query parameters and call fetchData
    // e.g., fetchData('/products', { params: { search: searchTerm.value, category: selectedCategory.value } });
    // But for this project, we filter client-side on the initial fetch.
});
*/
</script>
