<!-- client/components/Footer.vue -->
<template>
  <footer class="bg-gray-800 text-white p-4 mt-8">
    <div class="container mx-auto text-center text-gray-400">
      <p>&copy; {{ new Date().getFullYear() }} E-commerce Catalog. All rights reserved.</p>
      <p class="text-sm mt-1">Built with Nuxt 3, Node.js, and MongoDB</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
// No script logic needed for this simple Footer
</script>

<style scoped>
/* Add any custom styles here if Tailwind alone isn't enough */
</style>