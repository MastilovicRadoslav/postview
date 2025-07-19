<!-- pages/index.vue -->
<template>
  <div class="container">
    <h1>Latest Posts</h1>
    <div v-for="post in posts" :key="post.id" class="post-card">
      <h2>{{ post.title }}</h2>
      <p>
        {{ post.body.slice(0, 30) }}...
        <NuxtLink :to="`/posts/${post.id}`">read more</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
const postStore = usePostStore()
await postStore.fetchPosts()
const posts = postStore.posts
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 32px 16px;
  font-family: 'Segoe UI', sans-serif;
  background-color: #f9f9f9;
}

h1 {
  font-size: 2.2rem;
  margin-bottom: 24px;
  text-align: center;
  color: #333;
}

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
</style>

