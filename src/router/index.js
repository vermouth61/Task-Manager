import { createWebHistory, createRouter } from "vue-router";

import TaskDetails from "../pages/TaskDetails.vue";
import Home from "../pages/Home.vue";
import Layout from "../layout/layout.vue";
import Today from "../pages/Today.vue";
import Upcoming from "../pages/Upcoming.vue";
import Completed from "../pages/Completed.vue";

const routes = [
  {
    path: "/",
    component: Layout,
    children: [
      { path: "/", component: Home, name: "All", meta: { transition: "fade-slide" } },
      { path: "/tasks/:id", component: TaskDetails, name: "TaskDetails", meta: { transition: "slide-left" } },
      { path: "/today", component: Today, name: "Today", meta: { transition: "slide-left" } },
      { path: "/upcoming", component: Upcoming, name: "Upcoming", meta: { transition: "slide-left" } },
      { path: "/completed", component: Completed, name: "Completed", meta: { transition: "slide-right" } }
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
