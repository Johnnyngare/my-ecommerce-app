<!-- client/app.vue -->
<template>
  <div class="flex flex-col min-h-screen">
    <!-- Global Navigation Bar -->
    <Navbar />

    <!-- Main Content Area: NuxtPage will render our actual pages here -->
    <main class="flex-grow bg-gray-100">
      <NuxtPage />
    </main>

    <!-- Global Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
// You can add global metadata here.
// For example, to set the page title and description dynamically.
useHead({
  titleTemplate: '%s - E-commerce Catalog', // Adds " - E-commerce Catalog" to all page titles
  meta: [
    { name: 'description', content: 'Explore our wide range of products!' }
  ],
});
</script>

<style>
/* General body styles, usually handled by Tailwind's base */
body {
  font-family: 'Inter', sans-serif; /* Example font, Nuxt Fonts module is great for this */
  @apply text-gray-800; /* Apply default text color with Tailwind */
}
</style>