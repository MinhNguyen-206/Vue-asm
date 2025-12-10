<script setup>
import axios from "axios"
import { ref, onMounted } from "vue"

const posts = ref([])

const loadPosts = async () => {
  const res = await axios.get("http://localhost:3000/posts")
  posts.value = res.data
}

onMounted(loadPosts)
</script>

<template>
  <div>
    <h2 class="mb-3">Danh sách bài viết</h2>

    <div v-if="posts.length === 0">Chưa có bài viết nào.</div>

    <div v-for="p in posts" :key="p.id" class="card p-3 mb-3 shadow-sm">
      <h4>{{ p.title }}</h4>
      <p class="text-muted">
        {{ p.content.length > 120 ? p.content.substring(0, 120) + '...' : p.content }}
      </p>

      <router-link :to="'/post/' + p.id" class="btn btn-primary btn-sm">
        Xem chi tiết
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.card {
  border-radius: 12px;
}
</style>
