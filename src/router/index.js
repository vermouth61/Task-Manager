import { createWebHistory, createRouter } from "vue-router";

import TaskDetails from "../pages/TaskDetails.vue";
import Home from "../pages/Home.vue";
import Layout from "../layout/layout.vue";

const routes = [
  {
    path: "/",
    component: Layout,
    children: [
      { path: "/", component: Home },
      { path: "/tasks/:id", component: TaskDetails },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
