<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const loginVal = ref('');
const passVal = ref('');
const error = ref('');
const router = useRouter();
const authStore = useAuthStore();

const handleLogin = () => {
  if (authStore.login(loginVal.value, passVal.value)) {
    router.push('/orders');
  } else {
    error.value = 'Невірний логін або пароль (спробуй admin/1234)';
  }
};
</script>

<template>
  <div class="center-container">
    <div class="card">
      <h2>Вхід у систему OMS</h2>
      <input v-model="loginVal" placeholder="Логін" type="text" />
      <input v-model="passVal" placeholder="Пароль" type="password" />
      <button @click="handleLogin">Увійти</button>
      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>