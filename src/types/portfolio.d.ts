declare module 'virtual:soto-portfolio-screenshots' {
  const screenshots: Record<string, { default: import('astro').ImageMetadata }>;
  export default screenshots;
  export const videos: Record<string, string>;
}
