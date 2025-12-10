<template>
  <div>
    <section class="bg-success py-5 text-white">
      <div class="container text-center">
        <h1 class="fw-bold">
          <i class="fa-solid fa-circle-info"></i> Giới Thiệu Về Chúng Tôi
        </h1>
        <p class="lead">Nguồn tin tức đáng tin cậy cho bạn</p>
      </div>
    </section>

    <div class="container my-5">
      <div class="row align-items-center mb-5">
        <div class="col-md-6">
          <img 
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800" 
            class="img-fluid rounded shadow"
            alt="About us"
          />
        </div>
        <div class="col-md-6">
          <h2 class="fw-bold mb-3">📰 Về News Blog</h2>
          <p class="text-muted">
            News Blog là nền tảng tin tức trực tuyến hàng đầu Việt Nam, cung cấp thông tin chính xác, 
            nhanh chóng và đa chiều về các lĩnh vực: thời sự, kinh tế, công nghệ, thể thao, giải trí...
          </p>
          <p class="text-muted">
            Với đội ngũ phóng viên, biên tập viên chuyên nghiệp và tận tâm, chúng tôi cam kết mang đến 
            cho độc giả những trải nghiệm đọc tin tốt nhất và đáng tin cậy nhất.
          </p>
          <router-link to="/contact" class="btn btn-success fw-bold">
            <i class="fa-solid fa-envelope me-2"></i> Liên Hệ
          </router-link>
        </div>
      </div>

      <div class="row text-center bg-light p-5 rounded mb-5">
        <div class="col-md-3">
          <h2 class="fw-bold text-primary">5+</h2>
          <p class="text-muted">Năm Hoạt Động</p>
        </div>
        <div class="col-md-3">
          <h2 class="fw-bold text-success">10M+</h2>
          <p class="text-muted">Độc Giả</p>
        </div>
        <div class="col-md-3">
          <h2 class="fw-bold text-warning">50K+</h2>
          <p class="text-muted">Bài Viết</p>
        </div>
        <div class="col-md-3">
          <h2 class="fw-bold text-danger">100+</h2>
          <p class="text-muted">Nhà Báo</p>
        </div>
      </div>

      

      <div class="row">
        <div v-for="member in team" :key="member.name" class="col-md-3 mb-4">
          <div class="card border-0 shadow-sm text-center h-100">
            <div class="team-avatar-icon rounded-circle mx-auto mt-3 d-flex align-items-center justify-content-center">
              <i class="fa-solid fa-user fa-3x text-primary"></i>
            </div>
            
            <div class="card-body">
              <h5 class="card-title fw-bold">{{ member.name }}</h5>
              <p class="text-primary mb-1 fw-bold">{{ member.role }}</p>
              <p class="card-text text-muted small">{{ member.bio }}</p>
              <div class="d-flex justify-content-center gap-3 mt-3">
                <a :href="member.linkedin" target="_blank" class="text-primary"><i class="fa-brands fa-linkedin fa-lg"></i></a>
                <a :href="member.twitter" target="_blank" class="text-info"><i class="fa-brands fa-twitter fa-lg"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"


</script>

<style scoped>
/* THAY ĐỔI: CSS cho icon avatar trong phần đội ngũ */
.team-avatar-icon {
  width: 120px;
  height: 120px;
  background-color: #e9ecef; /* Màu nền nhẹ */
  border: 4px solid #fff; /* Viền trắng */
}

/* KHOẢNG CÁCH DỌC */
.card-img-top {
  margin-bottom: 10px;
}
</style>