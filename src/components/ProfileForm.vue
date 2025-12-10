<script setup>
import axios from "axios"
import { ref } from "vue"

const user = ref(JSON.parse(localStorage.getItem("user")))

const save = async () => {
  await axios.put(`http://localhost:3000/users/${user.value.id}`, user.value)
  localStorage.setItem("user", JSON.stringify(user.value))
  alert("Đã cập nhật thông tin!")
}
</script>

<template>
  <div class="card p-3 col-4 mx-auto">
    <h3>Thông tin cá nhân</h3>

    <input v-model="user.name" class="form-control mb-2" placeholder="Tên">
    <input v-model="user.email" class="form-control mb-2" placeholder="Email">
    <input v-model="user.password" type="password" class="form-control mb-2" placeholder="Mật khẩu">

    <button class="btn btn-primary w-100" @click="save">Lưu thay đổi</button>
  </div>
</template>
