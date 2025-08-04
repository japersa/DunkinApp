import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from 'axios';
import { ApiResponse, ApiError, ApiRequestConfig } from '../../types';
import { authService } from './auth';
import { AuthTokens, RefreshTokenResponse } from '../../types';
import { config, log } from '../../config/env';

class ApiService {
  private axiosInstance: AxiosInstance;
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (value: unknown) => void;
    reject: (error: unknown) => void;
  }> = [];

  constructor(baseURL?: string) {
    this.axiosInstance = axios.create({
      baseURL: baseURL || config.api.baseUrl,
      timeout: config.api.timeout,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });

    log.info('API Service initialized', {
      baseURL: this.axiosInstance.defaults.baseURL,
      timeout: this.axiosInstance.defaults.timeout,
      environment: config.env,
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    this.axiosInstance.interceptors.request.use(
      async (requestConfig) => {
        const token = await this.getAccessToken();
        if (token) {
          if (requestConfig.headers && typeof (requestConfig.headers as any).set === 'function') {
            requestConfig.headers.set('Authorization', `Bearer ${token}`);
          } else {
            (requestConfig.headers as Record<string, string>).Authorization = `Bearer ${token}`;
          }
        }
        return requestConfig;
      },
      (error) => Promise.reject(error)
    );

    this.axiosInstance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as any;

        if (error.response?.status === 401 && !originalRequest._retry) {
          if (this.isRefreshing) {
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            })
              .then((token) => {
                originalRequest.headers = {
                  ...originalRequest.headers,
                  Authorization: `Bearer ${token}`,
                };
                return this.axiosInstance(originalRequest);
              })
              .catch((err) => Promise.reject(err));
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            const refreshToken = await this.getRefreshToken();
            if (!refreshToken) throw new Error('No refresh token available');

            const { accessToken, refreshToken: newRefreshToken, expiresIn } =
              await this.refreshAccessToken(refreshToken);

            await this.setTokens({ accessToken, refreshToken: newRefreshToken, expiresIn, tokenType: 'Bearer' });
            this.processQueue(null, accessToken);

            originalRequest.headers = {
              ...originalRequest.headers,
              Authorization: `Bearer ${accessToken}`,
            };
            return this.axiosInstance(originalRequest);
          } catch (refreshError) {
            this.processQueue(refreshError, null);
            await this.clearTokens();
            throw refreshError;
          } finally {
            this.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      }
    );
  }

  private processQueue(error: any, token: string | null): void {
    this.failedQueue.forEach(({ resolve, reject }) =>
      error ? reject(error) : resolve(token)
    );
    this.failedQueue = [];
  }

  private async refreshAccessToken(refreshToken: string): Promise<RefreshTokenResponse> {
    try {
      const response = await axios.post(
        `${this.axiosInstance.defaults.baseURL}/auth/refresh`,
        { refreshToken }
      );
      return response.data;
    } catch {
      throw new Error('Failed to refresh token');
    }
  }

  private async getAccessToken(): Promise<string | null> {
    return authService.getAccessToken();
  }

  private async getRefreshToken(): Promise<string | null> {
    return authService.getRefreshToken();
  }

  private async setTokens(tokens: AuthTokens): Promise<void> {
    await authService.setTokens(tokens);
  }

  private async clearTokens(): Promise<void> {
    await authService.clearTokens();
  }

  public async setAuthToken(token: string): Promise<void> {
    await this.setTokens({
      tokenType: 'Bearer',
      accessToken: token,
      refreshToken: '',
      expiresIn: 3600,
    });
  }

  public async removeAuthToken(): Promise<void> {
    await this.clearTokens();
  }

  async get<T>(endpoint: string, reqConfig?: ApiRequestConfig): Promise<ApiResponse<T>> {
    try {
      log.debug(`API GET request to: ${endpoint}`);
      const response = await this.axiosInstance.get<T>(
        endpoint,
        this.transformConfig(reqConfig)
      );
      log.debug(`API GET response from ${endpoint}:`, response.status);
      return this.transformResponse<T>(response);
    } catch (error) {
      log.error(`API GET error for ${endpoint}:`, error);
      throw this.transformError(error);
    }
  }

  async post<T>(endpoint: string, data?: any, reqConfig?: ApiRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.axiosInstance.post<T>(
        endpoint,
        data,
        this.transformConfig(reqConfig)
      );
      return this.transformResponse<T>(response);
    } catch (error) {
      throw this.transformError(error);
    }
  }

  async put<T>(endpoint: string, data?: any, reqConfig?: ApiRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.axiosInstance.put<T>(
        endpoint,
        data,
        this.transformConfig(reqConfig)
      );
      return this.transformResponse<T>(response);
    } catch (error) {
      throw this.transformError(error);
    }
  }

  async patch<T>(endpoint: string, data?: any, reqConfig?: ApiRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.axiosInstance.patch<T>(
        endpoint,
        data,
        this.transformConfig(reqConfig)
      );
      return this.transformResponse<T>(response);
    } catch (error) {
      throw this.transformError(error);
    }
  }

  async delete<T>(endpoint: string, reqConfig?: ApiRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.axiosInstance.delete<T>(
        endpoint,
        this.transformConfig(reqConfig)
      );
      return this.transformResponse<T>(response);
    } catch (error) {
      throw this.transformError(error);
    }
  }

  async getWithRetry<T>(
    endpoint: string,
    maxAttempts: number = 3,
    reqConfig?: ApiRequestConfig
  ): Promise<ApiResponse<T>> {
    let lastError: any;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await this.get<T>(endpoint, reqConfig);
      } catch (error) {
        lastError = error;
        if (attempt === maxAttempts) throw error;
        await new Promise<void>((r) => setTimeout(r, Math.pow(2, attempt) * 1000));
      }
    }

    throw lastError;
  }

  async mockGet<T>(
    endpoint: string,
    mockData: T,
    delayMs: number = 500
  ): Promise<ApiResponse<T>> {
    await new Promise<void>((r) => setTimeout(r, delayMs));
    return {
      data: mockData,
      status: 200,
      message: 'Success (Mock)',
      success: true,
    };
  }

  async mockPost<T>(
    endpoint: string,
    mockData: T,
    delayMs: number = 500
  ): Promise<ApiResponse<T>> {
    await new Promise<void>((r) => setTimeout(r, delayMs));
    return {
      data: mockData,
      status: 201,
      message: 'Created (Mock)',
      success: true,
    };
  }

  private transformConfig(reqConfig?: ApiRequestConfig): AxiosRequestConfig {
    return {
      headers: reqConfig?.headers,
      timeout: reqConfig?.timeout,
    };
  }

  private transformResponse<T>(response: AxiosResponse<T>): ApiResponse<T> {
    return {
      data: response.data,
      status: response.status,
      message: 'Success',
      success: true,
    };
  }

  private transformError(error: unknown): ApiError {
    if (axios.isAxiosError(error)) {
      return {
        code: error.response?.status?.toString() || 'NETWORK_ERROR',
        message: error.response?.data?.message || error.message || 'Network error',
        details: error.response?.data || error,
      };
    }

    return {
      code: 'UNKNOWN_ERROR',
      message: (error as Error).message || 'Unknown error',
      details: error,
    };
  }

  public setBaseURL(url: string): void {
    this.axiosInstance.defaults.baseURL = url;
  }

  public getAxiosInstance(): AxiosInstance {
    return this.axiosInstance;
  }
}

export const apiService = new ApiService();
export { ApiService };
