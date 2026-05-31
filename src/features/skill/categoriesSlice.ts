import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { TCategory } from '../../shared/lib/types';
import { getCategoriesApi } from '../../shared/api/categoriesApi';

type CategoriesState = {
  categories: TCategory[];
  isLoading: boolean;
  error: string | null;
};

export const categoriesInitialState: CategoriesState = {
  categories: [],
  isLoading: false,
  error: null
};

export const fetchCategories = createAsyncThunk(
  'getCategories',
  getCategoriesApi
);

export const categoriesSlice = createSlice({
  name: 'categories',
  initialState: categoriesInitialState,
  reducers: {},
  selectors: {
    getCategories(state) {
      return state;
    },
    getCategoryById(state, id) {
      return state.categories.find((category) => category.id === id);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      });
  }
});

export default categoriesSlice;
export const { getCategoryById, getCategories } = categoriesSlice.selectors;
