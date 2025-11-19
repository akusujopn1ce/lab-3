<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
const authStore = useAuthStore();
</script>

<template>
  <div class="center-container">
    <div class="card">
      <h1 class="error-code">404</h1>
      <p>Сторінку не знайдено.</p>

      <router-link v-if="authStore.isAuthenticated()" to="/orders" class="btn">
        Повернутися до замовлень
      </router-link>
      <router-link v-else to="/auth" class="btn">
        Увійти в систему
      </router-link>
    </div>
  </div>
</template>