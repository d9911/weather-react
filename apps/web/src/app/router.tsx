import { createBrowserRouter, type RouteObject } from 'react-router';

import { AnimePage } from '@/pages/anime';
import { NotFoundPage } from '@/pages/not-found';
import { TodosPage } from '@/pages/todos';
import { WeatherPage } from '@/pages/weather';
import { featureEnabled } from '@/shared/config';

import { RootLayout } from './layouts/RootLayout';

const routes: RouteObject[] = [
  { index: true, element: <WeatherPage /> },
  ...(featureEnabled('todos') ? [{ path: 'todos', element: <TodosPage /> }] : []),
  ...(featureEnabled('anime') ? [{ path: 'anime', element: <AnimePage /> }] : []),
  { path: '*', element: <NotFoundPage /> },
];

export const router = createBrowserRouter([{ element: <RootLayout />, children: routes }]);
