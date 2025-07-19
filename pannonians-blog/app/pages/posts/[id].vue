<template>
  <div class="container">
    <h1>{{ post.title }}</h1>
    <p>{{ post.body }}</p>

    <NuxtLink to="/">← Back to home</NuxtLink>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const post = ref({})

onMounted(async () => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${route.params.id}`)
  post.value = await res.json()
})
</script>

<style scoped>
.container {
  max-width: 700px;
  margin: auto;
  padding: 20px;
}
</style>
