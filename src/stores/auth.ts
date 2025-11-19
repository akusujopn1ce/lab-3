import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { User } from '@/types';
import { useRouter } from 'vue-router';

export const useAuthStore = defineStore('auth', () => {
    const router = useRouter();

    const token = ref<string | null>(localStorage.getItem('auth_token'));
    const user = ref<User | null>(null);

    function login(loginVal: string, passVal: string) {
        if (loginVal === 'admin' && passVal === '1234') {
            token.value = 'fake-jwt-token-123';
            user.value = { id: 1, username: 'admin', name: 'Дмитро' };

            localStorage.setItem('auth_token', token.value); // Сохраняем в хранилище
            return true;
        }
        return false;
    }

    function logout() {
        token.value = null;
        user.value = null;
        localStorage.removeItem('auth_token');
        router.push('/auth');
    }

    function isAuthenticated() {
        return !!token.value;
    }

    return { token, user, login, logout, isAuthenticated };
});