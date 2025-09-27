<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const isOpen = ref(false);

function toggleSidebar() {
  isOpen.value = !isOpen.value;
}

function handleResize() {
  if (window.innerWidth >= 768) {
    isOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener("resize", handleResize);
  handleResize();
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
});
</script>

<template>
  <div class="flex h-screen">
    <aside class="hidden md:flex w-64 flex-col bg-white fixed left-0 top-0 h-full text-gray-900 py-8 px-5">
      <h2 class="text-xl font-bold mb-6">Task Manager</h2>
      <nav class="flex flex-col gap-4">
        <router-link to="/" exact-active-class="font-bold bg-[#eff1ff] text-[#607afb]" class="hover:bg-[#eff1ff] hover:text-[#607afb] duration-300 p-2 rounded-md"
          >All</router-link
        >
        <router-link to="/today" exact-active-class="font-bold bg-[#eff1ff] text-[#607afb]" class="hover:bg-[#eff1ff] hover:text-[#607afb] duration-300 p-2 rounded-md"
          >Today</router-link
        >
        <router-link to="/upcoming" exact-active-class="font-bold bg-[#eff1ff] text-[#607afb]" class="hover:bg-[#eff1ff] hover:text-[#607afb] duration-300 p-2 rounded-md"
          >Upcoming</router-link
        >
        <router-link to="/completed" exact-active-class="font-bold bg-[#eff1ff] text-[#607afb]" class="hover:bg-[#eff1ff] hover:text-[#607afb] duration-300 p-2 rounded-md"
          >Completed</router-link
        >
      </nav>
    </aside>

    <transition name="slide">
      <aside v-if="isOpen" class="fixed inset-0 z-50 flex">
        <div class="fixed inset-0" @click="toggleSidebar"></div>

        <div class="relative w-64 bg-white text-gray-900 p-4 z-50">
          <button
            class="absolute top-3 right-3 text-gray-900"
            @click="toggleSidebar"
          >
            ✕
          </button>
          <h2 class="text-xl font-bold mb-6">Task manager</h2>
          <nav class="flex flex-col gap-4">
             <router-link to="/" exact-active-class="font-bold bg-[#eff1ff] text-[#607afb]" class="hover:bg-[#eff1ff] hover:text-[#607afb] duration-300 p-2 rounded-md"
          >All</router-link
        >
        <router-link to="/today" exact-active-class="font-bold bg-[#eff1ff] text-[#607afb]" class="hover:bg-[#eff1ff] hover:text-[#607afb] duration-300 p-2 rounded-md"
          >Today</router-link
        >
        <router-link to="/upcoming" exact-active-class="font-bold bg-[#eff1ff] text-[#607afb]" class="hover:bg-[#eff1ff] hover:text-[#607afb] duration-300 p-2 rounded-md"
          >Upcoming</router-link
        >
        <router-link to="/completed" exact-active-class="font-bold bg-[#eff1ff] text-[#607afb]" class="hover:bg-[#eff1ff] hover:text-[#607afb] duration-300 p-2 rounded-md"
          >Completed</router-link
        >
          </nav>
        </div>
      </aside>
    </transition>

    <div class="flex-1 md:ml-64">
        <div class="md:hidden bg-gray-900 w-full fixed top-0 ">
            <button
              class="md:hidden mb-4 m-4 p-2 hover:bg-gray-700 cursor-pointer text-white rounded-md"
              @click="toggleSidebar"
            >
              ☰ Menu
            </button>

        </div>
      <div class="py-2 md:mt-0 mt-10">
          <slot></slot>

      </div>
    </div>
  </div>
</template>

<style>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from {
  transform: translateX(-100%);
}
.slide-leave-to {
  transform: translateX(-100%);
}
</style>
