import { ApplicationConfig, provideBrowserGlobalErrorListeners, inject } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { InMemoryCache } from '@apollo/client';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withFetch()), provideHttpClient(), provideApollo(() => {
      const httpLink = inject(HttpLink);

    return {
        link: httpLink.create({
          uri: 'https://countries.trevorblades.com/graphql',
        }),
        cache: new InMemoryCache(),
      };
    })
  ]
};
