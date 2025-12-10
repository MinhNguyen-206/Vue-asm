<template>
  <div>
    <section class="bg-warning py-4 mb-4">
      <div class="container">
        <h2 class="fw-bold text-dark">
          <i class="fa-solid fa-newspaper"></i> Tin Mới Nhất
        </h2>
        <p class="text-dark mb-0">Cập nhật tin tức mới nhất trong ngày</p>
      </div>
    </section>

    <div class="container my-4">
      <div v-if="loading" class="text-center">
        <i class="fas fa-spinner fa-spin fa-3x text-primary"></i>
        <p class="mt-2">Đang tải tin tức...</p>
      </div>

      <div v-else-if="posts.length === 0" class="text-center text-secondary">
        Chưa có tin tức mới.
      </div>

      <div v-else class="row">
        <div v-for="post in posts" :key="post.id" class="col-md-6 col-lg-4 mb-4">
          <div class="card shadow-sm h-100 border-0">
            <img 
              :src="post.image" 
              class="card-img-top" 
              style="height: 200px; object-fit: cover;"
              :alt="post.title"
            />
            <span class="badge bg-primary text-white position-absolute top-0 start-0 m-2 fw-bold">
              {{ post.category }}
            </span>
            <div class="card-body d-flex flex-column">
              <h5 class="card-title fw-bold">{{ post.title }}</h5>
              <p class="card-text text-muted flex-grow-1">
                {{ post.content.substring(0, 100) }}...
              </p>
              <div class="d-flex justify-content-between align-items-center mt-auto">
                <small class="text-muted">
                  <i class="fa-solid fa-calendar"></i> {{ post.createdAt }}
                </small>
                <router-link :to="'/post/' + post.id" class="btn btn-sm btn-primary">
                  Đọc thêm <i class="fa-solid fa-arrow-right"></i>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { getAllApprovedPosts } from "../data" // ⬅️ SỬA: Thay thế axios

const posts = ref([])
const loading = ref(true)

onMounted(() => { 
  try {
    // SỬA: Dùng hàm đã lọc trạng thái approved
    posts.value = getAllApprovedPosts() 
  } catch (err) {
    console.error("Lỗi khi tải bài viết:", err)
  } finally {
    loading.value = false
  }
})

// Hàm lấy màu và icon cho Category (Tạo để giúp hiển thị)
const categoryData = [
  { name: "Thời tiết", icon: "fa-solid fa-cloud-sun", color: "#3498db" },
  { name: "Xã hội", icon: "fa-solid fa-users", color: "#e74c3c" },
  { name: "Giáo dục", icon: "fa-solid fa-graduation-cap", color: "#9b59b6" },
  { name: "Công nghệ", icon: "fa-solid fa-laptop-code", color: "#1abc9c" },
  { name: "Thể thao", icon: "fa-solid fa-futbol", color: "#f39c12" },
  { name: "Kinh tế", icon: "fa-solid fa-chart-line", color: "#16a085" }
]

const getCategoryColor = (categoryName) => {
  const cat = categoryData.find(c => c.name === categoryName)
  return cat ? cat.color : '#6c757d'
}
</script>

<style scoped>
.card:hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
  transition: all 0.3s;
}
</style>