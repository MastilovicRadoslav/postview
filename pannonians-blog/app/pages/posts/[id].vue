<template>
  <div>
    <FullPost
      v-if="post"
      :title="post.title"
      :body="post.body"
    />
    <div v-else class="loading">Loading...</div>
  </div>
</template>

<script setup>
import { usePostStore } from '@/stores/posts'
import { useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import FullPost from '@/components/FullPost.vue'

const route = useRoute()
const postStore = usePostStore()
const post = ref(null)

onMounted(async () => {
  if (!postStore.posts.length) {
    await postStore.fetchPosts()
  }

  post.value = postStore.posts.find(p => p.id === Number(route.params.id))

  if (!post.value) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${route.params.id}`)
    post.value = await res.json()
  }
})
</script>

<style scoped>
.loading {
  padding: 32px;
  text-align: center;
  font-size: 18px;
}
</style>
