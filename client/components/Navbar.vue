<!-- client/components/Navbar.vue -->
<template>
  <nav class="bg-gray-800 p-4">
    <div class="container mx-auto flex justify-between items-center">
      <NuxtLink to="/" class="text-white text-2xl font-bold">
        E-commerce Catalog
      </NuxtLink>
      <div class="space-x-4">
        <!-- Add other navigation links here later if needed -->
        <!-- <NuxtLink to="/about" class="text-gray-300 hover:text-white">About</NuxtLink> -->
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
// No script logic needed for this simple Navbar
</script>

<style scoped>
/* Scoped styles for Navbar if needed, but Tailwind usually suffices */
</style>