<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import type { Order } from '@/types';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const authStore = useAuthStore();
const orders = ref<Order[]>([
  { id: 101, title: 'Замовлення на Макбук', price: 2000, status: 'New' },
  { id: 102, title: 'Навушники Sony', price: 300, status: 'Done' },
  { id: 105, title: 'Клавіатура механічна', price: 150, status: 'Processing' },
]);

const errorMessage = ref(route.query.error);
</script>

<template>
  <div class="page-container">
    <header>
      <h1>Список замовлень</h1>
      <button @click="authStore.logout()" class="logout-btn">Вийти</button>
    </header>

    <div v-if="errorMessage" class="alert">
      ⚠️ {{ errorMessage }}
    </div>

    <div class="grid">
      <div v-for="order in orders" :key="order.id" class="order-card">
        <h3>#{{ order.id }} {{ order.title }}</h3>
        <p>Ціна: {{ order.price }}$</p>
        <router-link :to="`/order/${order.id}`" class="link-btn">Деталі</router-link>
      </div>
    </div>

    <div style="margin-top: 20px;">
      <router-link to="/order/99" class="test-link">Тест: Відкрити ID 99 (Помилка)</router-link>
    </div>
  </div>
</template>