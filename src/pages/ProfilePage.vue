<template>
  <div class="profile-page">
    <section class="profile-banner">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-3 text-center">
            <div class="profile-avatar">
              <div class="profile-avatar-icon d-flex align-items-center justify-content-center rounded-circle shadow-lg">
                <i class="fa-solid fa-user fa-3x text-white"></i>
              </div>
              
              <button class="btn btn-sm btn-light rounded-circle change-avatar">
                <i class="fa-solid fa-camera"></i>
              </button>
            </div>
          </div>
          <div class="col-md-9 text-white">
            <h2 class="fw-bold mb-2">{{ user.name }}</h2>
            <p class="mb-1"><i class="fa-solid fa-envelope me-2"></i>{{ user.email }}</p>
            <p class="mb-0"><i class="fa-solid fa-briefcase me-2"></i>Vai trò: <span class="badge bg-light text-dark fw-bold text-uppercase">{{ user.role }}</span></p>
          </div>
        </div>
      </div>
    </section>

    <div class="container my-5">
      <div class="row">
        
        <div class="col-md-3 mb-4">
          <div class="card shadow-sm border-0">
            <div class="list-group list-group-flush">
              <button 
                class="list-group-item list-group-item-action" 
                :class="{ active: activeTab === 'info' }"
                @click="activeTab = 'info'"
              >
                <i class="fa-solid fa-user-circle me-2"></i> Thông Tin Tài Khoản
              </button>
              <button 
                class="list-group-item list-group-item-action" 
                :class="{ active: activeTab === 'password' }"
                @click="activeTab = 'password'"
              >
                <i class="fa-solid fa-lock me-2"></i> Đổi Mật Khẩu
              </button>
              <button 
                class="list-group-item list-group-item-action" 
                :class="{ active: activeTab === 'my-posts' }"
                @click="activeTab = 'my-posts'"
              >
                <i class="fa-solid fa-newspaper me-2"></i> Bài Viết Của Tôi
              </button>
              <button 
                class="list-group-item list-group-item-action" 
                :class="{ active: activeTab === 'new-post' }"
                @click="activeTab = 'new-post'"
              >
                <i class="fa-solid fa-plus-circle me-2"></i> Đăng Bài Mới
              </button>
              <button 
                v-if="user.role === 'admin'"
                class="list-group-item list-group-item-action" 
                :class="{ 'bg-danger text-white': activeTab === 'admin-approval', 'text-danger': activeTab !== 'admin-approval' }"
                @click="activeTab = 'admin-approval'"
              >
                <i class="fa-solid fa-check-double me-2"></i> Duyệt Bài Viết (Admin) 
                <span v-if="pendingPosts.length > 0" class="badge bg-light text-danger rounded-pill">{{ pendingPosts.length }}</span>
              </button>
              <button 
                class="list-group-item list-group-item-action text-danger" 
                @click="logout"
              >
                <i class="fa-solid fa-sign-out-alt me-2"></i> Đăng Xuất
              </button>
            </div>
          </div>
        </div>

        <div class="col-md-9">
          <div v-if="activeTab === 'info'" class="card shadow-sm border-0 p-4">
            <h4 class="fw-bold mb-4"><i class="fa-solid fa-user-circle me-2"></i> Thông Tin Tài Khoản</h4>
            <form @submit.prevent="saveProfile">
              <div class="mb-3">
                <label class="form-label fw-bold">Họ và tên</label>
                <input v-model="user.name" type="text" class="form-control" required>
              </div>
              <div class="mb-3">
                <label class="form-label fw-bold">Email</label>
                <input :value="user.email" type="email" class="form-control" disabled>
                <small class="text-muted">Email không thể thay đổi.</small>
              </div>
              
              <button type="submit" class="btn btn-primary fw-bold">
                <i class="fa-solid fa-save me-2"></i> Lưu Thay Đổi
              </button>
            </form>
          </div>
          
          <div v-if="activeTab === 'password'" class="card shadow-sm border-0 p-4">
            <h4 class="fw-bold mb-4"><i class="fa-solid fa-lock me-2"></i> Đổi Mật Khẩu</h4>
            <form @submit.prevent="changePassword">
              <div class="mb-3">
                <label class="form-label fw-bold">Mật khẩu hiện tại</label>
                <input v-model="currentPassword" type="password" class="form-control" required>
              </div>
              <div class="mb-3">
                <label class="form-label fw-bold">Mật khẩu mới</label>
                <input v-model="newPassword" type="password" class="form-control" required>
              </div>
              <div class="mb-4">
                <label class="form-label fw-bold">Xác nhận mật khẩu mới</label>
                <input v-model="confirmNewPassword" type="password" class="form-control" required>
              </div>
              
              <button type="submit" class="btn btn-success fw-bold">
                <i class="fa-solid fa-key me-2"></i> Cập Nhật Mật Khẩu
              </button>
            </form>
          </div>

          <div v-if="activeTab === 'new-post'" class="card shadow-sm border-0 p-4">
            <h4 class="fw-bold mb-4"><i class="fa-solid fa-plus-circle me-2"></i> Đăng Bài Mới</h4>
            <form @submit.prevent="submitNewPost">
              <div class="mb-3">
                <label class="form-label fw-bold">Tiêu đề</label>
                <input v-model="newPost.title" type="text" class="form-control" required>
              </div>
              
              <div class="mb-3">
                <label for="imageUpload" class="form-label fw-bold">Chọn Ảnh Bài Viết</label>
                <input 
                  type="file" 
                  class="form-control" 
                  id="imageUpload" 
                  accept="image/*" 
                  @change="handleFileChange"
                  required
                >
                <small v-if="selectedFile" class="text-success">
                  ✅ Tệp đã chọn: **{{ selectedFile.name }}**
                </small>
                <small class="form-text">Tệp ảnh sẽ được gán làm ảnh đại diện cho bài viết.</small>
              </div>
              
              <div class="mb-3">
                <label class="form-label fw-bold">Danh Mục</label>
                <select v-model="newPost.category" class="form-select" required>
                  <option disabled value="">Chọn danh mục</option>
                  <option>Thời tiết</option>
                  <option>Xã hội</option>
                  <option>Giáo dục</option>
                  <option>Công nghệ</option>
                  <option>Thể thao</option>
                  <option>Kinh tế</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label fw-bold">Nội dung</label>
                <textarea v-model="newPost.content" class="form-control" rows="8" required></textarea>
              </div>
              
              <div v-if="postMessage" class="alert alert-info">{{ postMessage }}</div>

              <button type="submit" class="btn btn-success fw-bold w-100">
                <i class="fa-solid fa-upload me-2"></i> Gửi Bài Viết
              </button>
              <p class="small text-muted mt-2 text-center">
                *Bài viết sẽ được duyệt bởi Admin trước khi hiển thị trên trang chủ.
              </p>
            </form>
          </div>
          
          <div v-if="activeTab === 'my-posts'" class="card shadow-sm border-0 p-4">
            <h4 class="fw-bold mb-4"><i class="fa-solid fa-newspaper me-2"></i> Bài Viết Của Tôi</h4>
            <div v-if="userPosts.length === 0" class="text-center text-muted py-5">
              Bạn chưa có bài viết nào.
            </div>
            <ul v-else class="list-group list-group-flush">
              <li v-for="post in userPosts" :key="post.id" class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <router-link :to="'/post/' + post.id" class="fw-bold text-decoration-none me-2">{{ post.title }}</router-link>
                  <small class="text-muted">({{ post.createdAt }})</small>
                </div>
                <div class="d-flex align-items-center">
                    <router-link :to="'/post/' + post.id" class="btn btn-sm btn-outline-info me-2">Xem</router-link>
                    <span :class="{'bg-success': post.status === 'approved', 'bg-warning text-dark': post.status === 'pending'}" class="badge rounded-pill text-uppercase fw-bold">
                        {{ post.status === 'approved' ? 'Đã duyệt' : 'Chờ duyệt' }}
                    </span>
                </div>
              </li>
            </ul>
          </div>

          <div v-if="activeTab === 'admin-approval' && user.role === 'admin'" class="card shadow-sm border-0 p-4">
            <h4 class="fw-bold mb-4 text-danger"><i class="fa-solid fa-check-double me-2"></i> Duyệt Bài Viết (Admin)</h4>
            <div v-if="pendingPosts.length === 0" class="text-center text-muted py-5">
              Không có bài viết nào đang chờ duyệt.
            </div>
            <ul v-else class="list-group list-group-flush">
              <li v-for="post in pendingPosts" :key="post.id" class="list-group-item">
                <div class="d-flex justify-content-between align-items-start">
                  <div>
                    <router-link :to="'/post/' + post.id" class="fw-bold text-decoration-none">{{ post.title }}</router-link>
                    <p class="text-muted small mb-1">Tác giả: {{ post.authorName }} | Danh mục: {{ post.category }}</p>
                  </div>
                  <div class="btn-group">
                    <button @click="approvePost(post.id)" class="btn btn-sm btn-success">Duyệt</button>
                    <button @click="rejectPost(post.id)" class="btn btn-sm btn-danger">Từ chối (Xóa)</button>
                  </div>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from "vue"
