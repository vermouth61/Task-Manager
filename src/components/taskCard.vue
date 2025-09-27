<script setup>
import Badge from './ui/badge.vue';

defineProps({
  image_url: {
    type: String,
    default: "",
    required: true,
  },
  title: {
    type: String,
    default: "",
    required: true,
  },
  category: {
    type: String,
    default: "",
    required: true,
  },
  color: {
    type: String,
    default: "",
    required: true,
  },
  priority: {
    type: String,
    default: "",
    required: true,
  },
  status: {
    type: String,
    default: "",
    required: true,
  },
  description: {
    type: String,
    default: "",
    required: true,
  },
});
</script>

<template>
  <div class="p-4 flex-col rounded-md group cursor-pointer bg-white min-w-[300px]">
    <div class="h-fit overflow-hidden">
      <img :src="image_url" class="object-cover group-hover:scale-105 duration-500 rounded-md w-full" alt="" />
    </div>
    <h1 class="text-xl mt-2 text-gray-800 font-bold">{{ title }}</h1>
    <div class="flex gap-2 mt-2">
      <Badge :title="category" :color="color" />
      <Badge :title="priority" />
      <Badge :title="status" />
    </div>
    <p class="text-gray-500 mt-2">
      {{ description }}
    </p>
  </div>
</template>
