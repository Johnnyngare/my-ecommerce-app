<!-- client/components/SearchBar.vue -->
<template>
  <div class="p-4">
    <input
      type="text"
      :value="modelValue"
      @input="handleInput"
      placeholder="Search for products..."
      class="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string; // The current search term
}>();

const emit = defineEmits(['update:modelValue']);

const handleInput = (event: Event) => {
  // Emit the updated value back to the parent component
  emit('update:modelValue', (event.target as HTMLInputElement).value);
};
</script>