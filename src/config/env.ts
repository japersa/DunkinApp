import {
  ENV,
  API_BASE_URL,
  API_TIMEOUT,
  ENABLE_LOGGING,
  LOG_LEVEL,
  APP_NAME,
  APP_VERSION,
  BUNDLE_ID,
} from '@env';

export interface AppConfig {
  env: string;
  api: {
    baseUrl: string;
    timeout: number;
  };
  features: {
    logging: boolean;
    logLevel: string;
  };
  app: {
    name: string;
    version: string;
    bundleId: string;
  };
}

const toBool = (value: string | undefined): boolean => {
  return value?.toLowerCase() === 'true';
};

const toNumber = (value: string | undefined, defaultValue: number): number => {
  const num = Number(value);
  return isNaN(num) ? defaultValue : num;
};

export const config: AppConfig = {
  env: ENV || 'development',
  api: {
    baseUrl: API_BASE_URL || 'https://dev-api.example.com',
    timeout: toNumber(API_TIMEOUT, 15000),
  },
  features: {
    logging: toBool(ENABLE_LOGGING),
    logLevel: LOG_LEVEL || 'debug',
  },
  app: {
    name: APP_NAME || 'DonkinApp',
    version: APP_VERSION || '1.0.0',
    bundleId: BUNDLE_ID || 'com.donkinapp',
  },
};

export const isDevelopment = config.env === 'development';
export const isQA = config.env === 'qa';
export const isProduction = config.env === 'production';

export const buildApiUrl = (endpoint: string): string => {
  const baseUrl = config.api.baseUrl.endsWith('/') 
    ? config.api.baseUrl.slice(0, -1) 
    : config.api.baseUrl;
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  
  return `${baseUrl}${cleanEndpoint}`;
};

export const log = {
  debug: (message: string, ...args: any[]) => {
    if (config.features.logging && ['debug'].includes(config.features.logLevel)) {
      console.log(`[DEBUG] ${message}`, ...args);
    }
  },
  info: (message: string, ...args: any[]) => {
    if (config.features.logging && ['debug', 'info'].includes(config.features.logLevel)) {
      console.info(`[INFO] ${message}`, ...args);
    }
  },
  warn: (message: string, ...args: any[]) => {
    if (config.features.logging && ['debug', 'info', 'warn'].includes(config.features.logLevel)) {
      console.warn(`[WARN] ${message}`, ...args);
    }
  },
  error: (message: string, ...args: any[]) => {
    if (config.features.logging) {
      console.error(`[ERROR] ${message}`, ...args);
    }
  },
};

export default config;
