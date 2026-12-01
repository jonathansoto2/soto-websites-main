import screenshots, { videos } from 'virtual:soto-portfolio-screenshots';

export function screenshot(slug: string, name: string) {
  return screenshots[`/src/assets/portfolio/${slug}/${name}.webp`]?.default;
}

export function walkthroughVideo(slug: string) {
  return videos[`/src/assets/portfolio/${slug}/walkthrough.mp4`];
}
