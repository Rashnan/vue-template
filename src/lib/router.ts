import { createWebHistory, createRouter, type RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  { path: "/", component: () => import("../views/HomeView.vue") },
  { path: "/about", component: () => import("../views/AboutView.vue") },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
});