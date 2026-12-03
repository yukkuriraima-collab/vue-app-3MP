<script setup lang="ts">
defineProps<{
  title: string
  image: string
}>()
</script>

<style scoped>
div {
  border: 1px solid #ccc;
  padding: 10px;
  margin: 10px;
}

img {
  width: 100px;
  height: 100px;
}
</style>

<template>
  <div>
    <img :src="image" :alt="title" />
    <div>{{ title }}</div>
  </div>
</template>
