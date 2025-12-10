<template>
   <!-- HEADER -->
  <header class="navbar navbar-expand-lg navbar-dark bg-dark py-3 shadow-sm sticky-top">
    <div class="container">
      <!-- LOGO BRAND -->
      <router-link to="/" class="navbar-brand d-flex align-items-center gap-2 text-decoration-none">
        <i class="fa-solid fa-newspaper fa-2x text-warning"></i>
        <div>
          <h3 class="m-0 text-white fw-bold">News Blog</h3>
          <small class="text-light opacity-75">Tin tức 24/7</small>
        </div>
      </router-link>

      <!-- MOBILE TOGGLE BUTTON -->
      <button 
        class="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarNav"
        aria-controls="navbarNav" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- NAVIGATION MENU -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav mx-auto">
          <li class="nav-item">
            <router-link 
              to="/" 
              class="nav-link d-flex align-items-center gap-1"
              :class="{ 'active text-warning fw-bold': $route.path === '/' }"
            >
              <i class="fa-solid fa-house"></i>
              Trang chủ
            </router-link>
          </li>
          <li class="nav-item">
            <router-link 
              to="/news" 
              class="nav-link d-flex align-items-center gap-1"
              :class="{ 'active text-warning fw-bold': $route.path === '/news' }"
            >
              <i class="fa-solid fa-newspaper"></i>
              Tin mới
            </router-link>
          </li>
          <li class="nav-item">
            <router-link 
              to="/categories" 
              class="nav-link d-flex align-items-center gap-1"
              :class="{ 'active text-warning fw-bold': $route.path === '/categories' }"
            >
              <i class="fa-solid fa-tags"></i>
              Danh mục
            </router-link>
          </li>
          <li class="nav-item">
            <router-link 
              to="/about" 
              class="nav-link d-flex align-items-center gap-1"
              :class="{ 'active text-warning fw-bold': $route.path === '/about' }"
            >
              <i class="fa-solid fa-circle-info"></i>
              Giới thiệu
            </router-link>
          </li>
          <li class="nav-item">
            <router-link 
              to="/contact" 
              class="nav-link d-flex align-items-center gap-1"
              :class="{ 'active text-warning fw-bold': $route.path === '/contact' }"
            >
              <i class="fa-solid fa-address-book"></i>
              Liên hệ
            </router-link>
          </li>
        </ul>

        <!-- USER SECTION -->
        <div class="d-flex flex-column flex-lg-row align-items-center gap-3">
          <!-- SEARCH BAR -->
          <div class="position-relative">
            <input 
              type="text" 
              class="form-control form-control-sm bg-dark text-white border-secondary" 
              placeholder="Tìm kiếm tin tức..."
              style="min-width: 200px;"
            >
            <i class="fa-solid fa-search position-absolute end-0 top-50 translate-middle-y me-2 text-secondary"></i>
          </div>

          <!-- PROFILE & AUTH -->
          <div class="d-flex align-items-center gap-2">
            <router-link 
              to="/profile" 
              class="btn btn-outline-light btn-sm d-flex align-items-center gap-1"
              :class="{ 'active': $route.path === '/profile' }"
            >
              <i class="fa-solid fa-user"></i>
              <span class="d-none d-md-inline">Tài khoản</span>
            </router-link>

            <div class="vr d-none d-lg-block text-secondary"></div>

            <router-link to="/login" class="btn btn-outline-light btn-sm">
              <i class="fa-solid fa-right-to-bracket me-1"></i>
              Đăng nhập
            </router-link>

            <router-link to="/register" class="btn btn-warning btn-sm fw-bold text-dark">
              <i class="fa-solid fa-user-plus me-1"></i>
              Đăng ký
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </header>

  <router-view />

  <!-- FOOTER -->
  <footer class="bg-dark text-white text-center py-3 mt-5">
    <small>© 2025 News Blog — All rights reserved</small>
  </footer>
</template>
