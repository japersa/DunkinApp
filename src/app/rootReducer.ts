import { combineReducers } from '@reduxjs/toolkit';
import homeReducer from '../features/home/homeSlice';
import detailReducer from '../features/detail/detailSlice';

const rootReducer = combineReducers({
  home: homeReducer,
  detail: detailReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer; 