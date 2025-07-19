<template>
  <div class="container" v-if="post">
    <h1>{{ post.title }}</h1>
    <p>{{ post.body }}</p>

    <NuxtLink to="/">← Back to home</NuxtLink>
  </div>

  <div v-else class="container">
    <p>Loading...</p>
  </div>
</template>

<script setup>
import { usePostStore } from '@/stores/posts'
import { useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'

const route = useRoute()
const postStore = usePostStore()
const post = ref(null)

onMounted(async () => {
  // Ako store već ima postove
  if (!postStore.posts.length) {
    await postStore.fetchPosts()
  }

  post.value = postStore.posts.find(p => p.id === Number(route.params.id))

  // Ako ni tada ne postoji, fallback fetch
  if (!post.value) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${route.params.id}`)
    post.value = await res.json()
  }
})
</script>

<style scoped>
.container {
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

a {
  display: inline-block;
  margin-top: 24px;
  color: #0070f3;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
