<script setup>
defineProps({
  modelValue: {
    type: [String, Boolean],
    required: true,
  },
  extraClass: {
    type: String,
    default: '',
  },
});
defineEmits(['update:modelValue']);
</script>
<template>
  <input
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
    :class="[
      'p-2 placeholder:text-[#666D80] w-full border-[1px] border-[#7D889D] bg-[#F6F8FA] rounded-lg focus:outline-blue-500',
      extraClass,
    ]"
  />
</template>
