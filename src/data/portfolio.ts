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
  demoKind?: DemoKind;
  relatedServices: string[];
  featured: boolean;
  order: number;
  seoTitle: string;
  metaDescription: string;
}

export const projects: Project[] = [
  {
    id: 'palmer', slug: 'palmers-income-tax', name: 'Palmer’s Income Tax', industry: 'Tax preparation',
    categories: ['business', 'software', 'automation'], classification: 'Client project',
    status: 'Live website · Portal prelaunch', featured: true, order: 1,
    shortDescription: 'A tax preparation website with a separate appointment, client portal, and staff workflow built for testing.',
    fullDescription: 'The public site explains services and provides a route to scheduling. A separately developed portal and staff workspace connect booking, client accounts, and team availability. The private testing build and the fictional demonstration represent separate environments.',
    problem: 'Booking calls, client requests, and staff schedules can take time to reconcile when spread across several tools.',
    features: [
      { title: 'Public website and booking path', benefit: 'Helps clients find filing resources and reach online scheduling.' },
      { title: 'Preparer selection and time slots', benefit: 'Shows open appointment windows so customers can choose a time that works for them.' },
      { title: 'Registration and client portal', benefit: 'Lets clients access their own upcoming and past appointments through one account.' },
      { title: 'Staff appointment and client management', benefit: 'Gives authorized staff a shared view of appointments and client records.' },
      { title: 'Employee availability', benefit: 'Lets staff set the hours clients can select and reduces manual scheduling checks.' },
    ],
    benefits: ['Give customers a clearer path from a service page to an appointment.', 'Keep booking and staff availability visible in one workflow.'],
    technologies: ['Astro', 'Firebase'], desktopAlt: 'Palmer’s Income Tax public website on desktop', mobileAlt: 'Palmer’s Income Tax public website on a phone',
    gallery: [
      { key: 'feature-portal', alt: 'Fictional booking confirmation and customer appointment history', caption: 'Client side · fictional booking and appointment history' },
      { key: 'feature-staff', alt: 'Fictional staff appointment dashboard and availability controls', caption: 'Staff side · appointments and preparer availability' },
    ],
    demoKind: 'appointments', liveUrl: 'https://www.palmersincometax.com/',
    relatedServices: ['website-design', 'custom-software', 'automation'],
    seoTitle: 'Tax Preparation Website and Scheduling Case Study',
    metaDescription: 'See a professional tax website and a sample booking, client portal, and staff scheduling workflow built for a tax practice.',
  },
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
  {
    id: 'baseball', slug: 'college-ready-baseball', name: 'College Ready Baseball', industry: 'Sports education and publishing',
    categories: ['wordpress'], classification: 'Personal project',
    status: 'Live WordPress site', featured: false, order: 5,
    shortDescription: 'A WordPress content project intended to help baseball families find college preparation resources.',
    fullDescription: 'The live site presents the College Ready Baseball identity and navigation for an educational publishing project. The website is an ongoing personal publishing project.',
    problem: 'Families need one place to find and revisit educational articles as they work through college preparation.',
    features: [{ title: 'WordPress publishing project', benefit: 'Provides a platform for organizing and maintaining educational articles.' }],
    benefits: ['Create a home for articles and resources that can grow over time.'],
    technologies: ['WordPress'], desktopAlt: 'College Ready Baseball WordPress homepage on desktop', mobileAlt: 'College Ready Baseball homepage on a phone',
    liveUrl: 'https://collegereadybaseball.com/',
    relatedServices: ['website-design', 'website-management', 'search'],
    seoTitle: 'College Ready Baseball WordPress Publishing Project',
    metaDescription: 'Review College Ready Baseball, a WordPress education project designed to organize college baseball preparation resources for families.',
  },
  {
    id: 'robotics', slug: 'thunder-vikes-robotics', name: 'Thunder Vikes Robotics', industry: 'Student robotics and community organizations',
    categories: ['organizations'], classification: 'Organization project',
    status: 'Website preview pending', featured: false, order: 6,
    shortDescription: 'A portfolio entry prepared for the FIRST Robotics Team 10166 organization website.',
    fullDescription: 'Thunder Vikes is FIRST Robotics Team 10166. The project website preview is pending. This entry describes the goal for a team website and the information it could bring together.',
    problem: 'Teams, clubs, and nonprofits need a clear home for current information, ways to help, and relevant resources.',
    features: [],
    benefits: ['A dedicated website can give members, sponsors, and community visitors one place to find team information.'],
    technologies: [], desktopAlt: 'Team 10166 website on desktop', mobileAlt: 'Team 10166 website on a phone',
    relatedServices: ['website-design', 'website-management'],
    seoTitle: 'Thunder Vikes Robotics Organization Website',
    metaDescription: 'Review the organization website portfolio entry for Thunder Vikes Robotics, FIRST Team 10166.',
  },
  {
    id: 'printing', slug: '3d-printing-store', name: 'Thunder Vikes 3D Printing Store', industry: 'Custom products and fabrication',
    categories: ['ecommerce', 'software', 'automation'], classification: 'Organization project',
    status: 'Live storefront · no products listed at review', featured: false, order: 7,
    shortDescription: 'A 3D printing store project and a separate practice environment for exploring a catalog and an order queue.',
    fullDescription: 'The original storefront loads and currently shows an empty catalog. The separate demonstration shows how a small print shop can present products, collect custom print details, and update fulfillment status from a staff view.',
    problem: 'Custom requests are easy to lose when product details, quantities, and fulfillment conversations live in separate messages.',
    features: [
      { title: 'Product catalog in the demonstration', benefit: 'Gives visitors a starting point for choosing a product or requesting a custom print.' },
      { title: 'Practice custom request and staff order queue', benefit: 'Lets visitors try the handoff from a customer request to the staff workspace.' },
    ],
    benefits: ['Keep a product request and its status together.', 'Show how a similar workflow can serve printers, makers, and custom retailers.'],
    technologies: [], desktopAlt: 'Thunder Vikes 3D Printing Store storefront on desktop', mobileAlt: 'Thunder Vikes 3D Printing Store storefront on a phone',
    gallery: [
      { key: 'feature-portal', alt: 'Fictional 3D printing catalog with product ordering controls', caption: 'Fictional catalog and sample order workflow' },
      { key: 'feature-staff', alt: 'Fictional staff order list and sample stock levels', caption: 'Fictional order queue and inventory view' },
    ],
    demoKind: 'orders', liveUrl: 'https://thunder-vikes-orders.netlify.app/',
    relatedServices: ['ecommerce', 'custom-software', 'automation'],
    seoTitle: '3D Printing Store and Custom Order Demonstration',
    metaDescription: 'Explore a 3D printing storefront project and a fictional catalog, custom request, and staff fulfillment demonstration.',
  },
  {
    id: 'attendance', slug: 'attendance-management', name: 'Custom Time & Attendance Management System', industry: 'Attendance and operations',
    categories: ['software', 'automation'], classification: 'Personal project',
    status: 'Working private application', featured: true, order: 4,
    shortDescription: 'A kiosk and staff dashboard for recording attendance, hours, and what people worked on during a session.',
    fullDescription: 'The application pairs a simple kiosk with a staff dashboard. It can be adapted for small businesses, contractors, workshops, teams, clubs, volunteers, and community programs.',
    problem: 'Sign-in sheets and spreadsheets take time to reconcile and rarely capture what a participant worked on.',
    features: [
      { title: 'Registration and number-based check-in', benefit: 'Reduces the information participants have to enter on each visit.' },
      { title: 'Server timestamps and tracked hours', benefit: 'Records attendance and completed session time consistently.' },
      { title: 'Checkout activity notes', benefit: 'Shows what people reported working on in the same place as their hours.' },
      { title: 'Staff dashboard, user management and reports', benefit: 'Lets staff review attendance, participation, and daily, weekly, or monthly trends.' },
      { title: 'Corrections and missing checkout review', benefit: 'Gives staff a way to deal with incomplete sessions and audit corrections.' },
    ],
    benefits: ['Reduce manual attendance tallying.', 'Give staff a view of who is present, hours recorded, and reported work.'],
    technologies: ['JavaScript', 'Cloudflare Workers', 'Cloudflare D1'], desktopAlt: 'Attendance staff dashboard populated with fictional attendance', mobileAlt: 'Attendance kiosk on a phone in a fictional preview',
    gallery: [
      { key: 'feature-kiosk', alt: 'Private attendance app kiosk from an isolated capture', caption: 'Kiosk for clocking in and out' },
      { key: 'feature-report', alt: 'Daily productivity report with one fictional contribution', caption: 'Staff productivity report with fictional records' },
    ],
    demoKind: 'attendance',
    relatedServices: ['custom-software', 'automation'],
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

export const relatedServiceInfo: Record<string, { title: string; href: string }> = {
  'website-design': { title: 'Website development', href: '/services/website-design/' },
  'website-management': { title: 'Website management', href: '/services/website-management/' },
  'custom-software': { title: 'Custom software', href: '/services/#custom-software' },
  automation: { title: 'Business automation', href: '/services/#automation' },
  ecommerce: { title: 'E-commerce', href: '/services/#ecommerce' },
  search: { title: 'SEO and AEO', href: '/services/#search' },
};
