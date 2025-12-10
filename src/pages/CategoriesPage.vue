<template>
  <div>
    <section class="bg-info py-4 mb-4">
      <div class="container">
        <h2 class="fw-bold text-white">
          <i class="fa-solid fa-tags"></i> Danh Mục Tin Tức
        </h2>
        <p class="text-white mb-0">Khám phá tin tức theo từng chủ đề</p>
      </div>
    </section>

    <div class="container my-4">
      <div class="row g-4">
        <div v-for="cat in categories" :key="cat.name" class="col-md-4 col-lg-3">
          <div 
            class="category-card text-center p-4 rounded shadow-sm cursor-pointer"
            :style="{ backgroundColor: cat.color }"
            @click="filterByCategory(cat.name)"
          >
            <i :class="cat.icon + ' fa-3x text-white mb-3'"></i>
            <h5 class="text-white fw-bold">{{ cat.name }}</h5>
            <p class="text-white-50 mb-0">{{ cat.count }} bài viết</p>
          </div>
        </div>
      </div>

      <div v-if="selectedCategory" class="mt-5">
        <h3 class="mb-4">
          <i class="fa-solid fa-filter"></i> Tin tức: {{ selectedCategory }}
        </h3>
        
        <div v-if="filteredPosts.length === 0" class="alert alert-info text-center">
            Chưa có bài viết nào thuộc danh mục **{{ selectedCategory }}** được duyệt.
        </div>

        <div v-else class="row g-4">
          <div v-for="post in filteredPosts" :key="post.id" class="col-md-4">
            <div class="card shadow-sm h-100 border-0">
              <img 
                :src="post.image" 
                class="card-img-top" 
                style="height: 200px; object-fit: cover;"
                :alt="post.title"
              />
              <div class="card-body d-flex flex-column">
                <h5 class="card-title fw-bold">{{ post.title.substring(0, 70) }}...</h5>
                <p class="card-text text-muted flex-grow-1">
                  {{ post.content.substring(0, 100) }}...
                </p>
                <div class="d-flex justify-content-between align-items-center mt-auto pt-2 border-top">
                  <small class="text-muted">
                    <i class="fa-solid fa-calendar"></i> {{ post.createdAt }}
                  </small>
                  <router-link :to="'/post/' + post.id" class="btn btn-sm btn-primary">
                    Đọc thêm <i class="fa-solid fa-angle-right"></i>
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { getAllApprovedPosts } from "../data" // ⬅️ SỬA: Thay thế logic lấy dữ liệu

const posts = ref([])
const selectedCategory = ref(null)

const categories = computed(() => {
  const catList = [
    { name: "Thời tiết", icon: "fa-solid fa-cloud-sun", color: "#3498db", count: 0 },
    { name: "Xã hội", icon: "fa-solid fa-users", color: "#e74c3c", count: 0 },
    { name: "Giáo dục", icon: "fa-solid fa-graduation-cap", color: "#9b59b6", count: 0 },
    { name: "Công nghệ", icon: "fa-solid fa-laptop-code", color: "#1abc9c", count: 0 },
    { name: "Thể thao", icon: "fa-solid fa-futbol", color: "#f39c12", count: 0 },
    { name: "Kinh tế", icon: "fa-solid fa-chart-line", color: "#16a085", count: 0 }
  ]

  // Đếm số bài viết cho mỗi danh mục (dựa trên posts đã được lọc)
  catList.forEach(cat => {
    cat.count = posts.value.filter(p => p.category === cat.name).length
  })

  return catList
})

const filteredPosts = computed(() => {
  if (!selectedCategory.value) return []
  return posts.value.filter(p => p.category === selectedCategory.value)
})

const filterByCategory = (category) => {
  selectedCategory.value = category
}

// THÊM: Hàm lấy dữ liệu bài viết đã được duyệt
const fetchPosts = () => {
  posts.value = getAllApprovedPosts()
}


onMounted(() => {
  fetchPosts()
})
</script>

<style scoped>
.category-card {
  transition: transform 0.3s, box-shadow 0.3s;
  color: #fff !important;
  cursor: pointer;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2) !important;
}

.card:hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
  transition: all 0.3s;
}
</style>