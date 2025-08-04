import { ROUTES } from '../navigation/routes';

export type RouteNames = typeof ROUTES[keyof typeof ROUTES];

export type RootStackParamList = {
  MainTabs: undefined;
  Home: undefined;
  Detail: { id: string; title?: string };
  Settings: undefined;
  ComponentsShowcase: undefined;
}; 