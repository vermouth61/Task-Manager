<script setup>
defineProps({
  extraClass: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['clickButton']);
</script>

<template>
  <button
    @click="emit('clickButton')"
    :class="['px-4 py-2 cursor-pointer bg-blue-500 text-white rounded hover:bg-blue-600',
      extraClass,
    ]"
  >
    <slot></slot>
  </button>
</template>


