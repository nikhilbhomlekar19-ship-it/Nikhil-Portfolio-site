/** Prefixes a public/ asset path with Vite's base so links work on any host or sub-path. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
