<script setup>
import { computed, onMounted } from "vue";
import store from "../store";
import TaskCard from "../components/taskCard.vue";

onMounted(() => {
  store.dispatch("tasks/fetchTasks");
  store.dispatch("categories/fetchCategories");
});
const tasks = computed(() => store.state.tasks.list);
const categories = computed(() => store.state.categories.list);
const loading = computed(
  () => store.state.tasks.loading || store.state.categories.loading
);
const error = computed(
  () => store.state.tasks.error || store.state.categories.error
);
</script>

<template>
  <div class="bg-gray-100 p-8">
    <div class="@container mx-auto overflow-x-hidden">
      <h1 class="text-3xl font-bold">All tasks</h1>
      <div v-if="loading" class="text-center mt-10">loading...</div>
      <div v-if="error" class="text-red-500 text-center mt-10">
        Error loading tasks.
      </div>
      <div
        v-if="!loading && !error"
        class="grid @min-[600px]:grid-cols-2 @min-[1000px]:grid-cols-3 @min-[1200px]:grid-cols-4 gap-4 mt-6"
      >
        <TaskCard
          v-for="task in tasks"
          :key="task.id"
          :image_url="task.image_url"
          :title="task.title"
          :category="
            categories.find((cat) => cat.id === tasks[0]?.category_id)?.name
          "
          :color="
            categories.find((cat) => cat.id === tasks[0]?.category_id)?.color
          "
          :priority="task.priority"
          :status="task.completed ? 'completed' : 'pending'"
          :description="task.description"
        />
      </div>
    </div>
  </div>
</template>
