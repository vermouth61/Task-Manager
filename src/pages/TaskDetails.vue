<script setup>
import { useRoute } from "vue-router";
import axios from "axios";
import { onMounted, ref } from "vue";
import store from "../store";
import Badge from "../components/ui/badge.vue";
import Button from "../components/ui/button.vue";
import placeholder from "../assets/placeholder.png";
const apiUrl = `https://${
  import.meta.env.VITE_SUPABASE_ID
}.supabase.co/rest/v1`;
const apiKey = import.meta.env.VITE_SUPABASE_KEY;
const apiHeaders = {
  apiKey: apiKey,
  Authorization: `Bearer ${apiKey}`,
};

const route = useRoute();
const id = route.params.id;

const task = ref(null);
const category = ref("");
const loading = ref(true);
const imageLoading = ref(true);
const currentImage = ref("");

onMounted(async () => {
  try {
    const { data } = await axios.get(`${apiUrl}/tasks?id=eq.${id}`, {
      headers: apiHeaders,
    });
    task.value = data[0];
    currentImage.value = task.value?.image_url || fallback;

    if (store.state.categories.list.length) {
      category.value = store.state.categories.list.find(
        (cat) => cat.id === task.value.category_id
      );
    } else {
      const { data: categories } = await axios.get(
        `${apiUrl}/categories?id=eq.${task.value.category_id}`,
        { headers: apiHeaders }
      );
      category.value = categories[0];
    }
  } catch (e) {
    console.error(e);
  } finally {
    loading.value = false;
  }
});

function handleImageLoad() {
  imageLoading.value = false;
}
</script>

<template>
  <div class="bg-gray-100 h-screen p-8">
    <div class="container mx-auto h-full flex flex-col justify-center">

      <div
        v-if="loading"
        class="mx-auto p-8 rounded-md shadow-md w-[500px] animate-pulse"
      >
        <div class="h-8 bg-gray-400 rounded w-2/3 mb-6"></div>
        <div class="h-64 bg-gray-400 rounded mb-6"></div>
        <div class="h-4 bg-gray-400 rounded w-1/2 mb-2"></div>
        <div class="h-4 bg-gray-400 rounded w-1/3 mb-6"></div>
        <div class="flex gap-4">
          <div class="h-10 w-24 bg-gray-400 rounded"></div>
          <div class="h-10 w-24 bg-gray-400 rounded"></div>
        </div>
      </div>
      <div v-else class="mx-auto p-8 rounded-md shadow-md">
         <Button type="outline" class="mb-4 w-fit" @click="$router.back()"
            >Back</Button
          >
        <h1 class="text-4xl font-bold text-gray-800 mb-4">
          {{ task.title }}
        </h1>

        <div
          class="mb-4 relative w-full h-64 bg-gray-200 rounded-md overflow-hidden"
        >
          <div
            v-if="imageLoading"
            class="absolute inset-0 bg-gray-400 animate-pulse"
          ></div>
          <img
            :src="task?.image_url || placeholder"
            @load="handleImageLoad"
            @error="$event.target.src = placeholder"
            class="w-full h-full object-cover rounded-md"
            alt="Task Image"
          />
        </div>

        <div class="flex justify-between p-4 mb-4 bg-white">
          <h1>Mark as {{ task.completed ? "Pending" : "Completed" }}</h1>

          <label class="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              v-model="task.completed"
              @change="
                () =>
                  store.dispatch('tasks/toggleCompletion', {
                    ...task,
                    completed: !task.completed,
                  })
              "
              class="sr-only peer"
            />
            <div
              class="relative w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-300 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-500 dark:peer-checked:bg-blue-500"
            ></div>
          </label>
        </div>

        <div>
          <h1 class="text-xl font-bold text-gray-800 mb-1">Notes</h1>
          <p v-if="task.description" class="text-gray-700 mb-6">
            {{ task.description }}
          </p>
          <p v-else class="text-gray-700 mb-6">No Description</p>
         
          <div class="flex justify-start gap-12 mb-6">
            <div>
              <h1 class="text-xl font-bold text-gray-800 mb-1">Category</h1>
              <Badge
                class="text-gray-700"
                :title="category.name"
                :color="category.color"
              />
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-800 mb-1">Priority</h1>
              <Badge
                v-if="task.priority"
                class="text-gray-700"
                :title="task.priority"
              />
              <p v-else class="text-gray-700">No Priority</p>
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-800 mb-1">Due Date</h1>
              <p v-if="task.due_date" class="text-gray-700">
                {{ task.due_date }}
              </p>
              <p v-else class="text-gray-700">Not Specified</p>
            </div>
          </div>

          <div class="flex justify-end gap-2 border-t border-gray-300 pt-5">
            <Button>Edit</Button>
            <Button type="dangerSecondary">Delete</Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
