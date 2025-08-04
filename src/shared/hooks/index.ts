import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import { useTheme } from '../../theme';
import { AppDispatch, RootState } from '../../types';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export { useTheme };

export const useAppState = () => {
  return useAppSelector((state) => state);
};

export const useHomeState = () => {
  return useAppSelector((state) => state.home);
};

export const useDetailState = () => {
  return useAppSelector((state) => state.detail);
};

export { useApi, useGet, usePost, usePut, useDelete, useFormSubmit } from './useApi'; 