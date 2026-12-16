/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string | object = string> {
      hrefInputParams: { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; } | { pathname: `${'/(cliente)'}/agendamentos` | `/agendamentos`; params?: Router.UnknownInputParams; } | { pathname: `${'/(cliente)'}/conversas` | `/conversas`; params?: Router.UnknownInputParams; } | { pathname: `${'/(cliente)'}` | `/`; params?: Router.UnknownInputParams; };
      hrefOutputParams: { pathname: Router.RelativePathString, params?: Router.UnknownOutputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownOutputParams } | { pathname: `/_sitemap`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(cliente)'}/agendamentos` | `/agendamentos`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(cliente)'}/conversas` | `/conversas`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(cliente)'}` | `/`; params?: Router.UnknownOutputParams; };
      href: Router.RelativePathString | Router.ExternalPathString | `/_sitemap${`?${string}` | `#${string}` | ''}` | `${'/(cliente)'}/agendamentos${`?${string}` | `#${string}` | ''}` | `/agendamentos${`?${string}` | `#${string}` | ''}` | `${'/(cliente)'}/conversas${`?${string}` | `#${string}` | ''}` | `/conversas${`?${string}` | `#${string}` | ''}` | `${'/(cliente)'}${`?${string}` | `#${string}` | ''}` | `/${`?${string}` | `#${string}` | ''}` | { pathname: Router.RelativePathString | Router.ExternalPathString | `/_sitemap` | `${'/(cliente)'}/agendamentos` | `/agendamentos` | `${'/(cliente)'}/conversas` | `/conversas` | `${'/(cliente)'}` | `/`; params?: Router.UnknownInputParams; };
    }
  }
}
