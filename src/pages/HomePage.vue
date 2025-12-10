<template>
  <div class="homepage">
    <section class="hero-banner">
      <div class="hero-overlay"></div>
      <div class="container position-relative">
        <div class="row align-items-center" style="min-height: 500px;">
          <div class="col-lg-8 text-white">
            <h1 class="display-3 fw-bold mb-4 animate-fade-in">
              Tin Tức Mỗi Ngày 📰
            </h1>
            <p class="lead mb-4 animate-fade-in-delay">
              Cập nhật nhanh – Chính xác – Đa chiều | Nguồn tin đáng tin cậy cho bạn
            </p>
            <div class="d-flex gap-3 animate-fade-in-delay-2">
              <a href="#featured" class="btn btn-warning btn-lg px-4 shadow">
                <i class="fa-solid fa-fire me-2"></i> Tin Nổi Bật
              </a>
              <a href="#latest" class="btn btn-outline-light btn-lg px-4">
                <i class="fa-solid fa-newspaper me-2"></i> Tin Mới Nhất
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-4 bg-light border-bottom">
      <div class="container">
        <div class="d-flex flex-wrap gap-2 justify-content-center">
          <span 
            v-for="cat in categories" 
            :key="cat.name"
            class="badge rounded-pill category-badge shadow-sm"
            :style="{ backgroundColor: cat.color, color: '#fff' }"
          >
            <i :class="cat.icon + ' me-1'"></i> {{ cat.name }} ({{ cat.count }})
          </span>
        </div>
      </div>
    </section>

    <section id="featured" class="py-5">
      <div class="container">
        <h2 class="fw-bold mb-4 border-bottom pb-2">🔥 Tin Nổi Bật</h2>
        
        <div v-if="loading" class="text-center">
          <i class="fas fa-spinner fa-spin fa-3x text-warning"></i>
          <p class="mt-2 text-muted">Đang tải tin tức nổi bật...</p>
        </div>

        <div v-else-if="featuredPost" class="card featured-card shadow-lg border-0">
          <router-link :to="'/post/' + featuredPost.id" class="text-decoration-none text-dark">
            <div class="row g-0">
              <div class="col-md-6">
                <div class="position-relative">
                  <img 
                    :src="featuredPost.image" 
                    class="img-fluid featured-img w-100" 
                    :alt="featuredPost.title"
                  >
                  <span 
                    class="badge text-white position-absolute top-0 start-0 m-3 fw-bold"
                    :style="{ backgroundColor: getCategoryColor(featuredPost.category) }"
                  >
                    <i :class="getCategoryIcon(featuredPost.category) + ' me-1'"></i>
                    {{ featuredPost.category }}
                  </span>
                </div>
              </div>
              <div class="col-md-6 d-flex align-items-center">
                <div class="card-body p-4 p-lg-5">
                  <h6 class="text-uppercase text-warning fw-bold mb-2">ĐẶC SẮC</h6>
                  <h3 class="card-title fw-bold mb-3">{{ featuredPost.title }}</h3>
                  <p class="card-text text-muted">{{ featuredPost.content.substring(0, 200) }}...</p>
                  <p class="card-text">
                    <small class="text-muted me-3">
                      <i class="fa-solid fa-user me-1"></i> {{ featuredPost.authorName }}
                    </small>
                    <small class="text-muted">
                      <i class="fa-solid fa-calendar me-1"></i> {{ featuredPost.createdAt }}
                    </small>
                  </p>
                  <span class="btn btn-warning mt-3 fw-bold">
                    Đọc toàn bộ <i class="fa-solid fa-arrow-right ms-1"></i>
                  </span>
                </div>
              </div>
            </div>
          </router-link>
        </div>
        <div v-else class="text-center text-secondary">
          Chưa có tin tức nổi bật.
        </div>
      </div>
    </section>

    <section id="latest" class="py-5 bg-light">
      <div class="container">
        <h2 class="fw-bold mb-4 border-bottom pb-2">📰 Tin Mới Nhất</h2>
        
        <div v-if="loading" class="text-center">
          <i class="fas fa-spinner fa-spin fa-3x text-primary"></i>
          <p class="mt-2 text-muted">Đang tải tin tức...</p>
        </div>
        
        <div v-else-if="latestPosts.length === 0" class="text-center text-secondary">
          Chưa có tin tức mới.
        </div>

        <div v-else class="row g-4">
          <div v-for="post in latestPosts" :key="post.id" class="col-md-4">
            <div class="card post-card h-100 shadow-sm border-0">
              <router-link :to="'/post/' + post.id" class="text-decoration-none text-dark">
                <div class="position-relative">
                  <img 
                    :src="post.image" 
                    class="card-img-top" 
                    style="height: 200px; object-fit: cover;"
                    :alt="post.title"
                  />
                  <span 
                    class="badge text-white position-absolute top-0 start-0 m-2 fw-bold"
                    :style="{ backgroundColor: getCategoryColor(post.category) }"
                  >
                    {{ post.category }}
                  </span>
                </div>
                <div class="card-body d-flex flex-column">
                  <h5 class="card-title fw-bold">{{ post.title.substring(0, 70) }}...</h5>
                  <p class="card-text text-muted flex-grow-1">
                    {{ post.content.substring(0, 100) }}...
                  </p>
                  <div class="d-flex justify-content-between align-items-center mt-auto pt-2 border-top">
                    <small class="text-muted">
                      <i class="fa-solid fa-calendar"></i> {{ post.createdAt }}
                    </small>
                    <small class="text-primary fw-bold">
                      Đọc thêm <i class="fa-solid fa-angle-right"></i>
                    </small>
                  </div>
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { getAllApprovedPosts } from "../data" 

