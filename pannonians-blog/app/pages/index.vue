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
  max-width: 700px;
  margin: auto;
  padding: 20px;
}
.post-card {
  border: 1px solid #ccc;
  padding: 12px;
  margin-bottom: 20px;
  border-radius: 8px;
}
</style>
