<script setup>
import { useRoute, useRouter } from "vue-router";
import { computed, onMounted, ref } from "vue";
import store from "../store";
import Badge from "../components/ui/badge.vue";
import Button from "../components/ui/button.vue";
import placeholder from "../assets/placeholder.png";
import TaskSkeleton from "../components/taskSkeleton.vue";
import MyInput from "../components/ui/myInput.vue";
import Select from "../components/ui/select.vue";
import { priorities } from "../data";
import Modal from "../components/ui/modal.vue";
import Error from "../components/error.vue";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

const route = useRoute();
const id = route.params.id;
const isOpenEditModal = ref(false);
const isOpenDeleteModal = ref(false);
const imageLoading = ref(true);
const initialLoading = ref(true);
const titleError = ref("");
const selectedCategoryError = ref("");
const tempEditTask = ref(null);
const router = useRouter();
onMounted(async () => {
  await store.dispatch("tasks/getTask", id);
  initialLoading.value = false;
});

const loading = computed(
  () => store.state.tasks.loading || store.state.categories.loading
);
const error = computed(
  () => store.state.tasks.error || store.state.categories.error
);
const task = computed(() => store.state.tasks.singleTask);
const category = computed(() =>
  store.state.categories.list.find((cat) => cat.id === task.value.category_id)
);
const coloredIcon = computed(() => category.value.icon_url.split('?')[0]+`?color=${encodeURIComponent(category.value.color)}`);


function handleImageLoad() {
  imageLoading.value = false;
}
const openEditModal = () => {
  tempEditTask.value = { ...task.value };
  isOpenEditModal.value = true;
};
const openDeleteModal = () => {
  isOpenDeleteModal.value = true;
};
const closeModal = () => {
  isOpenEditModal.value = false;
  isOpenDeleteModal.value = false;
};

const editTask = () => {
  if (!tempEditTask.value.title.trim()) {
    titleError.value = "please enter a title";
  } else if (tempEditTask.value.title.length <= 2) {
    titleError.value = "Title must be more than 2 characters";
  } else if (tempEditTask.value.title.length >= 255) {
    titleError.value = "Title must be less than 255 characters";
  }
  if (tempEditTask.value.category_id === "All") {
    selectedCategoryError.value = "please select a category";
  }
  if (!titleError.value && !selectedCategoryError.value) {
    store.dispatch("tasks/updateTask", tempEditTask.value).then(() => {
      closeModal();
      toast("Task updated successfully!", {
        theme: "colored",
        type: "success",
        position: "top-center",
        transition: "slide",
        autoClose: 1500,
        dangerouslyHTMLString: true,
      });
      store.dispatch("tasks/getTask", id);
    });
  }
};
const deleteTask = () => {
  store.dispatch("tasks/deleteTask", id).then(() => {
    toast("Task deleted successfully!", {
      theme: "colored",
      type: "success",
      position: "top-center",
      transition: "slide",
      autoClose: 1500,
      dangerouslyHTMLString: true,
    });
    setTimeout(() => {
     router.push("/");
    }, 1500);
    closeModal();
  });
};
</script>

