export type Environment = {
  apiKey: string
  apiUrl: string
  apiBasePath: string
  overrideCallback: boolean
}

export interface IConfig {
  apiKey(): string
  apiUrl(): string
  overrideCallback(): boolean
  callbackUrl(): string
}

export function config(env: Environment): IConfig {
  const apiKey = (): string => env.apiKey;
  const apiUrl = (): string => `${env.apiUrl}${env.apiBasePath}`;

  return {
    apiKey,
    apiUrl,
    overrideCallback: () => env.overrideCallback,
    callbackUrl: () => apiUrl() + '/Request/Callback',
  };
}