import { useRouter } from "vue-router"
import { getAllPosts, createPost, updatePostStatus, deletePost } from "../data"

const user = ref(JSON.parse(localStorage.getItem("user") || "{}"))
const router = useRouter()
const activeTab = ref("info")
// const avatarUrl = computed(() => `https://i.pravatar.cc/150?u=${user.value.email}`) // Không dùng nữa

// --- Quản lý Bài Viết ---
const allPosts = ref([])
const newPost = ref({ title: "", content: "", category: "" })
const postMessage = ref("")
const selectedFile = ref(null)

// Bài viết của người dùng hiện tại
const userPosts = computed(() => {
  return allPosts.value
    .filter(p => p.authorId === user.value.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
})

// Bài viết đang chờ duyệt (chỉ Admin)
const pendingPosts = computed(() => {
  return allPosts.value.filter(p => p.status === 'pending')
})

const fetchAllPosts = () => {
  allPosts.value = getAllPosts()
}

// Hàm xử lý khi chọn tệp ảnh
const handleFileChange = (event) => {
  const files = event.target.files
  if (files.length > 0) {
    selectedFile.value = files[0]
  } else {
    selectedFile.value = null
  }
}

// Hàm gửi bài viết mới
const submitNewPost = () => {
  if (!user.value.id) {
    postMessage.value = "Vui lòng đăng nhập để đăng bài."
    return
  }
  
  // KIỂM TRA TỆP ẢNH
  if (!selectedFile.value) {
    postMessage.value = "Vui lòng chọn ảnh cho bài viết."
    setTimeout(() => { postMessage.value = "" }, 3000)
    return
  }

  // **Lưu ý quan trọng:** Trong ứng dụng thực, bạn sẽ sử dụng `FormData` 
  // để gửi tệp `selectedFile.value` lên server qua API. 
  // Ở đây, ta giả lập bằng cách tạo một URL tạm thời từ tệp để hiển thị:
  const tempImageUrl = URL.createObjectURL(selectedFile.value)

  const newPostData = {
    ...newPost.value,
    image: tempImageUrl, // Gán URL tạm thời làm ảnh
    authorId: user.value.id,
    authorName: user.value.name,
  }
  
  createPost(newPostData) // Bài viết sẽ được tạo với status: 'pending'

  fetchAllPosts() 
  postMessage.value = "Bài viết của bạn đã được gửi và đang chờ Admin duyệt!"
  
  // Reset trạng thái
  newPost.value = { title: "", content: "", category: "" }
  selectedFile.value = null 
  // Reset giá trị của input type="file" (Quan trọng để chọn lại cùng một tệp)
  document.getElementById('imageUpload').value = '' 
  
  setTimeout(() => { postMessage.value = "" }, 5000)
  activeTab.value = 'my-posts'
}

// Hàm duyệt bài (chỉ Admin)
const approvePost = (postId) => {
  if (user.value.role !== 'admin' || !confirm("Xác nhận duyệt bài viết này?")) return
  
  updatePostStatus(postId, 'approved') // Cập nhật trạng thái
  fetchAllPosts() 
  alert("Bài viết đã được duyệt và hiển thị trên trang chủ.")
}

// Hàm từ chối bài (chỉ Admin)
const rejectPost = (postId) => {
  if (user.value.role !== 'admin' || !confirm("Xác nhận từ chối và xóa bài viết này?")) return
  
  deletePost(postId) // Xóa bài viết
  fetchAllPosts() 
  alert("Bài viết đã bị từ chối và xóa.")
}

// --- Quản lý Thông Tin & Mật Khẩu (Giả lập) ---
const currentPassword = ref("")
const newPassword = ref("")
const confirmNewPassword = ref("")

const saveProfile = async () => {
  localStorage.setItem("user", JSON.stringify(user.value))
  alert("Thông tin đã được lưu (Chỉ là giả lập).")
}

const changePassword = async () => {
  if (currentPassword.value !== user.value.password) {
    alert("Mật khẩu hiện tại không đúng!")
    return
  }

  if (newPassword.value !== confirmNewPassword.value) {
    alert("Mật khẩu mới không khớp!")
    return
  }
  
  if (newPassword.value.length < 6) {
    alert("Mật khẩu mới phải có ít nhất 6 ký tự!")
    return
  }

  user.value.password = newPassword.value
  localStorage.setItem("user", JSON.stringify(user.value))
  
  currentPassword.value = ""
  newPassword.value = ""
  confirmNewPassword.value = ""
  
  alert("Đổi mật khẩu thành công!")
}

const logout = () => {
  if (confirm("Bạn có chắc muốn đăng xuất?")) {
    localStorage.removeItem("user")
    router.push("/login")
  }
}

// --- Lifecycle ---
onMounted(() => {
  if (!user.value.id) {
    router.push("/login")
    return
  }
  fetchAllPosts()
})

watch(activeTab, (newTab) => {
  if (newTab === 'admin-approval' || newTab === 'my-posts') {
    fetchAllPosts()
  }
})
</script>

<style scoped>
.profile-page {
  background-color: #f8f9fa;
  min-height: 100vh;
}

.profile-banner {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60px 0 40px;
  margin-bottom: -50px;
}

.profile-avatar {
  position: relative;
  display: inline-block;
}

/* THAY ĐỔI: CSS cho icon avatar */
.profile-avatar-icon {
  width: 150px;
  height: 150px;
  object-fit: cover;
  background-color: rgba(255, 255, 255, 0.4); 
  border: 5px solid white;
}

/* Ẩn ảnh cũ nếu bạn không xóa thẻ <img> */
.profile-avatar img {
  display: none;
}

.change-avatar {
  position: absolute;
  bottom: 0;
  right: 0;
  border: 2px solid white;
}

.list-group-item-action:focus, .list-group-item-action:hover {
  background-color: #f0f0f0;
}

.list-group-item.active {
  z-index: 2;
  color: #fff;
  background-color: #0d6efd;
  border-color: #0d6efd;
}

.list-group-item.active:focus, .list-group-item.active:hover {
    background-color: #0b5ed7;
}

.list-group-item {
    cursor: pointer;
}
</style>