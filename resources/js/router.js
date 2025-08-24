import { createRouter, createWebHistory } from 'vue-router';
import PostList from './pages/PostList.vue';
import PostForm from './pages/PostForm.vue';

const routes = [
    { path: '/', component: PostList },
    { path: '/create', component: PostForm },
    { path: '/edit/:id', component: PostForm, props: true },
];

export default createRouter({
    history: createWebHistory(),
    routes,
});
