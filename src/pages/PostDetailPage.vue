<template>
  <div class="post-detail-page">
    <div v-if="loading" class="container text-center py-5">
      <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;"></div>
      <p class="mt-3 text-muted">Đang tải bài viết...</p>
    </div>

    <div v-else-if="error" class="container text-center py-5">
      <div class="alert alert-danger mx-auto" style="max-width: 600px;">
        <i class="fa-solid fa-circle-xmark fa-3x text-danger mb-3"></i>
        <h4>❌ Có lỗi xảy ra</h4>
        <p class="mb-3">{{ error }}</p>
        <p class="text-muted small">Bài viết ID: {{ route.params.id }}</p>
        <router-link to="/" class="btn btn-primary">
          <i class="fa-solid fa-home me-2"></i>Về trang chủ
        </router-link>
      </div>
    </div>

    <div v-else-if="post" class="container my-5">
      <div class="row justify-content-center">
        <div class="col-lg-10">
          
          <article class="bg-white rounded shadow-sm p-4 p-md-5 mb-4 border-start border-5 border-warning">
            <span class="badge bg-primary text-white fw-bold mb-3">
              <i :class="getCategoryIcon(post.category) + ' me-1'"></i> {{ post.category }}
            </span>
            
            <h1 class="fw-bold mb-3">{{ post.title }}</h1>
            
            <div class="d-flex align-items-center text-muted small mb-4 border-bottom pb-3">
              <span class="me-3">
                <i class="fa-solid fa-user me-1"></i> 
                Tác giả: <span class="fw-bold">{{ post.authorName }}</span>
              </span>
              <span class="me-3">
                <i class="fa-solid fa-calendar me-1"></i> 
                Ngày đăng: {{ post.createdAt }}
              </span>
              <span>
                <i class="fa-solid fa-eye me-1"></i> 
                Lượt xem: {{ post.views }}
              </span>
            </div>

            <img 
              :src="post.image" 
              class="img-fluid rounded mb-5 shadow-sm" 
              alt="Feature Image"
              style="max-height: 450px; width: 100%; object-fit: cover;"
            />

            <div class="article-content fs-5 text-dark" v-html="post.content">
              </div>

            <hr class="my-4">
            
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <button @click="likePost" class="btn btn-danger me-3">
                  <i class="fa-solid fa-heart me-2"></i> Thích ({{ post.likes || 234 }})
                </button>
                <button class="btn btn-info text-white">
                  <i class="fa-solid fa-share-alt me-2"></i> Chia sẻ
                </button>
              </div>
              <div class="text-muted small">
                Tags: <span class="badge bg-secondary">Tin nóng</span> <span class="badge bg-secondary">Thời sự</span>
              </div>
            </div>

          </article>
          
          <section class="comments-section mt-5 p-4 bg-white rounded shadow-sm border-start border-5 border-primary">
            <h4 class="fw-bold mb-4">
              <i class="fa-solid fa-comments me-2"></i> Bình luận ({{ comments.length }})
            </h4>

            <div v-if="user.id" class="mb-4">
              <h6 class="fw-bold mb-2">Bình luận của bạn</h6>
              <div class="d-flex align-items-start mb-3">
                <div class="comment-avatar-icon rounded-circle me-3 d-flex align-items-center justify-content-center">
                  <i class="fa-solid fa-user text-muted"></i>
                </div>
                
                <textarea 
                  v-model="newComment" 
                  class="form-control" 
                  rows="3" 
                  placeholder="Nhập bình luận của bạn..."
                ></textarea>
              </div>
              <button @click="submitComment" :disabled="!newComment.trim()" class="btn btn-primary btn-sm float-end">
                <i class="fa-solid fa-paper-plane me-1"></i> Gửi Bình Luận
              </button>
              <div class="clearfix"></div>
            </div>
            <div v-else class="alert alert-warning text-center">
              <i class="fa-solid fa-exclamation-triangle me-2"></i>
              Vui lòng <router-link to="/login" class="alert-link">Đăng nhập</router-link> để bình luận.
            </div>

            <hr class="mt-4">

            <div v-if="comments.length === 0" class="text-center text-muted py-3">
              Chưa có bình luận nào. Hãy là người đầu tiên!
            </div>
            <div v-else>
              <div v-for="comment in comments" :key="comment.id" class="d-flex mb-4">
                <div class="comment-avatar-icon rounded-circle me-3 d-flex align-items-center justify-content-center">
                  <i class="fa-solid fa-user text-muted"></i>
                </div>
                
                <div class="flex-grow-1">
                  <div class="d-flex justify-content-between align-items-center">
                    <h6 class="fw-bold mb-0">{{ comment.user }}</h6>
                    <small class="text-muted">{{ comment.time }}</small>
                  </div>
                  <p class="mb-2">{{ comment.text }}</p>
                  
                  <div class="d-flex align-items-center small">
                    <button @click="likeComment(comment.id)" class="btn btn-sm btn-link text-danger p-0 me-3">
                      <i class="fa-solid fa-heart me-1"></i> Thích ({{ comment.likes || 0 }})
                    </button>
                    <button 
                        v-if="user.role === 'admin'"
                        @click="deleteComment(comment.id)" 
                        class="btn btn-sm btn-link text-danger p-0"
                    >
                        <i class="fa-solid fa-trash me-1"></i> Xóa
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue"
import { useRoute } from "vue-router"
// ĐÃ SỬA: Đổi tên deleteComment thành deleteCommentFromData để tránh trùng lặp.
import { 
    getPostById, 
    getCommentsByPostId, 
    createComment, 
    deleteComment as deleteCommentFromData, 
    updatePostLikes, 
    updateCommentLikes 
} from "../data"

