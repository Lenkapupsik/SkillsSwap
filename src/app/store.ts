import { combineSlices, configureStore } from '@reduxjs/toolkit';

import {
  useDispatch as dispatchHook,
  useSelector as selectorHook,
  type TypedUseSelectorHook
} from 'react-redux';
import authSlice from '../features/auth/authSlice';
import { townSlice } from '../features/user/townSlice';
import { categoriesSlice } from '../features/skill/categoriesSlice';
import { subCategoriesSlice } from '../features/skill/subCategoriesSlice';
import { skillSlice } from '../features/skill/skillSlice';
import { messageSlice } from '../features/message/messageSlice';
import { usersSlice } from '../features/user/userSlice';
import { newSkillSlice } from '../features/skill/newSkillSlice';

const rootReducer = combineSlices(
  authSlice,
  townSlice,
  categoriesSlice,
  subCategoriesSlice,
  skillSlice,
  messageSlice,
  usersSlice,
  newSkillSlice
);

const store = configureStore({
  reducer: rootReducer,
  devTools: import.meta.env.MODE !== 'production'
});

export type RootState = ReturnType<typeof rootReducer>;

export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = () => dispatchHook();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export default store;
