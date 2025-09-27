<script setup>
import { computed, onMounted, ref } from "vue";
import store from "../store";
import TaskCard from "../components/taskCard.vue";
import CardSkeleton from "../components/cardSkeleton.vue";
import Error from "../components/error.vue";
import Button from "../components/ui/button.vue";

const skip = ref(0);
onMounted(() => {
  store.dispatch("tasks/fetchTasks", skip.value);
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
const handleNext = () => {
  skip.value += 20;
  store.dispatch("tasks/fetchTasks", skip.value);
  window.scrollTo({ top: 0, behavior: "smooth" });
};
const handlePrevious = () => {
  skip.value -= 20;
  store.dispatch("tasks/fetchTasks", skip.value);
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>

<template>
  <div class="bg-gray-100 p-8">
    <div class="@container mx-auto overflow-x-hidden">
      <h1 class="text-3xl font-bold">All tasks</h1>
      <div v-if="loading" class="grid @min-[600px]:grid-cols-2 @min-[1000px]:grid-cols-3 @min-[1200px]:grid-cols-4 gap-4 mt-6">
          <CardSkeleton v-for="n in 20" :key="n"/>
          
      </div>
      <Error v-if="error" :error="error" />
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
            categories.find((cat) => cat.id === task?.category_id)?.name
          "
          :color="categories.find((cat) => cat.id === task?.category_id)?.color"
          :priority="task.priority"
          :status="task.completed ? 'completed' : 'pending'"
          :description="task.description"
        />
      </div>
      <div class="flex justify-center gap-4 mt-8">
          <Button
          @clickButton="handlePrevious"
          :disabled="skip === 0"
            :extraClass="skip === 0 ? 'bg-blue-100! cursor-not-allowed!' : ''"
          >
          Previous
        </Button>
        <Button
          @clickButton="handleNext"
          :disabled="skip === 120"
            :extraClass="skip === 120 ? 'bg-blue-100! cursor-not-allowed!' : ''"
        >
         Next
        </Button>

      </div>
    </div>
  </div>
</template>
