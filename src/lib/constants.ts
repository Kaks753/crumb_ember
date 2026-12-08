export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "/crumb_ember";

export function assetPath(path: string): string {
  return `${BASE_PATH}${path}`;
}

export function publicPath(path: string): string {
  return assetPath(`/assets${path}`);
}
