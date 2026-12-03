<script setup lang="ts">
import Post from './components/post.vue'
import { ref, onMounted } from 'vue'

const posts = ref<{ id: number; title: string; url: string }[]>([])

onMounted(async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/photos')
  const data = await res.json()
  posts.value = data
})
</script>

<template>
  <div>
    <h1>Posts</h1>
    <div v-for="post in posts" :key="post.id">
      <Post :title="post.title" :image="post.url" />
    </div>
  </div>
</template>
