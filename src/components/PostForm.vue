<script setup>
import axios from "axios"
import { ref } from "vue"

const title = ref("")
const content = ref("")

const addPost = async () => {
  if (!title.value || !content.value) return alert("Nhập đủ dữ liệu!")

  const user = JSON.parse(localStorage.getItem("user") || "{}")

  await axios.post("http://localhost:3000/posts", {
    title: title.value,
    content: content.value,
    userId: user.id,
    createdAt: new Date()
  })
  alert("Đăng bài thành công!")
  title.value = ""
  content.value = ""
}
</script>

<template>
  <div class="card p-3">
    <h4>Đăng bài viết</h4>
    <input class="form-control mb-2" v-model="title" placeholder="Tiêu đề" />
    <textarea class="form-control mb-2" v-model="content" placeholder="Nội dung"></textarea>
    <button class="btn btn-success" @click="addPost">Đăng bài</button>
  </div>
</template>
