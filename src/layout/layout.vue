<script setup>
import Sidebar from "../components/sidebar.vue";
import { useRoute, useRouter } from "vue-router";
import { computed, onBeforeUnmount, onMounted } from "vue";

const route = useRoute();
const router = useRouter();


const handleKeydown=(e)=> {

  if (e.key === "ArrowRight") {
    next();
  } else if (e.key === "ArrowLeft") {
    prev();
  }

  if (e.key === "1") router.push({ name: "All" });
  if (e.key === "2") router.push({ name: "Today" });
  if (e.key === "3") router.push({ name: "Upcoming" });
  if (e.key === "4") router.push({ name: "Completed" });
}

const next=()=> {
  const pages = ["All", "Today", "Upcoming", "Completed"];
  let idx = pages.indexOf(route.name);
  if (idx < pages.length - 1) {
    router.push({ name: pages[idx + 1] });
  }
}

const prev=()=> {
  const pages = ["All", "Today", "Upcoming", "Completed"];
  let idx = pages.indexOf(route.name);
  if (idx > 0) {
    router.push({ name: pages[idx - 1] });
  }
}

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
});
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
