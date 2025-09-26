<script setup>
import { computed, onMounted } from 'vue';
import { useStore } from 'vuex';

const store = useStore();

onMounted(() => {
  store.dispatch('tasks/fetchTasks');
  store.dispatch('categories/fetchCategories');
});
const tasks = computed(() => store.state.tasks.list);
const loading = computed(() => store.state.tasks.loading || store.state.categories.loading);
const error = computed(() => store.state.tasks.error || store.state.categories.error);

</script>

<template>

</template>




