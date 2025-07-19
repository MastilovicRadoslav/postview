<!-- app/components/FullPost.vue -->
<template>
  <div class="full-post">
    <h1>{{ title }}</h1>
    <p>{{ body }}</p>
    <NuxtLink to="/" class="back-link">← Back to home</NuxtLink>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  body: String
})
</script>

<style scoped>
.full-post {
  max-width: 800px;
  margin: 0 auto;
  padding: 32px 16px;
  font-family: 'Segoe UI', sans-serif;
  background-color: white;
}

h1 {
  font-size: 2rem;
  margin-bottom: 16px;
  color: #2c3e50;
}

p {
  color: #444;
  font-size: 1.1rem;
  line-height: 1.6;
}

.back-link {
  display: inline-block;
  margin-top: 24px;
  color: #0070f3;
  text-decoration: none;
}

.back-link:hover {
  text-decoration: underline;
}
</style>
