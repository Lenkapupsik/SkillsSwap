import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { TSubcategory } from '../../shared/lib/types';
import { getSubCategoriesApi } from '../../shared/api/subcategoriesApi';

type SubCategoriesState = {
  subCategories: TSubcategory[];
  isLoading: boolean;
  error: string | null;
};

export const subCategoriesInitialState: SubCategoriesState = {
  subCategories: [],
  isLoading: false,
  error: null
};

export const fetchSubCategories = createAsyncThunk(
  'subCategories/getSubCategories',
  getSubCategoriesApi
);

export const subCategoriesSlice = createSlice({
  name: 'subCategories',
  initialState: subCategoriesInitialState,
  reducers: {},
  selectors: {
    getSubCategories(state) {
      return state;
    },
    getSubCategoryById(state, id) {
      return state.subCategories.find((subcategory) => subcategory.id === id);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSubCategories.fulfilled, (state, action) => {
        state.subCategories = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchSubCategories.rejected, (state, action) => {
        ((state.isLoading = false),
          (state.error = action.error.message as string));
      });
  }
});

export default subCategoriesSlice;
export const { getSubCategoryById, getSubCategories } =
  subCategoriesSlice.selectors;
