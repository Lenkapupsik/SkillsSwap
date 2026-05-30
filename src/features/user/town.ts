import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { TTown } from '../../shared/lib/types';
import { getTownsApi } from '../../shared/api/townsApi';

type TownState = {
  towns: TTown[];
  townsIsLoading: boolean;
  error: string | null;
};

const townInitialState: TownState = {
  towns: [],
  townsIsLoading: false,
  error: null
};

export const getTowns = createAsyncThunk('town/getTowns', getTownsApi);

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
      .addCase(getTowns.pending, (state) => {
        state.townsIsLoading = true;
        state.error = null;
      })
      .addCase(getTowns.fulfilled, (state, action) => {
        state.towns = action.payload;
        state.townsIsLoading = false;
        state.error = null;
      })
      .addCase(getTowns.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.townsIsLoading = false;
      });
  }
});
