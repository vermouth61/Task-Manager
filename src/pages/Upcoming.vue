<script setup>
import { computed, onMounted, ref, watch } from "vue";
import store from "../store";
import TaskCard from "../components/taskCard.vue";
import CardSkeleton from "../components/cardSkeleton.vue";
import Error from "../components/error.vue";
import Button from "../components/ui/button.vue";
import Select from "../components/ui/select.vue";
import MyInput from "../components/ui/myInput.vue";

const skip = ref(0);
const selectedCategory = ref("All");
const today = new Date().toISOString().split("T")[0];
const search = ref("");
onMounted(() => {
  store.dispatch("tasks/fetchTasks", {
    upcoming: today,
    skip: skip.value,
    categoryId: selectedCategory.value,
  });
});

watch(selectedCategory, (newValue) => {
  skip.value = 0;
  store.dispatch("tasks/fetchTasks", {
    upcoming: today,
    skip: skip.value,
    categoryId: selectedCategory.value,
    search: search.value,
  });
});

watch(skip, (newValue) => {

  store.dispatch("tasks/fetchTasks", {
    upcoming: today,
    skip: skip.value,
    categoryId: selectedCategory.value,
    search: search.value,
  });
});

const tasks = computed(() => store.state.tasks.list);

const categories = computed(() => store.state.categories.list);
const loading = computed(
  () => store.state.tasks.loading || store.state.categories.loading
);
const error = computed(
  () => store.state.tasks.error || store.state.categories.error
);
const handleSearch = () => {
  skip.value = 0;
  store.dispatch("tasks/fetchTasks", {
    upcoming: today,
    skip: skip.value,
    categoryId: selectedCategory.value,
    search: search.value,
  });
}
const handleNext = () => {
  skip.value += 20;
  window.scrollTo({ top: 0, behavior: "smooth" });
};
const handlePrevious = () => {
  skip.value -= 20;
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>

<template>
  <div class="bg-gray-100 h-screen p-8">
    <div class="@container mx-auto overflow-x-hidden">
      <h1 class="text-3xl font-bold">Upcoming tasks</h1>
       <div class="flex flex-wrap gap-4">
        <Select
          :options="categories"
          defaultSelected="All Categories"
          v-model="selectedCategory"
          extraClass="mt-4"
        />
        <div>
          <MyInput v-model="search" placeholder="Search" class="w-[200px]! mt-4 rounded-r-none" />
          <Button @clickButton="handleSearch" extraClass="h-[42px] rounded-l-none rounded-r-md">Search</Button>
        </div>

      </div>
      <div
        v-if="loading"
        class="grid @min-[600px]:grid-cols-2 @min-[1000px]:grid-cols-3 @min-[1200px]:grid-cols-4 gap-4 mt-6"
      >
        <CardSkeleton v-for="n in 20" :key="n" />
      </div>
      <Error v-if="error" :error="error" />
      <div
        v-if="!loading && !error && tasks.length > 0"
        class="grid @min-[600px]:grid-cols-2 @min-[1000px]:grid-cols-3 @min-[1200px]:grid-cols-4 gap-4 mt-6"
      >
        <TaskCard
          v-for="task in tasks"
          :key="task.id"
          :image_url="task.image_url"
          :title="task.title"
          :id="task.id"
          :category="
            categories.find((cat) => cat.id === task?.category_id)?.name
          "
          :icon="
            categories.find((cat) => cat.id === task?.category_id)?.icon_url
          "
          :color="categories.find((cat) => cat.id === task?.category_id)?.color"
          :priority="task.priority"
          :status="task.completed ? 'completed' : 'pending'"
          :description="task.description"
        />
      </div>
      <div
        v-if="!loading && !error && tasks.length > 0"
        class="flex justify-center gap-4 mt-8 mb-12"
      >
        <Button
          @clickButton="handlePrevious"
          :disabled="skip === 0"
          :extraClass="skip === 0 ? 'bg-blue-100! cursor-not-allowed!' : ''"
        >
          Previous
        </Button>
        <Button
          @clickButton="handleNext"
          :disabled="tasks.length < 20"
          :extraClass="
            tasks.length < 20 ? 'bg-blue-100! cursor-not-allowed!' : ''
          "
        >
          Next
        </Button>
      </div>
      <p
        v-if="!loading && !error && tasks.length === 0"
        class="text-center mt-10 text-gray-500"
      >
        No tasks available.
      </p>
    </div>
  </div>
</template>
