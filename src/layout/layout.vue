<script setup>
import Sidebar from "../components/sidebar.vue";
import { useRoute } from "vue-router";
import { computed } from "vue";

const route = useRoute();

const transitionName = computed(() => route.meta.transition || "fade-slide");
</script>

<template>
  <Sidebar>
    <router-view  v-slot="{ Component }">
      <transition :name="transitionName" mode="out-in">
        <component :key="$route.fullPath" :is="Component" />
      </transition>
    </router-view>
  </Sidebar>
</template>

<style>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.35s ease;
  position: absolute;
  width: 100%;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.35s ease;
  position: absolute;
  width: 100%;
}
.slide-left-enter-from {
  opacity: 0;
  transform: translateX(30px);
}
.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.35s ease;
  position: absolute;
  width: 100%;
}
.slide-right-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}
.slide-right-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
