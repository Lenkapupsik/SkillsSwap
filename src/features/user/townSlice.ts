import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { TTown } from '../../shared/lib/types';
import { getTownsApi } from '../../shared/api/townsApi';

type TownState = {
  towns: TTown[];
  isLoading: boolean;
  error: string | null;
};

const townInitialState: TownState = {
  towns: [],
  isLoading: false,
  error: null
};

export const fetchTowns = createAsyncThunk('town/getTowns', getTownsApi);

export const townSlice = createSlice({
  name: 'towns',
  initialState: townInitialState,
  reducers: {},
  selectors: {
    getTowns(state) {
      return state;
    },
    getTownById(state, id) {
      return state.towns.find((town) => town.id === id);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTowns.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTowns.fulfilled, (state, action) => {
        state.towns = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchTowns.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      });
  }
});

export default townSlice;
export const { getTownById, getTowns } = townSlice.selectors;
