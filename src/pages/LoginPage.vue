<template>
  <div class="login-page">
    <div class="container">
      <div class="row justify-content-center align-items-center min-vh-100">
        <div class="col-md-10 col-lg-8">
          <div class="row shadow-lg rounded overflow-hidden bg-white">
            
            <div class="col-md-6 d-none d-md-block p-0">
              <div class="login-image d-flex align-items-center justify-content-center">
                <div class="text-center text-white p-4">
                  <i class="fa-solid fa-newspaper fa-5x mb-4"></i>
                  <h2 class="fw-bold">News Blog</h2>
                  <p class="lead">Tin tức cập nhật 24/7</p>
                  <p class="mt-4">Chưa có tài khoản?</p>
                  <router-link to="/register" class="btn btn-outline-light btn-lg">
                    <i class="fa-solid fa-user-plus"></i> Đăng ký ngay
                  </router-link>
                </div>
              </div>
            </div>

            <div class="col-md-6 p-5">
              <div class="login-form">
                <h2 class="fw-bold mb-2">Đăng Nhập</h2>
                <p class="text-muted mb-4">Chào mừng bạn trở lại</p>

                <div v-if="errorMessage" class="alert alert-danger d-flex align-items-center">
                  <i class="fa-solid fa-circle-exclamation me-2"></i>
                  {{ errorMessage }}
                </div>

                <form @submit.prevent="login">
                  <div class="mb-3">
                    <label class="form-label fw-bold">Email</label>
                    <input 
                      type="email" 
                      v-model="email" 
                      class="form-control" 
                      placeholder="Nhập email của bạn"
                      required
                    >
                  </div>

                  <div class="mb-4">
                    <label class="form-label fw-bold">Mật khẩu</label>
                    <input 
                      type="password" 
                      v-model="password" 
                      class="form-control" 
                      placeholder="Nhập mật khẩu"
                      required
                    >
                  </div>
                  
                  <button 
                    type="submit" 
                    class="btn btn-primary w-100 py-2 fw-bold"
                    :disabled="loading"
                  >
                    <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                    <i v-else class="fa-solid fa-sign-in-alt me-2"></i> 
                    Đăng Nhập
                  </button>
                </form>

                <div class="text-center mt-3 d-md-none">
                   <router-link to="/register" class="text-primary small">
                    Chưa có tài khoản? Đăng ký ngay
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
import { ref } from "vue"
import { useRouter } from "vue-router"
import { getUserByEmail } from "../data" // Import hàm tìm kiếm user

const email = ref("")
const password = ref("")
const errorMessage = ref("")
const loading = ref(false)
const router = useRouter()

const login = async () => {
  errorMessage.value = ""
  loading.value = true

  try {
    // SỬA: Dùng getUserByEmail từ data.js
    const user = getUserByEmail(email.value)
    
    if (!user) {
      errorMessage.value = "Email không tồn tại trong hệ thống"
      loading.value = false
      return
    }

    if (user.password !== password.value) {
      errorMessage.value = "Mật khẩu không chính xác"
      loading.value = false
      return
    }

    localStorage.setItem("user", JSON.stringify(user))
    
    // Chuyển trang
    setTimeout(() => {
      router.push("/")
    }, 500)
  } catch (err) {
    console.error("Lỗi đăng nhập:", err)
    errorMessage.value = "Có lỗi xảy ra, vui lòng thử lại"
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  /* MÀU MỚI: Xanh Bạc Hà Dịu Mát (Light Mint/Teal) */
  background: linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%);
  min-height: 100vh;
}

.login-image {
  /* MÀU MỚI: Overlay Xanh Bạc Hà Dịu Mát */
  background: linear-gradient(135deg, rgba(77, 182, 172, 0.8) 0%, rgba(38, 166, 154, 0.8) 100%), 
              url('https://images.unsplash.com/photo-1495020689067-958869b007fa?auto=format&fit=crop&w=800') center center / cover;
  min-height: 100%;
}
</style>