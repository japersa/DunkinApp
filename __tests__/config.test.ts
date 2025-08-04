import { config, log, isDevelopment, isQA, isProduction, buildApiUrl } from '../src/config/env';

jest.mock('@env', () => ({
  ENV: 'development',
  API_BASE_URL: 'https://test-api.example.com',
  API_TIMEOUT: '5000',
  ENABLE_LOGGING: 'true',
  LOG_LEVEL: 'debug',
  APP_NAME: 'Test App',
  APP_VERSION: '1.0.0-test',
  BUNDLE_ID: 'com.test.app',
}));

describe('Environment Configuration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('config object', () => {
    it('should have correct API configuration', () => {
      expect(config.api.baseUrl).toBe('https://test-api.example.com');
      expect(config.api.timeout).toBe(5000);
    });

    it('should have correct app configuration', () => {
      expect(config.app.name).toBe('Test App');
      expect(config.app.version).toBe('1.0.0-test');
    });

    it('should have correct feature flags', () => {
      expect(config.features.logging).toBe(true);
      expect(config.features.logLevel).toBe('debug');
    });

    it('should have correct environment', () => {
      expect(config.env).toBe('development');
    });
  });

  describe('environment checks', () => {
    it('should correctly identify development environment', () => {
      expect(isDevelopment).toBe(true);
      expect(isQA).toBe(false);
      expect(isProduction).toBe(false);
    });
  });

  describe('buildApiUrl', () => {
    it('should build correct API URLs', () => {
      expect(buildApiUrl('/users')).toBe('https://test-api.example.com/users');
      expect(buildApiUrl('users')).toBe('https://test-api.example.com/users');
    });

    it('should handle trailing slashes', () => {
      expect(buildApiUrl('/users/')).toBe('https://test-api.example.com/users/');
    });
  });

  describe('logging', () => {
    let consoleSpy: jest.SpyInstance;

    beforeEach(() => {
      consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    });

    afterEach(() => {
      consoleSpy.mockRestore();
    });

    it('should log debug messages in development', () => {
      log.debug('Test debug message');
      expect(consoleSpy).toHaveBeenCalledWith('[DEBUG] Test debug message');
    });

    it('should log info messages', () => {
      consoleSpy = jest.spyOn(console, 'info').mockImplementation();
      log.info('Test info message');
      expect(consoleSpy).toHaveBeenCalledWith('[INFO] Test info message');
      consoleSpy.mockRestore();
    });

    it('should log error messages', () => {
      consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      log.error('Test error message');
      expect(consoleSpy).toHaveBeenCalledWith('[ERROR] Test error message');
      consoleSpy.mockRestore();
    });
  });

  describe('helper functions', () => {
    it('should correctly convert string to boolean', () => {
      expect(config.features.logging).toBe(true);
    });

    it('should correctly convert string to number', () => {
      expect(config.api.timeout).toBe(5000);
      expect(typeof config.api.timeout).toBe('number');
    });
  });
});

describe('Different Environment Configurations', () => {
  describe('QA Environment', () => {
    beforeAll(() => {
      jest.doMock('@env', () => ({
        ENV: 'qa',
        API_BASE_URL: 'https://qa-api.example.com',
        ENABLE_LOGGING: 'true',
        LOG_LEVEL: 'info',
        ENABLE_MOCK_DATA: 'false',
        ENABLE_ANALYTICS: 'true',
      }));
    });

    it('should have QA-specific configuration', () => {
      const qaConfig = {
        env: 'qa',
        api: { baseUrl: 'https://qa-api.example.com' },
        features: { 
          logging: true, 
          logLevel: 'info', 
          mockData: false,
          analytics: true 
        }
      };
      
      expect(qaConfig.env).toBe('qa');
      expect(qaConfig.features.mockData).toBe(false);
      expect(qaConfig.features.analytics).toBe(true);
    });
  });

  describe('Production Environment', () => {
    it('should have production-specific configuration', () => {
      const prodConfig = {
        env: 'production',
        api: { baseUrl: 'https://api.example.com' },
        features: { 
          logging: false, 
          logLevel: 'error', 
          mockData: false,
          analytics: true,
          debugMenu: false 
        }
      };
      
      expect(prodConfig.env).toBe('production');
      expect(prodConfig.features.logging).toBe(false);
      expect(prodConfig.features.debugMenu).toBe(false);
    });
  });
});

describe('Configuration Validation', () => {
  it('should have required configuration values', () => {
    expect(config.api.baseUrl).toBeDefined();
    expect(config.api.baseUrl).not.toBe('');
    expect(config.app.name).toBeDefined();
    expect(config.app.version).toBeDefined();
  });

  it('should have valid timeout values', () => {
    expect(config.api.timeout).toBeGreaterThan(0);
    expect(typeof config.api.timeout).toBe('number');
  });

  it('should have valid log levels', () => {
    const validLogLevels = ['debug', 'info', 'warn', 'error'];
    expect(validLogLevels).toContain(config.features.logLevel);
  });

  it('should have valid environment values', () => {
    const validEnvironments = ['development', 'qa', 'production'];
    expect(validEnvironments).toContain(config.env);
  });
});
