import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiService } from './api';
import { AuthTokens, LoginCredentials, LoginResponse, RefreshTokenResponse } from '../../types';
import { config, log } from '../../config/env';

class AuthService {
  private readonly TOKEN_KEY = '@auth_tokens';
  private readonly USER_KEY = '@auth_user';

  async getTokens(): Promise<AuthTokens | null> {
    try {
      const tokensJson = await AsyncStorage.getItem(this.TOKEN_KEY);
      if (!tokensJson) return null;
      
      const tokens: AuthTokens = JSON.parse(tokensJson);
      
      if (this.isTokenExpired(tokens)) {
        await this.refreshTokens(tokens.refreshToken);
        return await this.getTokens();
      }
      
      return tokens;
    } catch (error) {
      console.error('Error getting tokens:', error);
      return null;
    }
  }

  async setTokens(tokens: AuthTokens): Promise<void> {
    try {
      await AsyncStorage.setItem(this.TOKEN_KEY, JSON.stringify(tokens));
    } catch (error) {
      console.error('Error setting tokens:', error);
    }
  }

  async clearTokens(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.TOKEN_KEY);
      await AsyncStorage.removeItem(this.USER_KEY);
    } catch (error) {
      console.error('Error clearing tokens:', error);
    }
  }

  async getAccessToken(): Promise<string | null> {
    const tokens = await this.getTokens();
    return tokens?.accessToken || null;
  }

  async getRefreshToken(): Promise<string | null> {
    const tokens = await this.getTokens();
    return tokens?.refreshToken || null;
  }

  async getUser(): Promise<any | null> {
    try {
      const userJson = await AsyncStorage.getItem(this.USER_KEY);
      return userJson ? JSON.parse(userJson) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  }

  async setUser(user: any): Promise<void> {
    try {
      await AsyncStorage.setItem(this.USER_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Error setting user:', error);
    }
  }

  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      log.info('Attempting user login', { email: credentials.email });
      
      if (config.env === 'development') {
        log.info('Using mock login data');
        const mockResponse: LoginResponse = {
          user: { id: '1', name: 'Test User', email: credentials.email },
          tokens: {
            accessToken: 'mock_access_token',
            refreshToken: 'mock_refresh_token',
            expiresIn: 3600,
            tokenType: 'Bearer',
          },
          message: 'Login successful (Mock)',
          success: true,
        };
        await this.setTokens(mockResponse.tokens);
        await this.setUser(mockResponse.user);
        return mockResponse;
      }
      
      const response = await apiService.post<LoginResponse>('/auth/login', credentials);
      
      if (response.success && response.data) {
        log.info('Login successful');
        await this.setTokens(response.data.tokens);
        await this.setUser(response.data.user);
      }
      
      return response.data;
    } catch (error) {
      log.error('Login failed', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      const token = await this.getAccessToken();
      if (token) {
        await apiService.post('/auth/logout', {});
      }
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      await this.clearTokens();
    }
  }

  async refreshTokens(refreshToken: string): Promise<AuthTokens> {
    try {
      const response = await apiService.post<RefreshTokenResponse>('/auth/refresh', {
        refreshToken,
      });
      
      const newTokens: AuthTokens = {
        accessToken: response.data.accessToken,
        refreshToken: response.data.refreshToken,
        expiresIn: response.data.expiresIn,
        tokenType: 'Bearer',
      };
      
      await this.setTokens(newTokens);
      return newTokens;
    } catch (error) {
      await this.clearTokens();
      throw error;
    }
  }

  async isAuthenticated(): Promise<boolean> {
    const tokens = await this.getTokens();
    return !!tokens && !this.isTokenExpired(tokens);
  }

  private isTokenExpired(_tokens: AuthTokens): boolean {
    return false;
  }

  async requestPasswordReset(email: string): Promise<void> {
    await apiService.post('/auth/forgot-password', { email });
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await apiService.post('/auth/reset-password', { token, newPassword });
  }

  async register(userData: {
    name: string;
    email: string;
    password: string;
  }): Promise<LoginResponse> {
    const response = await apiService.post<LoginResponse>('/auth/register', userData);
    
    if (response.success && response.data) {
      await this.setTokens(response.data.tokens);
      await this.setUser(response.data.user);
    }
    
    return response.data;
  }

  async updateProfile(profileData: Partial<{
    name: string;
    email: string;
    avatar: string;
  }>): Promise<any> {
    const response = await apiService.put('/auth/profile', profileData);
    
    if (response.success && response.data) {
      await this.setUser(response.data);
    }
    
    return response.data;
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await apiService.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
  }
}

export const authService = new AuthService();

export { AuthService }; 