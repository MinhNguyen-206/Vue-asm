// src/data.js

import { ref, watch } from 'vue'

// --- KHỞI TẠO DỮ LIỆU MẶC ĐỊNH ---
const defaultUsers = [
  { id: 1, name: 'Admin User', email: 'admin@blog.com', password: '123456', role: 'admin' },
  { id: 2, name: 'Regular User', email: 'user@blog.com', password: '123456', role: 'user' },
]

const defaultPosts = [
  {
    id: 1,
    title: 'Bài viết mẫu đã được duyệt (Admin)',
    content: 'Đây là bài viết mẫu đã được Admin duyệt và hiển thị trên trang chủ.',
    category: 'Công nghệ',
    image: 'https://picsum.photos/id/1/800/600',
    authorId: 1,
    authorName: 'Admin User',
    createdAt: new Date(Date.now() - 86400000).toLocaleString('vi-VN'),
    status: 'approved',
    likes: 120,
    isFeatured: true
  },
  {
    id: 2,
    title: "📈 Phân tích thị trường tài chính",
    content: "Chi tiết về xu hướng và dự báo thị trường tiền tệ, chứng khoán trong quý sắp tới.",
    category: "Kinh tế",
    image: "https://picsum.photos/id/20/800/600",
    authorId: 2,
    authorName: "Regular User",
    createdAt: new Date().toLocaleString('vi-VN'),
    status: 'approved',
    likes: 50
  },
]

const defaultComments = [
  { id: 1, postId: 1, user: 'Regular User', text: 'Bài viết rất hay và chi tiết!', time: new Date().toLocaleString('vi-VN'), likes: 5 },
  { id: 2, postId: 1, user: 'Admin User', text: 'Cảm ơn bạn đã đóng góp!', time: new Date().toLocaleString('vi-VN'), likes: 2 },
]

// --- HÀM LẤY DỮ LIỆU TỪ LOCALSTORAGE ---
const getFromStorage = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : defaultValue
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error)
    return defaultValue
  }
}

// --- KHỞI TẠO DỮ LIỆU VỚI LOCALSTORAGE ---
const users = ref(getFromStorage('blog_users', defaultUsers))
const posts = ref(getFromStorage('blog_posts', defaultPosts))
const comments = ref(getFromStorage('blog_comments', defaultComments))

// Lấy ID tiếp theo
let nextUserId = Math.max(...users.value.map(u => u.id), 0) + 1
let nextPostId = Math.max(...posts.value.map(p => p.id), 0) + 1
let nextCommentId = Math.max(...comments.value.map(c => c.id), 0) + 1

// --- TỰ ĐỘNG LƯU VÀO LOCALSTORAGE KHI DỮ LIỆU THAY ĐỔI ---
watch(users, (newUsers) => {
  localStorage.setItem('blog_users', JSON.stringify(newUsers))
}, { deep: true })

watch(posts, (newPosts) => {
  localStorage.setItem('blog_posts', JSON.stringify(newPosts))
}, { deep: true })

watch(comments, (newComments) => {
  localStorage.setItem('blog_comments', JSON.stringify(newComments))
}, { deep: true })

// --- CÁC HÀM XỬ LÝ DỮ LIỆU ---

// Lấy tất cả bài viết đã được duyệt và sắp xếp theo mới nhất
export const getAllApprovedPosts = () => [...posts.value]
    .filter(p => p.status === 'approved')
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

// Lấy tất cả bài viết (bao gồm pending) - Dùng cho Admin
export const getAllPosts = () => [...posts.value]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

// Lấy bài viết theo ID
export const getPostById = (id) => posts.value.find(p => p.id === parseInt(id))

// Đăng bài mới
export const createPost = (newPostData) => {
  const newPost = {
    ...newPostData,
    id: nextPostId++,
    createdAt: new Date().toLocaleString('vi-VN'),
    likes: 0,
    status: 'pending'
  }
  posts.value.push(newPost)
  return newPost
}

// Cập nhật trạng thái bài viết
export const updatePostStatus = (postId, newStatus) => {
  const post = posts.value.find(p => p.id === parseInt(postId))
  if (post) {
    post.status = newStatus
    return true
  }
  return false
}

// Xóa bài viết
export const deletePost = (postId) => {
  const index = posts.value.findIndex(p => p.id === parseInt(postId))
  if (index !== -1) {
    posts.value.splice(index, 1)
    comments.value = comments.value.filter(c => c.postId !== parseInt(postId))
    return true
  }
  return false
}

// Cập nhật số likes cho bài viết
export const updatePostLikes = (postId, newLikes) => {
  const post = posts.value.find(p => p.id === parseInt(postId))
  if (post) {
    post.likes = newLikes
    return true
  }
  return false
}

// Lấy user theo email
export const getUserByEmail = (email) => users.value.find(u => u.email === email)

// Đăng ký user mới
export const registerUser = (newUserData) => {
  const newUser = {
    ...newUserData,
    id: nextUserId++,
    role: 'user'
  }
  users.value.push(newUser)
  return newUser
}

// Lấy comments theo postId
export const getCommentsByPostId = (postId) => comments.value
    .filter(c => c.postId === parseInt(postId))
    .sort((a, b) => new Date(b.time) - new Date(a.time))

// Tạo comment mới
export const createComment = (newCommentData) => {
  const newComment = {
    ...newCommentData,
    id: nextCommentId++,
    time: new Date().toLocaleString('vi-VN'),
    likes: 0
  }
  comments.value.push(newComment)
  return newComment
}

// Xóa comment
export const deleteComment = (commentId) => {
  const index = comments.value.findIndex(c => c.id === parseInt(commentId))
  if (index !== -1) {
    comments.value.splice(index, 1)
    return true
  }
  return false
}

// Cập nhật số likes cho comment
export const updateCommentLikes = (commentId, newLikes) => {
  const comment = comments.value.find(c => c.id === parseInt(commentId))
  if (comment) {
    comment.likes = newLikes
    return true
  }
  return false
}

// 🆕 HÀM RESET DỮ LIỆU VỀ MẶC ĐỊNH (Nếu cần)
export const resetData = () => {
  localStorage.removeItem('blog_users')
  localStorage.removeItem('blog_posts')
  localStorage.removeItem('blog_comments')
  location.reload()
}

// Export thêm để dễ truy cập
export { users, posts, comments }