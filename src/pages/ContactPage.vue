<template>
  <div>
    <section class="bg-primary py-5 text-white">
      <div class="container text-center">
        <h1 class="fw-bold">
          <i class="fa-solid fa-address-book"></i> Liên Hệ Với Chúng Tôi
        </h1>
        <p class="lead">Chúng tôi luôn sẵn sàng lắng nghe bạn</p>
      </div>
    </section>

    <div class="container my-5">
      <div class="row">
        <div class="col-md-5 mb-4">
          <h3 class="fw-bold mb-4">📍 Thông Tin Liên Hệ</h3>
          
          <div class="contact-item mb-4">
            <div class="d-flex align-items-start">
              <i class="fa-solid fa-location-dot fa-2x text-danger me-3"></i>
              <div>
                <h5 class="fw-bold">Địa Chỉ</h5>
                <p class="text-muted">123 Nguyễn Huệ, Quận 1, TP.HCM, Việt Nam</p>
              </div>
            </div>
          </div>

          <div class="contact-item mb-4">
            <div class="d-flex align-items-start">
              <i class="fa-solid fa-phone fa-2x text-success me-3"></i>
              <div>
                <h5 class="fw-bold">Điện Thoại</h5>
                <p class="text-muted">(+84) 901 234 567</p>
              </div>
            </div>
          </div>

          <div class="contact-item mb-4">
            <div class="d-flex align-items-start">
              <i class="fa-solid fa-envelope fa-2x text-warning me-3"></i>
              <div>
                <h5 class="fw-bold">Email</h5>
                <p class="text-muted">contact@newsblog.vn</p>
              </div>
            </div>
          </div>

          <div class="contact-item mb-4">
            <div class="d-flex align-items-start">
              <i class="fa-solid fa-clock fa-2x text-info me-3"></i>
              <div>
                <h5 class="fw-bold">Giờ Làm Việc</h5>
                <p class="text-muted">Thứ Hai - Thứ Sáu: 8:00 - 17:00</p>
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-7 mb-4">
          <div class="card shadow-lg p-4">
            <h3 class="fw-bold mb-4">✉️ Gửi Tin Nhắn Cho Chúng Tôi</h3>
            
            <div v-if="successMessage" class="alert alert-success text-center">
              {{ successMessage }}
            </div>

            <form @submit.prevent="sendMessage">
              <div class="mb-3">
                <label class="form-label fw-bold">Họ và Tên *</label>
                <input 
                  v-model="form.name" 
                  type="text" 
                  class="form-control" 
                  placeholder="Nhập họ và tên..."
                  required
                >
              </div>
              <div class="mb-3">
                <label class="form-label fw-bold">Email *</label>
                <input 
                  v-model="form.email" 
                  type="email" 
                  class="form-control" 
                  placeholder="Nhập email..."
                  required
                >
              </div>
              <div class="mb-3">
                <label class="form-label fw-bold">Số Điện Thoại</label>
                <input 
                  v-model="form.phone" 
                  type="tel" 
                  class="form-control" 
                  placeholder="Nhập số điện thoại..."
                >
              </div>
              <div class="mb-3">
                <label class="form-label fw-bold">Chủ Đề *</label>
                <input 
                  v-model="form.subject" 
                  type="text" 
                  class="form-control" 
                  placeholder="Nhập chủ đề..."
                  required
                >
              </div>
              <div class="mb-4">
                <label class="form-label fw-bold">Nội Dung *</label>
                <textarea 
                  v-model="form.message" 
                  class="form-control" 
                  rows="5" 
                  placeholder="Nhập nội dung tin nhắn..."
                  required
                ></textarea>
              </div>

              <button type="submit" class="btn btn-primary w-100 py-2 fw-bold">
                <i class="fa-solid fa-paper-plane"></i> Gửi Tin Nhắn
              </button>
            </form>
          </div>
        </div>
      </div>

      <div class="row mt-5">
        <div class="col-12">
          <h3 class="fw-bold mb-3">🗺 Vị Trí Của Chúng Tôi</h3>
          <div class="map-container rounded overflow-hidden shadow">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.508535260846!2d106.6999908152345!3d10.77661559232308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f36d4677709%3A0xf639a06733220f8c!2zMTIzIE5ndXnhu4VuIEh14buHLCBC4bq_biBOZ2jDqSwgUXXhuq1uIDEsIFRwLiBI4buZIENow60gTWluaCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1678877700000!5m2!1svi!2s" 
              width="100%" 
              height="450" 
              style="border:0;" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const form = ref({
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: ""
})

const successMessage = ref("")

const sendMessage = () => {
  successMessage.value = "Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể."
  
  // Reset form
  form.value = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  }

  // Ẩn thông báo sau 5 giây
  setTimeout(() => {
    successMessage.value = ""
  }, 5000)
}
</script>

<style scoped>
.map-container {
  border: 1px solid #ddd;
}
</style>