<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  options: {
    type: Array,
    required: true,
    default: [],
  },
  defaultSelected: {
    type: String,
    default: '',
    required: true,
  },
  modelValue: [String, Number],
  extraClass: {
    type: String,
    default: '',
  },
  svgClass: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const selected = ref(props.modelValue)
const isOpen = ref(false)

watch(selected, (val) => {
  emit('update:modelValue', val)
})
</script>

<template>
  <div class="relative">
    <select
      v-model="selected"
      :class="[extraClass, 'appearance-none w-[200px] border-[1px] text-[#666D80] rounded-lg p-[10px] pl-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500']"
      @focus="isOpen = true"
      @blur="isOpen = false"
    >
      <option value="All" selected>{{ defaultSelected }}</option>
      <option
        v-for="option in options"
        :key="option.id"
        :value="`${option.id}`"
      >
        {{ option.name }}
      </option>
    </select>

    <div
      :class="['pointer-events-none absolute translate-x-44 translate-y-[15%] inset-y-0  flex items-center transition-transform duration-200', svgClass,{ 'rotate-180': isOpen }]"
    >
      <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" stroke-width="2"
        viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  </div>
</template>
