<!-- app/components/PostCard.vue -->
<template>
  <div class="post-card">
    <h2>{{ title }}</h2>
    <p>
      {{ body.slice(0, 30) }}...
      <NuxtLink :to="`/posts/${id}`" class="read-more-link">read more</NuxtLink>
    </p>
  </div>
</template>

<script setup>
defineProps({
  id: Number,
  title: String,
  body: String
})
</script>

<style scoped>
.post-card {
  background-color: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease;
}

.post-card:hover {
  transform: scale(1.01);
}

.post-card h2 {
  margin-bottom: 8px;
  color: #2c3e50;
}

.post-card p {
  color: #666;
}

a {
  color: #0070f3;
  text-decoration: none;
  font-weight: bold;
}

a:hover {
  text-decoration: underline;
}

.read-more-link {
  display: inline-block;
  margin-top: 24px;
  color: #0070f3;
  text-decoration: none;
}

.read-more-link:hover {
  text-decoration: underline;
}

</style>
