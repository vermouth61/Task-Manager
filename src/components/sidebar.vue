<script setup>
import { ref, onMounted, onBeforeUnmount, computed, watch } from "vue";
import Button from "./ui/button.vue";
import Modal from "./ui/modal.vue";
import MyInput from "./ui/myInput.vue";
import Select from "./ui/select.vue";
import store from "../store";
import { priorities } from "../data";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

const isOpen = ref(false);
const isOpenModal = ref(false);
const title = ref("");
const titleError = ref("");
const selectedCategory = ref("All");
const selectedCategoryError = ref("");
const description = ref("");
const selectedPriority = ref("All");
const dueDate = ref("");
const categories = computed(() => store.state.categories.list);
const loading = computed(() => store.state.tasks.loading);
watch(title, () => {
  titleError.value = "";
});
watch(selectedCategory, () => {
  selectedCategoryError.value = "";
});
function toggleSidebar() {
  isOpen.value = !isOpen.value;
}

function handleResize() {
  if (window.innerWidth >= 768) {
    isOpen.value = false;
  }
}
const closeModal = () => {
  isOpenModal.value = false;
};
const openAddModal = () => {
  isOpenModal.value = true;
};
const addTask = () => {
  if (!title.value.trim()) {
    titleError.value = "please enter a title";
  } else if (title.value.length <= 2) {
    titleError.value = "Title must be more than 2 characters";
  } else if (title.value.length >= 255) {
    titleError.value = "Title must be less than 255 characters";
  }
  if (selectedCategory.value === "All") {
    selectedCategoryError.value = "please select a category";
  }
  if (!titleError.value && !selectedCategoryError.value) {
    const newTask = {
      title: title.value,
      category_id: +selectedCategory.value,
      description: description.value,
      priority:
        selectedPriority.value === "All" ? "low" : selectedPriority.value,
      due_date: dueDate.value ? dueDate.value : null,
    };
    store.dispatch("tasks/createTask", JSON.stringify(newTask)).then(() => {
      title.value = "";
      selectedCategory.value = "All";
      description.value = "";
      selectedPriority.value = "All";
      dueDate.value = "";
      isOpenModal.value = false;
      store.dispatch("tasks/fetchTasks", 0);
      closeModal();
      toast("Task added successfully!", {
        theme: "colored",
        type: "success",
        position: "top-center",
        transition: "slide",
        autoClose: 1500,
        dangerouslyHTMLString: true,
      });
    });
  }
};
onMounted(() => {
    store.dispatch("categories/fetchCategories");

  window.addEventListener("resize", handleResize);
  handleResize();
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
});
</script>

