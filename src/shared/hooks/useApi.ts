import { useState, useCallback } from 'react';
import { ApiResponse, ApiError, UseApiState, UseApiReturn } from '../../types';
import { apiService } from '../services/api';
import { log } from '../../config/env';

export function useApi<T = any>(
  apiCall: (...args: any[]) => Promise<ApiResponse<T>>,
  initialData: T | null = null
): UseApiReturn<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: initialData,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: any[]): Promise<T | null> => {
      setState(prev => ({ ...prev, loading: true, error: null }));

      try {
        const response = await apiCall(...args);
        
        if (response.success) {
          setState(prev => ({
            ...prev,
            data: response.data,
            loading: false,
            error: null,
          }));
          return response.data;
        } else {
          throw new Error(response.message || 'API call failed');
        }
      } catch (error) {
        const apiError: ApiError = {
          code: 'API_ERROR',
          message: error instanceof Error ? error.message : 'Unknown error',
          details: error,
        };

        setState(prev => ({
          ...prev,
          loading: false,
          error: apiError,
        }));

        return null;
      }
    },
    [apiCall]
  );

  const reset = useCallback(() => {
    setState({
      data: initialData,
      loading: false,
      error: null,
    });
  }, [initialData]);

  const setData = useCallback((data: T) => {
    setState(prev => ({ ...prev, data }));
  }, []);

  return {
    ...state,
    execute,
    reset,
    setData,
  };
}

export function useGet<T = any>(endpoint: string) {
  return useApi<T>(
    (config?: any) => {
      if (config?.mockData && config.features?.mockData) {
        log.debug(`Using mock data for GET ${endpoint}`);
        return apiService.mockGet<T>(endpoint, config.mockData);
      }
      return apiService.get<T>(endpoint, config);
    },
    null
  );
}

export function usePost<T = any>(endpoint: string) {
  return useApi<T>(
    (data?: any, config?: any) => apiService.post<T>(endpoint, data, config),
    null
  );
}

export function usePut<T = any>(endpoint: string) {
  return useApi<T>(
    (data?: any, config?: any) => apiService.put<T>(endpoint, data, config),
    null
  );
}

export function useDelete<T = any>(endpoint: string) {
  return useApi<T>(
    (config?: any) => apiService.delete<T>(endpoint, config),
    null
  );
}

export function useFormSubmit<T = any>(
  submitFunction: (data: any) => Promise<ApiResponse<T>>,
  onSuccess?: (data: T) => void,
  onError?: (error: ApiError) => void
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const submit = useCallback(
    async (data: any): Promise<T | null> => {
      setLoading(true);
      setError(null);

      try {
        const response = await submitFunction(data);
        
        if (response.success) {
          onSuccess?.(response.data);
          return response.data;
        } else {
          throw new Error(response.message || 'Submit failed');
        }
      } catch (err) {
        const apiError: ApiError = {
          code: 'SUBMIT_ERROR',
          message: err instanceof Error ? err.message : 'Submit failed',
          details: err,
        };

        setError(apiError);
        onError?.(apiError);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [submitFunction, onSuccess, onError]
  );

  return {
    submit,
    loading,
    error,
    resetError: () => setError(null),
  };
} 