const posts = ref([])
const loading = ref(true)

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

const getCategoryIcon = (categoryName) => {
  const cat = categoryData.find(c => c.name === categoryName)
  return cat ? cat.icon : 'fa-solid fa-circle-info'
}

const categories = computed(() => {
  const catList = categoryData.map(cat => ({
    ...cat,
    count: posts.value.filter(p => p.category === cat.name).length
  }))
  return catList.filter(cat => cat.count > 0)
})

const featuredPost = computed(() => {
  const featured = posts.value.find(p => p.isFeatured === true)
  if (featured) return featured
  return posts.value.length > 0 ? posts.value[0] : null
})

const latestPosts = computed(() => {
  if (!featuredPost.value) return posts.value.slice(0, 3)
  
  return posts.value
    .filter(p => p.id !== featuredPost.value.id)
    .slice(0, 3)
})

const fetchPosts = () => { 
  try {
    loading.value = true
    posts.value = getAllApprovedPosts() 
  } catch (err) {
    console.error("Lỗi khi tải bài viết:", err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchPosts()
})
</script>

<style scoped>
/* HERO BANNER */
.hero-banner {
  background: url('https://images.unsplash.com/photo-1572949646944-e22d3b25e17e?auto=format&fit=crop&w=1600') center center / cover;
  position: relative;
  padding: 80px 0;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5); /* Overlay tối */
}

/* ANIMATIONS */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.8s ease-out;
}

.animate-fade-in-delay {
  animation: fadeIn 0.8s ease-out 0.2s backwards;
}

.animate-fade-in-delay-2 {
  animation: fadeIn 0.8s ease-out 0.4s backwards;
}

/* CATEGORY BADGES */
.category-badge {
  font-size: 0.9rem;
  padding: 8px 16px;
  cursor: pointer;
  transition: all 0.3s;
}

.category-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

/* FEATURED CARD */
.featured-card {
  transition: transform 0.3s;
  overflow: hidden;
}

.featured-card:hover {
  transform: translateY(-5px);
}

.featured-img {
  height: 400px;
  object-fit: cover;
  transition: transform 0.5s;
}

.featured-card:hover .featured-img {
  transform: scale(1.05);
}

/* POST CARDS */
.post-card {
  transition: all 0.3s;
  overflow: hidden;
}

.post-card:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
  transform: translateY(-3px);
}
</style>