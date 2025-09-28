import { createWebHistory, createRouter } from "vue-router";

import TaskDetails from "../pages/TaskDetails.vue";
import Home from "../pages/Home.vue";
import Layout from "../layout/layout.vue";
import Today from "../pages/Today.vue";

const routes = [
  {
    path: "/",
    component: Layout,
    children: [
      { path: "/", component: Home, name: "All" },
      { path: "/tasks/:id", component: TaskDetails , name: "TaskDetails" },
      { path: "/today", component: Today, name: "Today" }
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
