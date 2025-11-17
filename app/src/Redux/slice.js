import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "posts",
  initialState: {
    posts: [],
    page: 1,
    perPage: 6,
    loading: true,
  },
  reducers: {
    setPosts: (state, action) => {
      state.posts = action.payload;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    removePost: (state, action) => {
      const idToRemove = action.payload;
      state.posts = state.posts.filter(post => post.id !== idToRemove);

      // Ensure page is valid
      const totalPages = Math.ceil(state.posts.length / state.perPage);
      if (state.page > totalPages) {
        state.page = totalPages > 0 ? totalPages : 1;
      }
    },
    stopLoading: (state) => {
      state.loading = false;
    },
  },
});

export const { setPosts, setPage, removePost, stopLoading } = slice.actions;
export default slice.reducer;
