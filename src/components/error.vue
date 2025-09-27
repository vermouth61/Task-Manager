<script setup>
defineProps({
  error: {
    type: String,
    default: "",
    required: false,
  },
});
</script>

<template>
  <h1 class="text-red-500 h-screen text-center mt-10 text-4xl">{{ error }}</h1>
</template>