const route = useRoute()
const post = ref(null)
const comments = ref([])
const newComment = ref("")
const loading = ref(true)
const error = ref(null)

const user = computed(() => {
  const userData = localStorage.getItem("user")
  return userData ? JSON.parse(userData) : {}
})

const getCategoryIcon = (category) => {
  const icons = {
    'Thời tiết': 'fa-solid fa-cloud-sun',
    'Xã hội': 'fa-solid fa-users',
    'Giáo dục': 'fa-solid fa-graduation-cap',
    'Công nghệ': 'fa-solid fa-laptop-code',
    'Thể thao': 'fa-solid fa-futbol',
    'Kinh tế': 'fa-solid fa-chart-line',
  }
  return icons[category] || 'fa-solid fa-info-circle'
}

onMounted(async () => {
  await fetchPost()
  if (post.value) {
      await fetchComments()
  }
})

const fetchPost = async () => {
  try {
    const postId = route.params.id
    // Dùng hàm mock data
    const fetchedPost = getPostById(postId) 
    
    if (!fetchedPost) {
      error.value = "Bài viết không tồn tại hoặc đã bị xóa."
      return
    }
    
    post.value = fetchedPost
    
    // Tăng lượt xem giả lập
    post.value.views = (post.value.views || 1000) + 1
    
  } catch (err) {
    error.value = "Có lỗi xảy ra khi tải bài viết (Lỗi nội bộ)."
    console.error(err)
  } finally {
    loading.value = false
  }
}

const fetchComments = async () => {
  try {
    if (post.value) {
        // Dùng hàm mock data
        comments.value = getCommentsByPostId(post.value.id)
    }
  } catch (err) {
    console.error("Lỗi tải bình luận:", err)
  }
}

const submitComment = async () => {
  if (!user.value.id || !newComment.value.trim()) return
  
  // Dùng hàm mock data
  createComment({
    postId: post.value.id,
    user: user.value.name,
    text: newComment.value,
  })

  newComment.value = ""
  
  // Reload comments
  await fetchComments()
}

const likePost = () => {
  const newLikes = (post.value.likes || 234) + 1
  post.value.likes = newLikes
  // Cập nhật mock data
  updatePostLikes(post.value.id, newLikes)
}

const likeComment = (commentId) => {
  const comment = comments.value.find(c => c.id === commentId)
  if (comment) {
    const newLikes = (comment.likes || 0) + 1
    comment.likes = newLikes
    // Cập nhật mock data
    updateCommentLikes(commentId, newLikes)
  }
}

// Hàm xử lý local, gọi hàm đã import đổi tên
const deleteComment = async (commentId) => {
  if (confirm("Bạn có chắc muốn xóa bình luận này?")) {
    // Gọi hàm đã được đổi tên (deleteCommentFromData)
    deleteCommentFromData(commentId)
    await fetchComments()
  }
}
</script>

<style scoped>
.post-detail-page {
  background-color: #f8f9fa;
  min-height: 100vh;
}

.article-content {
  line-height: 1.8;
  color: #333;
}

.article-content h2 {
  font-size: 1.8rem;
  margin-top: 1.5rem;
  margin-bottom: 1rem;
  border-left: 4px solid #f39c12;
  padding-left: 10px;
}

.article-content p {
  margin-bottom: 1.5rem;
  text-align: justify;
}

.comment-avatar-icon {
  width: 50px;
  height: 50px;
  background-color: #e9ecef; /* Màu nền nhẹ cho icon */
  flex-shrink: 0; 
  border-radius: 50%;
}
</style>