<template>
  <div class="bg-gray-100 h-screen p-8">
    <div class="container mx-auto h-full flex flex-col justify-center">
      <TaskSkeleton v-if="initialLoading" />
      <Error v-else-if="error" :message="error" />
      <div
        v-if="!initialLoading && !error && task"
        class="mx-auto p-8 rounded-md shadow-md"
      >
        <Button type="outline" class="mb-4 w-fit" @click="$router.back()"
          >Back</Button
        >
        <h1 class="text-4xl font-bold text-gray-800 mb-4">
          {{ task.title }}
        </h1>

        <div
          class="mb-4 relative w-full h-64 bg-gray-200 rounded-md overflow-hidden"
        >
          <div
            v-if="imageLoading"
            class="absolute inset-0 bg-gray-400 animate-pulse"
          ></div>
          <img
            :src="task?.image_url || placeholder"
            @load="handleImageLoad"
            @error="$event.target.src = placeholder"
            class="w-full h-full object-cover rounded-md"
            alt="Task Image"
          />
        </div>

        <div class="flex justify-between p-4 mb-4 bg-white">
          <h1>Mark as {{ task.completed ? "Pending" : "Completed" }}</h1>

          <label class="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              v-model="task.completed"
              @change="
                () =>
                  store.dispatch('tasks/toggleCompletion', {
                    ...task,
                    completed: !task.completed,
                  })
              "
              class="sr-only peer"
            />
            <div
              class="relative w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-300 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-500 dark:peer-checked:bg-blue-500"
            ></div>
          </label>
        </div>

        <div>
          <h1 class="text-xl font-bold text-gray-800 mb-1">Notes</h1>
          <p v-if="task.description" class="text-gray-700 mb-6">
            {{ task.description }}
          </p>
          <p v-else class="text-gray-700 mb-6">No Description</p>

          <div class="flex justify-start gap-12 mb-6">
            <div>
              <h1 class="text-xl font-bold text-gray-800 mb-1">Category</h1>
              <Badge
                class="text-gray-700"
                :icon="coloredIcon"
                :title="category.name"
                :color="category.color"
              />
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-800 mb-1">Priority</h1>
              <Badge
                v-if="task.priority"
                class="text-gray-700"
                :title="task.priority"
              />
              <p v-else class="text-gray-700">No Priority</p>
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-800 mb-1">Due Date</h1>
              <p v-if="task.due_date" class="text-gray-700">
                {{ task.due_date }}
              </p>
              <p v-else class="text-gray-700">Not Specified</p>
            </div>
          </div>

          <div class="flex justify-end gap-2 border-t border-gray-300 pt-5">
            <Button @clickButton="openEditModal">Edit</Button>
            <Button type="dangerSecondary" @clickButton="openDeleteModal"
              >Delete</Button
            >
          </div>
        </div>
      </div>
    </div>
    <!-- Delete Modal -->
    <Modal
      v-if="task"
      :isOpen="isOpenDeleteModal"
      @closeModal="closeModal"
      title="Delete Task"
    >
      <div class="mt-4 mb-6">
        <p>Are you sure you want to delete this task?</p>
      </div>
      <div class="flex gap-2 mt-4">
        <Button
          @clickButton="deleteTask"
          type="danger"
          :extraClass="
            loading ? 'bg-red-200! w-[61px] cursor-not-allowed!' : ''
          "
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
          {{ loading ? "" : "Delete" }}</Button
        >

        <Button
          @clickButton="closeModal"
          extraClass="bg-gray-400 hover:bg-gray-500"
          >Cancel</Button
        >
      </div>
    </Modal>
    <!-- Edit Modal -->
    <Modal
      v-if="task"
      :isOpen="isOpenEditModal"
      @closeModal="closeModal"
      title="Edit Task"
    >
      <div class="mt-4 mb-6">
        <div class="mb-2">
          <label class="block mb-1 font-medium" for="title">Title</label>
          <MyInput
            id="title"
            placeholder="Task Title"
            @input="titleError = ''"
            v-model="tempEditTask.title"
          />
          <span v-if="titleError" class="text-red-500 text-md p-2">{{
            titleError
          }}</span>
        </div>
        <div class="mb-2">
          <label class="block mb-1 font-medium" for="category">Category</label>
          <Select
            :options="store.state.categories.list"
            defaultSelected="All Categories"
            @change="selectedCategoryError = ''"
            v-model="tempEditTask.category_id"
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
            v-model="tempEditTask.description"
          />
        </div>
        <div class="mb-2">
          <label class="block mb-1 font-medium" for="priority">Priority </label>
          <Select
            :options="priorities"
            defaultSelected="All Priorities"
            v-model="tempEditTask.priority"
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
            v-model="tempEditTask.due_date"
          />
        </div>
      </div>
      <div class="flex gap-2 mt-4">
        <Button
          @clickButton="editTask"
          :extraClass="
            loading ? 'bg-blue-200! w-[61px] cursor-not-allowed!' : ''
          "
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
          {{ loading ? "" : "Edit" }}</Button
        >

        <Button
          @clickButton="closeModal"
          extraClass="bg-gray-400 hover:bg-gray-500"
          >Cancel</Button
        >
      </div>
    </Modal>
  </div>
</template>
