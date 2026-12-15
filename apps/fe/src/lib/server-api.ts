export function getBackendUrl(): string {
  return process.env.API_URL ?? 'http://localhost:3001'
}

export const ACCESS_TOKEN_COOKIE = 'btg_access_token'
