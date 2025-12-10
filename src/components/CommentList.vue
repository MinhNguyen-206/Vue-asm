<script setup>
defineProps(["comments"])
</script>

<template>
  <div>
    <h4>Bình luận</h4>

    <div v-for="c in comments" :key="c.id" class="border p-2 mb-2">
      <b>{{ c.user }}</b> • {{ c.time }}
      <div>{{ c.text }}</div>
    </div>
  </div>
</template>
