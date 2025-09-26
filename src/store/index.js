
import tasks from "./modules/tasks";
import categories from "./modules/categories";
import { createStore } from "vuex";

export default createStore({ 
  modules: {
    tasks,
    categories,
  },
});