<template>
  <div class="flex h-screen">
    <aside
      class="hidden md:flex w-64 flex-col justify-between bg-white fixed left-0 top-0 h-full text-gray-900 py-8 px-5"
    >
      <div>
        <h2 class="text-xl font-bold mb-6">Task Manager</h2>
        <nav class="flex flex-col gap-4">
          <router-link
            to="/"
            exact-active-class="font-bold bg-[#eff1ff] text-blue-500"
            class="hover:bg-[#eff1ff] hover:text-blue-500 duration-300 p-2 rounded-md"
            >All</router-link
          >
          <router-link
            to="/today"
            exact-active-class="font-bold bg-[#eff1ff] text-blue-500"
            class="hover:bg-[#eff1ff] hover:text-blue-500 duration-300 p-2 rounded-md"
            >Today</router-link
          >
          <router-link
            to="/upcoming"
            exact-active-class="font-bold bg-[#eff1ff] text-blue-500"
            class="hover:bg-[#eff1ff] hover:text-blue-500 duration-300 p-2 rounded-md"
            >Upcoming</router-link
          >
          <router-link
            to="/completed"
            exact-active-class="font-bold bg-[#eff1ff] text-blue-500"
            class="hover:bg-[#eff1ff] hover:text-blue-500 duration-300 p-2 rounded-md"
            >Completed</router-link
          >
        </nav>
      </div>
      <div>
        <Button v-if="$route.name==='All' || $route.name==='TaskDetails'" @clickButton="openAddModal" extra-class="w-full"
          >New Task</Button
        >
      </div>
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
            <router-link
              to="/"
              exact-active-class="font-bold bg-[#eff1ff] text-blue-500"
              class="hover:bg-[#eff1ff] hover:text-blue-500 duration-300 p-2 rounded-md"
              >All</router-link
            >
            <router-link
              to="/today"
              exact-active-class="font-bold bg-[#eff1ff] text-blue-500"
              class="hover:bg-[#eff1ff] hover:text-blue-500 duration-300 p-2 rounded-md"
              >Today</router-link
            >
            <router-link
              to="/upcoming"
              exact-active-class="font-bold bg-[#eff1ff] text-blue-500"
              class="hover:bg-[#eff1ff] hover:text-blue-500 duration-300 p-2 rounded-md"
              >Upcoming</router-link
            >
            <router-link
              to="/completed"
              exact-active-class="font-bold bg-[#eff1ff] text-blue-500"
              class="hover:bg-[#eff1ff] hover:text-blue-500 duration-300 p-2 rounded-md"
              >Completed</router-link
            >
          </nav>
        </div>
      </aside>
    </transition>

    <div class="flex-1 md:ml-64">
      <div class="md:hidden bg-gray-900 w-full fixed z-40 top-0">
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
  <Modal :isOpen="isOpenModal" @closeModal="closeModal" title="Add New Task">
    <div class="mt-4 mb-6">
      <div class="mb-2">
        <label class="block mb-1 font-medium" for="title"
          >Title <span class="text-red-500">*</span></label
        >
        <MyInput id="title" placeholder="Task Title" v-model="title" />
        <span v-if="titleError" class="text-red-500 text-md p-2">{{
          titleError
        }}</span>
      </div>
      <div class="mb-2">
        <label class="block mb-1 font-medium" for="category"
          >Category <span class="text-red-500">*</span></label
        >
        <Select
          :options="categories"
          defaultSelected="All Categories"
          v-model="selectedCategory"
          extraClass="w-full"
          svgClass="translate-x-[375px] translate-y-[0px]!"
        />
        <span v-if="selectedCategoryError" class="text-red-500 text-md p-2">{{
          selectedCategoryError
        }}</span>
      </div>
      <div class="mb-2">
        <label class="block mb-1 font-medium" for="description"
          >Description
        </label>
        <textarea
          class="p-2 placeholder:text-[#666D80] w-full border-[1px] border-[#7D889D] bg-[#F6F8FA] rounded-lg focus:outline-blue-500"
          id="description"
          placeholder="Task Description"
          v-model="description"
        />
      </div>
      <div class="mb-2">
        <label class="block mb-1 font-medium" for="priority">Priority </label>
        <Select
          :options="priorities"
          defaultSelected="All Priorities"
          v-model="selectedPriority"
          extraClass="w-full"
          svgClass="translate-x-[375px] translate-y-[0px]!"
        />
      </div>
      <div class="mb-2">
        <label class="block mb-1 font-medium" for="due-date">Due Date </label>
        <input
          type="date"
          class="p-2 placeholder:text-[#666D80] w-full border-[1px] border-[#7D889D] bg-[#F6F8FA] rounded-lg focus:outline-blue-500"
          id="due-date"
          v-model="dueDate"
        />
      </div>
    </div>
    <div class="flex gap-2 mt-4">
      <Button
        @clickButton="addTask"
        :extraClass="loading ? 'bg-blue-200! w-[61px] cursor-not-allowed!' : ''"
        :disabled="loading"
        ><div v-if="loading" role="status">
          <svg
            aria-hidden="true"
            class="inline w-6 h-6 text-gray-200 animate-spin dark:text-gray-100 fill-gray-100 dark:fill-gray-500"
            viewBox="0 0 100 101"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
              fill="currentColor"
            />
            <path
              d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
              fill="currentFill"
            />
          </svg>
        </div>
        {{ loading ? "" : "Add" }}</Button
      >

      <Button
        @clickButton="closeModal"
        extraClass="bg-gray-400 hover:bg-gray-500"
        >Cancel</Button
      >
    </div>
  </Modal>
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
