export const ROUTES = {
  MAIN_TABS: 'MainTabs',
  HOME: 'Home',
  DETAIL: 'Detail',
  SETTINGS: 'Settings',
  COMPONENTS_SHOWCASE: 'ComponentsShowcase',
} as const;


export const ROUTE_TITLES = {
  [ROUTES.MAIN_TABS]: 'MyApp',
  [ROUTES.HOME]: 'Home',
  [ROUTES.DETAIL]: 'Detail',
  [ROUTES.SETTINGS]: 'Settings',
  [ROUTES.COMPONENTS_SHOWCASE]: 'Componentes',
} as const; 