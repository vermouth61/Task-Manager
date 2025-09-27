import axios from "axios";

const apiUrl = `https://${
  import.meta.env.VITE_SUPABASE_ID
}.supabase.co/rest/v1/categories?order=name.asc`;
const apiKey = import.meta.env.VITE_SUPABASE_KEY;
const apiHeaders = {
  apiKey: apiKey,
  Authorization: `Bearer ${apiKey}`,
};

export default {
  namespaced: true,
  state: () => ({
    list: [],
    loading: false,
    error: null,
  }),
  mutations: {
    setCategories(state, categories) {
      state.list = categories;
    },setLoading(state, value) {
      state.loading = value;
    },
    setError(state, value) {
      state.error = value;
    },
  },
  actions: {
    async fetchCategories({ commit }) {
      commit("setLoading", true);
      commit("setError", null);
      try {
        const { data } = await axios.get(apiUrl, { headers: apiHeaders });
        commit("setCategories", data);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
  },
};