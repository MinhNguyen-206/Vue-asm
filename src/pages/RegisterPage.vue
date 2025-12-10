<template>
  <div class="register-page">
    <div class="container">
      <div class="row justify-content-center align-items-center min-vh-100 py-5">
        <div class="col-md-10 col-lg-8">
          <div class="row shadow-lg rounded overflow-hidden bg-white">
            
            <div class="col-md-6 p-5">
              <div class="register-form">
                <h2 class="fw-bold mb-2">Đăng Ký</h2>
                <p class="text-muted mb-4">Tạo tài khoản mới</p>

                <div v-if="successMessage" class="alert alert-success d-flex align-items-center">
                  <i class="fa-solid fa-circle-check me-2"></i>
                  {{ successMessage }}
                </div>

                <div v-if="errorMessage" class="alert alert-danger d-flex align-items-center">
                  <i class="fa-solid fa-circle-exclamation me-2"></i>
                  {{ errorMessage }}
                </div>

                <form @submit.prevent="register">
                  <div class="mb-3">
                    <label class="form-label fw-bold">
                      <i class="fa-solid fa-user me-1"></i> Họ và tên
                    </label>
                    <input 
                      type="text" 
                      v-model="name" 
                      class="form-control" 
                      placeholder="Nhập tên của bạn"
                      required
                    >
                  </div>
                  
                  <div class="mb-3">
                    <label class="form-label fw-bold">
                      <i class="fa-solid fa-envelope me-1"></i> Email
                    </label>
                    <input 
                      type="email" 
                      v-model="email" 
                      class="form-control" 
                      placeholder="Nhập email"
                      required
                    >
                  </div>

                  <div class="mb-3">
                    <label class="form-label fw-bold">
                      <i class="fa-solid fa-lock me-1"></i> Mật khẩu (Tối thiểu 6 ký tự)
                    </label>
                    <input 
                      type="password" 
                      v-model="password" 
                      class="form-control" 
                      placeholder="Nhập mật khẩu"
                      required
                    >
                  </div>
                  
                  <div class="mb-4">
                    <label class="form-label fw-bold">
                      <i class="fa-solid fa-lock me-1"></i> Xác nhận mật khẩu
                    </label>
                    <input 
                      type="password" 
                      v-model="confirmPassword" 
                      class="form-control" 
                      placeholder="Nhập lại mật khẩu"
                      required
                    >
                  </div>
                  
                  <button 
                    type="submit" 
                    class="btn btn-success w-100 py-2 fw-bold"
                    :disabled="loading"
                  >
                    <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                    <i v-else class="fa-solid fa-user-plus me-2"></i> 
                    Đăng Ký
                  </button>
                </form>
              </div>
            </div>

            <div class="col-md-6 d-none d-md-block p-0">
              <div class="register-image d-flex align-items-center justify-content-center">
                <div class="text-center text-white p-4">
                  <i class="fa-solid fa-user-lock fa-5x mb-4"></i>
                  <h2 class="fw-bold">Tham gia ngay</h2>
                  <p class="lead">Để bắt đầu đóng góp và bình luận</p>
                  <p class="mt-4">Đã có tài khoản?</p>
                  <router-link to="/login" class="btn btn-outline-light btn-lg">
                    <i class="fa-solid fa-sign-in-alt"></i> Đăng nhập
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
import { getUserByEmail, registerUser } from "../data" // Import hàm user

const name = ref("")
const email = ref("")
const password = ref("")
const confirmPassword = ref("")
const successMessage = ref("")
const errorMessage = ref("")
const loading = ref(false)
const router = useRouter()

const register = async () => {
  errorMessage.value = ""
  if (password.value !== confirmPassword.value) {
    errorMessage.value = "Mật khẩu xác nhận không khớp"
    return
  }

  // password length
  if (password.value.length < 6) {
    errorMessage.value = "Mật khẩu phải có ít nhất 6 ký tự"
    return
  }

  loading.value = true

  try {
 
    const checkEmail = getUserByEmail(email.value)
    if (checkEmail) {
      errorMessage.value = "Email đã được sử dụng"
      loading.value = false
      return
    }

  
    registerUser({
      name: name.value,
      email: email.value,
      password: password.value
    })

    successMessage.value = "Đăng ký thành công! Đang chuyển đến trang đăng nhập..."
    
    setTimeout(() => {
      router.push("/login")
    }, 2000)
  } catch (err) {
    console.error("Lỗi đăng ký:", err)
    errorMessage.value = "Có lỗi xảy ra, vui lòng thử lại"
    loading.value = false
  }
}
</script>

<style scoped>
.register-page {

  background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
  min-height: 100vh;
}

.register-image {
  
  background: linear-gradient(135deg, rgba(44, 62, 80, 0.8) 0%, rgba(52, 152, 219, 0.8) 100%), 
              url('https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&w=800') center center / cover;
  min-height: 100%;
}
</style>