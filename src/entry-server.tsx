import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { RouterProvider } from './utils/router';
import {
  RouteSEOConfig,
  INDEXABLE_ROUTES,
  NOT_FOUND_ROUTE_SEO,
  getRouteSEO,
} from './seo/routeMetadata';

export { INDEXABLE_ROUTES, NOT_FOUND_ROUTE_SEO, getRouteSEO };

export interface RenderResult {
  html: string;
  seo: RouteSEOConfig;
}

export function render(url: string): RenderResult {
  const seo = getRouteSEO(url);
  const html = renderToString(
    <React.StrictMode>
      <RouterProvider initialPath={url}>
        <App />
      </RouterProvider>
    </React.StrictMode>
  );

  return { html, seo };
}
