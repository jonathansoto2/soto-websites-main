import releaseConfig from './portfolio-release.json';

const release = releaseConfig;

export const categoryNames = {
  business: 'Business Websites',
  concepts: 'Website Templates & Concepts',
  wordpress: 'WordPress & Content Management',
  ecommerce: 'E-commerce',
  software: 'Custom Software',
  automation: 'Business Automation',
  organizations: 'Organization Websites',
} as const;

export type Category = keyof typeof categoryNames;

export interface Project {
  id: string;
  slug: string;
  name: string;
  industry: string;
  categories: Category[];
  classification: 'Client project' | 'Personal project' | 'Organization project' | 'Website demonstration';
  status: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  features: { title: string; benefit: string }[];
  benefits: string[];
  technologies: string[];
  desktopAlt: string;
  mobileAlt: string;
  gallery?: { key: string; alt: string; caption: string }[];
  videoUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  relatedServices: string[];
  featured: boolean;
  order: number;
  seoTitle: string;
  metaDescription: string;
}

export const projects: Project[] = [
  {
    id: 'yocum', slug: 'yocum-insulation', name: 'Yocum Insulation', industry: 'Contractor and home services',
    categories: ['business'], classification: 'Client project',
    status: 'Live website', featured: true, order: 2,
    shortDescription: 'A service website that gives Palmdale customers a clear way to see insulation options, review past projects, and request a free estimate.',
    fullDescription: 'The site brings residential and commercial insulation services, previous work, hours, service area, and contact options into one page.',
    problem: 'Prospective customers need to know what a contractor does, where they work, and how to reach them before calling.',
    features: [
      { title: 'Service presentation', benefit: 'Helps visitors quickly find the type of insulation work they need.' },
      { title: 'Past project photos', benefit: 'Gives customers examples of completed work before they reach out.' },
      { title: 'Service area and business hours', benefit: 'Helps local customers check location and availability.' },
      { title: 'Calls, email and estimate prompts', benefit: 'Makes the next step easy to find on desktop and mobile.' },
    ],
    benefits: ['Present a credible first impression for local customers.', 'Guide visitors from services and photos to an estimate inquiry.'],
    technologies: ['HTML', 'CSS', 'Netlify'], desktopAlt: 'Yocum Insulation homepage showing its main estimate call to action', mobileAlt: 'Yocum Insulation homepage at phone width',
    liveUrl: 'https://insulationyocum.com/',
    relatedServices: ['website-design', 'website-management', 'search'],
    seoTitle: 'Yocum Insulation Contractor Website Case Study',
    metaDescription: 'Explore Yocum Insulation’s contractor website, including service details, past work, and clear estimate and contact options for Palmdale customers.',
  },
  {
    id: 'pizza', slug: 'pizza-restaurant', name: 'Pizza Restaurant Website Demonstration', industry: 'Restaurants and food service',
    categories: ['concepts'], classification: 'Website demonstration',
    status: 'Live concept', featured: true, order: 3,
    shortDescription: 'A restaurant website concept designed to help diners browse a menu and find the details they need before visiting.',
    fullDescription: 'This existing demonstration shows how a food business can present its menu, photography, and restaurant information on a site designed for phones and desktops.',
    problem: 'Diners often want to see what is on the menu and where to go while making a quick decision on their phone.',
    features: [
      { title: 'Restaurant homepage and food imagery', benefit: 'Gives diners a quick sense of the restaurant and its offerings.' },
      { title: 'Digital menu', benefit: 'Keeps menu information available directly on the website.' },
      { title: 'Restaurant information and a call-to-order link', benefit: 'Makes the next step easier for someone browsing on a phone.' },
    ],
    benefits: ['Put the menu and practical details where diners can find them.', 'Adapt the layout for a café, bakery, food truck, or independent restaurant.'],
    technologies: [], desktopAlt: 'Desktop homepage of the existing pizza restaurant website concept', mobileAlt: 'Pizza restaurant website concept on a phone',
    demoUrl: 'https://pizza-restaurant805.netlify.app/',
    relatedServices: ['website-design', 'website-management'],
    seoTitle: 'Pizza Restaurant Website Demo and Digital Menu',
    metaDescription: 'Explore a live restaurant website concept with food imagery, a digital menu, and a layout for cafés, bakeries, and restaurants.',
  },
];

export const visibleProjects = projects
  .filter((project) => release.projects.includes(project.slug))
  .sort((a, b) => a.order - b.order);

export const projectPath = (project: Project) => `/portfolio/${project.slug}/`;
export const demoPath = (project: Project) => project.demoUrl;

export const relatedServiceInfo: Record<string, { title: string; href: string }> = {
  'website-design': { title: 'Website development', href: '/services/website-design/' },
  'website-management': { title: 'Website management', href: '/services/website-management/' },
  'custom-software': { title: 'Custom software', href: '/services/#custom-software' },
  automation: { title: 'Business automation', href: '/services/#automation' },
  ecommerce: { title: 'E-commerce', href: '/services/#ecommerce' },
  search: { title: 'SEO and AEO', href: '/services/#search' },
};
