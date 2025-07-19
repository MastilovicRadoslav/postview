<template>
  <div class="container">
    <h1>Latest Posts</h1>
    <PostCard
      v-for="post in posts"
      :key="post.id"
      :id="post.id"
      :title="post.title"
      :body="post.body"
    />
  </div>
</template>

<script setup>
import { usePostStore } from '@/stores/posts'
import PostCard from '@/components/PostCard.vue'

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
</style>
