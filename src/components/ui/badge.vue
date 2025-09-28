<script setup>
defineProps({
  title: {
    type: String,
    default: "",
    
  },
  color:{
    type: String,
    default: "",
  
  },
  icon: {
    type: String,
    default: "",
  },
});
</script>

<template>
  <div
    :class="[
      title === 'medium' || title === 'pending'
        ? 'bg-[#FEF9C3] text-[#854D0E]'
        : title === 'low' || title === 'completed'
        ? 'bg-[#DCFCE7] text-[#166534]'
        : title === 'high'
        ? 'bg-[#FEE2E2] text-[#991B1B]'
        : ``,
      'py-[4px] font-bold w-fit px-[16px] text-[14px] rounded-full',
    ]"
    :style="{
      backgroundColor: !['medium','low','high'].includes(title) ? color + '20' : undefined,
      color: color || undefined,
    }"
  >
    <img v-if="icon" :src="icon" class="inline mr-1 mb-1" />
    {{ title }}
  </div>
</template>


