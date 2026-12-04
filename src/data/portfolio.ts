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
export type DemoKind = 'appointments' | 'orders' | 'attendance';

export interface Project {
  id: string;
  slug: string;
  name: string;
  categories: Category[];
  status: string;
  shortDescription: string;
  services: string[];
  servicesHeading?: string;
  exampleLabel: string;
  desktopAlt: string;
  mobileAlt: string;
  gallery?: { key: string; alt: string; caption: string }[];
  videoUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  demoKind?: DemoKind;
  featured: boolean;
  order: number;
  seoTitle: string;
  metaDescription: string;
}

export const projects: Project[] = [
  {
    id: 'palmer', slug: 'palmers-income-tax', name: 'Palmer’s Income Tax',
    categories: ['business', 'software', 'automation'],
    status: "Live tax website · New portal in testing", featured: true, order: 1,
    shortDescription: "Clients can book a tax appointment online. In the demo, staff can see the booking on their calendar.",
    services: ["Tax service pages","Online appointments","Staff calendar"],
    exampleLabel: "Try booking an appointment",
    desktopAlt: 'Palmer’s Income Tax public website on desktop', mobileAlt: 'Palmer’s Income Tax public website on a phone',
    gallery: [
      { key: 'feature-portal', alt: 'Fictional booking confirmation and customer appointment history', caption: 'Client side · fictional booking and appointment history' },
      { key: 'feature-staff', alt: 'Fictional staff appointment dashboard and availability controls', caption: 'Staff side · appointments and preparer availability' },
    ],
    demoKind: 'appointments', liveUrl: 'https://www.palmersincometax.com/',
    seoTitle: 'Tax Preparation Website and Scheduling Case Study',
    metaDescription: 'See a professional tax website and a sample booking, client portal, and staff scheduling workflow built for a tax practice.',
  },
  {
    id: 'yocum', slug: 'yocum-insulation', name: 'Yocum Insulation',
    categories: ['business'],
    status: "Contractor website", featured: true, order: 2,
    shortDescription: "Homeowners can see past insulation jobs and call or email for an estimate.",
    services: ["Service pages","Project photos","Estimate requests"],
    exampleLabel: "See the contractor website",
    desktopAlt: 'Yocum Insulation homepage showing its main estimate call to action', mobileAlt: 'Yocum Insulation homepage at phone width',
    liveUrl: 'https://insulationyocum.com/',
    seoTitle: 'Yocum Insulation Contractor Website Case Study',
    metaDescription: 'Explore Yocum Insulation’s contractor website, including service details, past work, and clear estimate and contact options for Palmdale customers.',
  },
  {
    id: 'pizza', slug: 'pizza-restaurant', name: 'Pizza Restaurant Website Demonstration',
    categories: ['concepts'],
    status: "Restaurant website demo", featured: true, order: 3,
    shortDescription: "Diners can browse the menu on their phone and tap to call in an order.",
    services: ["Online menu","Food photos","Tap to call"],
    exampleLabel: "See the menu",
    desktopAlt: 'Desktop homepage of the existing pizza restaurant website concept', mobileAlt: 'Pizza restaurant website concept on a phone',
    demoUrl: 'https://pizza-restaurant805.netlify.app/',
    seoTitle: 'Pizza Restaurant Website Demo and Digital Menu',
    metaDescription: 'Explore a live restaurant website concept with food imagery, a digital menu, and a layout for cafés, bakeries, and restaurants.',
  },
  {
    id: 'baseball', slug: 'college-ready-baseball', name: 'College Ready Baseball',
    categories: ['wordpress'],
    status: "My WordPress site", featured: false, order: 5,
    shortDescription: "Families can find college baseball resources in one place, and I can add articles as I write them.",
    services: ["WordPress website","Article publishing"],
    exampleLabel: "See the baseball website",
    desktopAlt: 'College Ready Baseball WordPress homepage on desktop', mobileAlt: 'College Ready Baseball homepage on a phone',
    liveUrl: 'https://collegereadybaseball.com/',
    seoTitle: 'College Ready Baseball WordPress Publishing Project',
    metaDescription: 'Review College Ready Baseball, a WordPress education project designed to organize college baseball preparation resources for families.',
  },
  {
    id: 'robotics', slug: 'thunder-vikes-robotics', name: 'Thunder Vikes Robotics',
    categories: ['organizations'],
    status: "Planned website · Preview pending", featured: false, order: 6,
    shortDescription: "The planned team website would give families and sponsors one place to find team information.",
    services: ["Team website"],
    servicesHeading: 'Planned service',
    exampleLabel: "View project",
    desktopAlt: 'Team 10166 website on desktop', mobileAlt: 'Team 10166 website on a phone',
    seoTitle: 'Thunder Vikes Robotics Organization Website',
    metaDescription: 'Review the organization website portfolio entry for Thunder Vikes Robotics, FIRST Team 10166.',
  },
  {
    id: 'printing', slug: '3d-printing-store', name: 'Thunder Vikes 3D Printing Store',
    categories: ['ecommerce', 'software', 'automation'],
    status: "Storefront with a separate sample catalog", featured: false, order: 7,
    shortDescription: "Try sending a custom print request and tracking it in one order list.",
    services: ["Product catalog","Custom order forms","Order tracking"],
    exampleLabel: "Try a sample order",
    desktopAlt: 'Thunder Vikes 3D Printing Store storefront on desktop', mobileAlt: 'Thunder Vikes 3D Printing Store storefront on a phone',
    gallery: [
      { key: 'feature-portal', alt: 'Fictional 3D printing catalog with product ordering controls', caption: 'Fictional catalog and sample order workflow' },
      { key: 'feature-staff', alt: 'Fictional staff order list and sample stock levels', caption: 'Fictional order queue and inventory view' },
    ],
    demoKind: 'orders', liveUrl: 'https://thunder-vikes-orders.netlify.app/',
    seoTitle: '3D Printing Store and Custom Order Demonstration',
    metaDescription: 'Explore a 3D printing storefront project and a fictional catalog, custom request, and staff fulfillment demonstration.',
  },
  {
    id: 'attendance', slug: 'attendance-management', name: 'Custom Time & Attendance Management System',
    categories: ['software', 'automation'],
    status: "Private staff tool · Try it with sample records", featured: true, order: 4,
    shortDescription: "Staff can see who signed in, how many hours they worked, and what they got done.",
    services: ["Digital sign-in","Time tracking","Staff reports"],
    exampleLabel: "Try the time clock",
    desktopAlt: 'Attendance staff dashboard populated with fictional attendance', mobileAlt: 'Attendance kiosk on a phone in a fictional preview',
    gallery: [
      { key: 'feature-kiosk', alt: 'Private attendance app kiosk from an isolated capture', caption: 'Kiosk for clocking in and out' },
      { key: 'feature-report', alt: 'Daily productivity report with one fictional contribution', caption: 'Staff productivity report with fictional records' },
    ],
    demoKind: 'attendance',
    seoTitle: 'Custom Time and Attendance Management System',
    metaDescription: 'Explore a custom kiosk, staff dashboard, and attendance reporting system for small businesses, teams, workshops, and volunteer programs.',
  },
];

export const visibleProjects = projects
  .filter((project) => release.projects.includes(project.slug))
  .sort((a, b) => a.order - b.order);

export const projectPath = (project: Project) => `/portfolio/${project.slug}/`;
export const demoPath = (project: Project) =>
  project.demoKind && release.interactiveDemos.includes(project.slug) ? `/demos/${project.slug}/` : project.demoUrl;
