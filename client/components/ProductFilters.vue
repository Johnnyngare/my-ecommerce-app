<!-- client/components/ProductFilters.vue -->
<template>
  <div class="p-4 bg-gray-50 rounded-lg shadow-sm">
    <h4 class="text-lg font-semibold mb-3 text-gray-700">Filter by Category</h4>
    <select
      :value="modelValue"
      @change="handleChange"
      class="w-full p-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="">All Categories</option>
      <option v-for="category in categories" :key="category" :value="category">
        {{ category }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string; // The currently selected category
  categories: string[]; // Array of available categories
}>();

const emit = defineEmits(['update:modelValue']);

const handleChange = (event: Event) => {
  emit('update:modelValue', (event.target as HTMLSelectElement).value);
};
</script>