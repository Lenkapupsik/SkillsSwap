import { combineSlices, configureStore } from '@reduxjs/toolkit';

import {
  useDispatch as dispatchHook,
  useSelector as selectorHook,
  type TypedUseSelectorHook
} from 'react-redux';
import authSlice from '../features/auth/authSlice';
import { townSlice } from '../features/user/town';
import { categoriesSlice } from '../features/skill/categoriesSlice';
import { subCategoriesSlice } from '../features/skill/subCategoriesSlice';

const rootReducer = combineSlices(
  authSlice,
  townSlice,
  categoriesSlice,
  subCategoriesSlice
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
