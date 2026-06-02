import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getSkillbyIdApi, saveSkillApi } from '../../shared/api/skillApi';
import type { TSkill } from '../../shared/lib/types';

type SkillState = {
  skill: TSkill | null;
  isLoading: boolean;
  error: string | null;
};

export const skillInitialState: SkillState = {
  skill: null,
  isLoading: false,
  error: null
};

export const fetchSkill = createAsyncThunk('skill/fetchSkill', getSkillbyIdApi);

export const saveSkill = createAsyncThunk('skill/saveSkill', saveSkillApi);

export const skillSlice = createSlice({
  name: 'skill',
  initialState: skillInitialState,
  reducers: {},
  selectors: {
    getSkill(state) {
      return state;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSkill.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSkill.fulfilled, (state, action) => {
        state.skill = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchSkill.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      })
      .addCase(saveSkill.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(saveSkill.fulfilled, (state, action) => {
        state.skill = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(saveSkill.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      });
  }
});

export default skillSlice;
export const { getSkill } = skillSlice.selectors;
