import AboutPage from "@/views/AboutPage.vue";
import DashboardPage from "@/views/dashboard/DashboardPage.vue";
import HomePage from "@/views/HomePage.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    {
      path: "/",
      name: "home",
      component: HomePage
    },
    {
      path: "/about",
      name: "about",
      component: AboutPage
    },
    {
      path: "/cms/dashboard",
      name: "dashboard",
      component: DashboardPage
    },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
