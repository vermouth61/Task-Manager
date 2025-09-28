import axios from "axios";

const apiUrl = `https://${
  import.meta.env.VITE_SUPABASE_ID
}.supabase.co/rest/v1/tasks`;
const apiKey = import.meta.env.VITE_SUPABASE_KEY;
const apiHeaders = {
  apiKey: apiKey,
  Authorization: `Bearer ${apiKey}`,
};

export default {
  namespaced: true,
  state: () => ({
    list: [],
    singleTask: null,
    loading: false,
    error: null,
  }),
  mutations: {
    setTasks(state, tasks) {
      state.list = tasks;
    },
    setSingleTask(state, task) {
      state.singleTask = task;
    },
    setFilteredListByCategory(state, tasks) {
      state.filteredListByCategory = tasks;
    },
    setTodayTasks(state, tasks) {
      state.todayTasks = tasks;
    },
    updateTask(state, updatedTask) {
      const index = state.list.findIndex((task) => task.id === updatedTask.id);
      if (index !== -1) {
        state.list[index] = updatedTask;
      }
    },
    deleteTask(state, taskId) {
      state.list = state.list.filter((task) => task.id !== taskId);
    },
    setLoading(state, value) {
      state.loading = value;
    },
    setError(state, value) {
      state.error = value;
    },
  },
  actions: {
    async fetchTasks({ commit }, skip) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.get(
          `${apiUrl}?limit=20&offset=${skip}&order=created_at.desc`,
          { headers: apiHeaders }
        );
        commit("setTasks", data);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async fetchTodayTasks({ commit }, { skip , dueDate}) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.get(
          `${apiUrl}?limit=20&offset=${skip}&order=created_at.desc&due_date=eq.${dueDate}`,
          { headers: apiHeaders }
        );
        commit("setTasks", data);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async fetchUpcomingTasks({ commit }, { skip , dueDate}) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.get(
          `${apiUrl}?limit=20&offset=${skip}&order=created_at.desc&due_date=gt.${dueDate}`,
          { headers: apiHeaders }
        );
        commit("setTasks", data);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async fetchFilteredTodayTasks({ commit }, { skip , dueDate, categoryId }) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.get(
          `${apiUrl}?category_id=eq.${categoryId}&limit=20&offset=${skip}&order=created_at.desc&due_date=eq.${dueDate}`,
          { headers: apiHeaders }
        );
        commit("setTasks", data);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async fetchFilteredUpcomingTasks({ commit }, { skip , dueDate, categoryId }) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.get(
          `${apiUrl}?category_id=eq.${categoryId}&limit=20&offset=${skip}&order=created_at.desc&due_date=gt.${dueDate}`,
          { headers: apiHeaders }
        );
        commit("setTasks", data);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async getTask({ commit }, id) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.get(`${apiUrl}?id=eq.${id}`, {
          headers: apiHeaders,
        });
        commit("setSingleTask", data[0]);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async fetchFilteredTasks({ commit }, { categoryId, skip }) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.get(
          `${apiUrl}?category_id=eq.${categoryId}&limit=20&offset=${skip}&order=created_at.desc`,
          { headers: apiHeaders }
        );
        commit("setTasks", data);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async createTask({ commit }, task) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.post(apiUrl, task, {
          headers: {
            ...apiHeaders,
            "Content-Type": "application/json",
            Prefer: "return=representation",
          },
        });
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async updateTask({ commit }, task) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.patch(`${apiUrl}?id=eq.${task.id}`, task, {
          headers: {
            ...apiHeaders,
            "Content-Type": "application/json",
            Prefer: "return=representation",
          },
        });
        commit("updateTask", data);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async deleteTask({ commit }, taskId) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        await axios.delete(`${apiUrl}?id=eq.${taskId}`, {
          headers: apiHeaders,
        });
        commit("deleteTask", taskId);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async toggleCompletion({ dispatch }, task) {
      await dispatch("updateTask", {
        ...task,
        completed: !task.completed,
      });
    },
  },
};
