import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/auth',
            name: 'auth',
            component: () => import('@/views/LoginView.vue'),
        },
        {
            path: '/orders',
            name: 'ordersList',
            component: () => import('@/views/OrdersListView.vue'),
            meta: { requiresAuth: true },
        },
        {
            path: '/order',
            redirect: '/order/101'
        },
        {
            path: '/order/:id',
            name: 'orderView',
            component: () => import('@/views/OrderDetailsView.vue'),
            meta: { requiresAuth: true },
            beforeEnter: (to, from, next) => {
                const idParam = to.params.id;
                const id = Number(idParam);

                if (isNaN(id) || id < 100) {
                    next({
                        path: '/orders',
                        query: { error: 'Невірний ID замовлення. ID має бути числом не менше 100.' }
                    });
                } else {
                    next();
                }
            }
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'notFound',
            component: () => import('@/views/NotFoundView.vue'),
        },
    ],
});

router.beforeEach((to, from, next) => {
    const authStore = useAuthStore();

    if (to.meta.requiresAuth && !authStore.isAuthenticated()) {
        next('/auth');
    } else {
        next();
    }
});

export default router;