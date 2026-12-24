import {
  AppWindow,
  Atom,
  Cloud,
  Code2,
  Database,
  FileCode2,
  Languages,
  LayoutTemplate,
  PencilRuler,
  RefreshCw,
  ServerCog,
  ShoppingCart,
  Store,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type CategoryGroup = "Web Development" | "eCommerce & CMS" | "Web Applications";

export type Category = {
  slug: string;
  name: string;
  group: CategoryGroup;
  icon: LucideIcon;
  description: string;
  /**
   * Number of ranked agencies in this category. Keep it in step with the
   * `agencies` array in `src/data/listicles.json`. `0` renders the category
   * as "Ranking in progress" instead of a count.
   */
  agencies: number;
};

export const categories: Category[] = [
  /* Web Development */
  {
    slug: "web-development",
    name: "Web Development",
    group: "Web Development",
    icon: Code2,
    description:
      "Websites and web platforms planned, built and launched, from front-end code to CMS setup and hosting.",
    agencies: 8,
  },
  {
    slug: "custom-website-development",
    name: "Custom Website Development",
    group: "Web Development",
    icon: PencilRuler,
    description:
      "Websites coded around your content and processes when a ready-made theme is too limiting.",
    agencies: 0,
  },
  {
    slug: "arabic-website-development",
    name: "Arabic & Bilingual Websites",
    group: "Web Development",
    icon: Languages,
    description:
      "English and Arabic websites with right-to-left layouts, Arabic typography and separate content for each language.",
    agencies: 0,
  },
  {
    slug: "website-redesign-migration",
    name: "Website Redesign & Migration",
    group: "Web Development",
    icon: RefreshCw,
    description:
      "Rebuilds and platform moves that keep existing content, redirects and search rankings in place.",
    agencies: 0,
  },
  {
    slug: "website-maintenance",
    name: "Website Maintenance & Support",
    group: "Web Development",
    icon: Wrench,
    description:
      "Updates, backups, security patches and fixes after launch, under an agreed response time.",
    agencies: 0,
  },
  /* eCommerce & CMS */
  {
    slug: "ecommerce-development",
    name: "eCommerce Development",
    group: "eCommerce & CMS",
    icon: ShoppingCart,
    description:
      "Online stores with AED pricing, VAT, local payment gateways and delivery integrations.",
    agencies: 0,
  },
  {
    slug: "shopify-development",
    name: "Shopify Development",
    group: "eCommerce & CMS",
    icon: Store,
    description:
      "Shopify themes, apps and migrations for retailers selling in the UAE and the wider Gulf.",
    agencies: 0,
  },
  {
    slug: "wordpress-development",
    name: "WordPress Development",
    group: "eCommerce & CMS",
    icon: FileCode2,
    description:
      "WordPress sites and plugins that marketing teams can edit without a developer.",
    agencies: 0,
  },
  {
    slug: "webflow-development",
    name: "Webflow Development",
    group: "eCommerce & CMS",
    icon: LayoutTemplate,
    description:
      "Marketing websites built in Webflow, with a visual editor and managed hosting.",
    agencies: 0,
  },
  {
    slug: "headless-cms-development",
    name: "Headless CMS Development",
    group: "eCommerce & CMS",
    icon: Database,
    description:
      "Content kept in a CMS such as Strapi or Sanity and served to websites and apps through an API.",
    agencies: 0,
  },
  /* Web Applications */
  {
    slug: "web-app-development",
    name: "Web App Development",
    group: "Web Applications",
    icon: AppWindow,
    description:
      "Customer portals, booking systems, dashboards and internal tools that run in the browser.",
    agencies: 0,
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    group: "Web Applications",
    icon: Cloud,
    description:
      "Subscription software with user accounts, billing, permissions and room to grow.",
    agencies: 0,
  },
  {
    slug: "react-nextjs-development",
    name: "React & Next.js Development",
    group: "Web Applications",
    icon: Atom,
    description:
      "Fast front ends for websites and web apps, built with React and Next.js.",
    agencies: 0,
  },
  {
    slug: "laravel-development",
    name: "Laravel Development",
    group: "Web Applications",
    icon: ServerCog,
    description:
      "Back ends, portals and APIs built in PHP with the Laravel framework.",
    agencies: 0,
  },
];

export const categoryGroups: CategoryGroup[] = [
  "Web Development",
  "eCommerce & CMS",
  "Web Applications",
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
