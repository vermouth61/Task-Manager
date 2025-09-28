<script setup>
import { computed, ref } from "vue";
import Badge from "./ui/badge.vue";
import placeholder from "../assets/placeholder.png";
const loading = ref(true);
const {icon,color} = defineProps({
  image_url: {
    type: String,
    default: "",
  },
  id: {
    type: Number,
    default: null,
  },
  title: {
    type: String,
    default: "",
  },
  category: {
    type: String,
    default: "",
  },
  color: {
    type: String,
    default: "",
  },
  priority: {
    type: String,
    default: "",
  },
  status: {
    type: String,
    default: "",
  },
  description: {
    type: String,
    default: "",
  },
  icon: {
    type: String,
    default: "",
  },
});
const coloredIcon = computed(() => icon.split('?')[0]+`?color=${encodeURIComponent(color)}`);
</script>

<template>
  <div
    class="p-4 flex-col rounded-md group cursor-pointer bg-white min-w-[300px]"
    @click="$router.push(`/tasks/${id}`)"
  >
    <div class="overflow-hidden relative">
      <div
        v-if="loading"
        role="status"
        class="space-y-8 animate-pulse md:space-y-0 md:space-x-8 rtl:space-x-reverse md:flex md:items-center"
      >
        <div
          class="flex items-center justify-center w-full h-70 bg-gray-100 rounded-sm sm:w-96 dark:bg-gray-400"
        >
          <svg
            class="w-10 h-10 text-gray-200 dark:text-gray-500"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 18"
          >
            <path
              d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z"
            />
          </svg>
        </div>
      </div>
      <img
        :src="image_url || placeholder"
        @load="loading = false"
        @error="$event.target.src = placeholder"
        loading="lazy"
        class="object-cover group-hover:scale-105 duration-500 rounded-md w-full"
        alt="Task Image"
      />
    </div>
    <h1 class="text-xl mt-2 text-gray-800 font-bold">{{ title }}</h1>
    <div class="flex flex-wrap gap-2 mt-2">
      
      <Badge :icon="coloredIcon" :title="category" :color="color" />
      <Badge :title="status" />
      <Badge :title="priority" />
    </div>
    <p class="text-gray-500 mt-4">
      {{ description }}
    </p>
  </div>
</template>
