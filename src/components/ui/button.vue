<script setup>
defineProps({
  extraClass: {
    type: String,
    default: "",
  },
  type: {
    type: String,
    default: "primary",
  },
});
const emit = defineEmits(["clickButton"]);
</script>

<template>
  <button
    @click="emit('clickButton')"
    :class="[type==='primary' ? 'bg-blue-500 text-white rounded hover:bg-blue-600' : type==='dangerSecondary'?' bg-transparent border border-red-500 text-red-500 hover:bg-red-500 rounded font-[500] hover:text-white' :type==='danger' ? 'bg-red-500 text-white rounded hover:bg-red-600' :type==='outline' ? 'bg-transparent border border-gray-500 text-gray-500 hover:bg-gray-500 rounded font-[500] hover:text-white':'' ,'px-4 py-2 duration-300 cursor-pointer',
      extraClass,
    ]"
  >
    <slot></slot>
  </button>
</template>
