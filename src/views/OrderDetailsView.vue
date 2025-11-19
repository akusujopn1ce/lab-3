<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();
const orderId = route.params.id;
</script>

<template>
  <div class="page-container">
    <router-link to="/orders">← Назад до списку</router-link>
    <div class="card detail-card">
      <h1>Деталі замовлення #{{ orderId }}</h1>
      <p>Тут має бути повна інформація про замовлення...</p>
      <p>Статус: <span class="badge">Active</span></p>
    </div>
  </div>
</template>