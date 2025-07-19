// stores/posts.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePostStore = defineStore('posts', () => {
  const posts = ref([])

  const fetchPosts = async () => {
    if (posts.value.length) return // Fetch only once
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=20')
    posts.value = await res.json()
  }

  return { posts, fetchPosts }
})
