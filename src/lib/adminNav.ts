import type { AdminRole } from './session';

export interface NavLeafItem {
  id: string;
  label: string;
  href: string;
  description: string;
  requiredRole: AdminRole;
  iconName: string;
}

export interface NavSubGroup {
  id: string;
  label: string;
  iconName: string;
  items: NavLeafItem[];
}

export interface NavCategory {
  id: string;
  label: string;
  iconName: string;
  requiredRole: AdminRole;
  items?: NavLeafItem[];
  subGroups?: NavSubGroup[];
}

export const ADMIN_NAV_CATEGORIES: NavCategory[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    iconName: 'LayoutDashboard',
    requiredRole: 'VIEWER',
    items: [
      {
        id: 'overview',
        label: 'Overview',
        href: '/admin',
        description: 'Live conference registrations, payments, and quick operational metrics.',
        requiredRole: 'VIEWER',
        iconName: 'LayoutDashboard',
      },
      {
        id: 'recent-activity',
        label: 'Recent Activity',
        href: '/admin/dashboard/activity',
        description: 'Latest participant registrations, enquiries, and content updates.',
        requiredRole: 'VIEWER',
        iconName: 'Activity',
      },
      {
        id: 'quick-actions',
        label: 'Quick Actions',
        href: '/admin/dashboard/quick-actions',
        description: 'Direct shortcuts to frequently used AIPC editors and exports.',
        requiredRole: 'VIEWER',
        iconName: 'Zap',
      },
    ],
  },
  {
    id: 'website',
    label: 'Website Management',
    iconName: 'Globe',
    requiredRole: 'EDITOR',
    subGroups: [
      {
        id: 'homepage',
        label: 'Homepage',
        iconName: 'Home',
        items: [
          {
            id: 'hero',
            label: 'Hero Section',
            href: '/admin/website/homepage/hero',
            description: 'Edit main headline, EXILES focal title, background photo, dates, and hero CTAs.',
            requiredRole: 'EDITOR',
            iconName: 'Sparkles',
          },
          {
            id: 'about-aipc',
            label: 'About AIPC',
            href: '/admin/website/homepage/about',
            description: 'Edit About section heading, mission paragraphs, 4-photo frame, and stats.',
            requiredRole: 'EDITOR',
            iconName: 'Info',
          },
          {
            id: 'conference-theme',
            label: 'Conference Theme',
            href: '/admin/website/homepage/theme',
            description: 'Edit EXILES theme title, 1 Peter Bible verse, exposition, and tags.',
            requiredRole: 'EDITOR',
            iconName: 'BookOpen',
          },
          {
            id: 'highlights',
            label: 'Highlights',
            href: '/admin/website/homepage/highlights',
            description: 'Manage homepage section order, visibility, and complimentary heritage books.',
            requiredRole: 'EDITOR',
            iconName: 'Layers',
          },
          {
            id: 'registration-banner',
            label: 'Registration Banner',
            href: '/admin/website/homepage/registration-banner',
            description: 'Manage top announcement bar and early-bird registration notice.',
            requiredRole: 'EDITOR',
            iconName: 'Megaphone',
          },
          {
            id: 'cta',
            label: 'Call to Action',
            href: '/admin/website/homepage/cta',
            description: 'Configure primary and secondary registration buttons across the homepage.',
            requiredRole: 'EDITOR',
            iconName: 'MousePointerClick',
          },
        ],
      },
      {
        id: 'other-pages',
        label: 'Other Pages',
        iconName: 'FileText',
        items: [
          {
            id: 'about-page',
            label: 'About Page',
            href: '/admin/website/pages/about',
            description: 'Configure mission statement, statistics, and Equip Indian Churches overview.',
            requiredRole: 'EDITOR',
            iconName: 'FileText',
          },
          {
            id: 'contact-page',
            label: 'Contact Page',
            href: '/admin/website/pages/contact',
            description: 'Update secretariat email, phone numbers, WhatsApp link, and venue address.',
            requiredRole: 'EDITOR',
            iconName: 'Phone',
          },
          {
            id: 'previous-conferences',
            label: 'Previous Conferences',
            href: '/admin/website/pages/previous-conferences',
            description: 'Create, duplicate, archive, restore, and switch active conference editions.',
            requiredRole: 'EDITOR',
            iconName: 'Archive',
          },
        ],
      },
    ],
  },
  {
    id: 'conference',
    label: 'Conference Management',
    iconName: 'CalendarDays',
    requiredRole: 'EDITOR',
    items: [
      {
        id: 'conference-details',
        label: 'Conference Details',
        href: '/admin/conference/details',
        description: 'Manage conference year, display dates, countdown target, and disclaimers.',
        requiredRole: 'EDITOR',
        iconName: 'Calendar',
      },
      {
        id: 'speakers',
        label: 'Speakers',
        href: '/admin/conference/speakers',
        description: 'Manage keynote speaker portrait cards, biographies, and pastoral statement.',
        requiredRole: 'EDITOR',
        iconName: 'Mic',
      },
      {
        id: 'schedule',
        label: 'Programme / Schedule',
        href: '/admin/conference/schedule',
        description: 'Edit three-day conference schedule, timings, and fellowship breaks.',
        requiredRole: 'EDITOR',
        iconName: 'Clock',
      },
      {
        id: 'sessions',
        label: 'Sessions',
        href: '/admin/conference/sessions',
        description: 'View and edit all plenary and breakout teaching sessions across conference days.',
        requiredRole: 'EDITOR',
        iconName: 'ListOrdered',
      },
      {
        id: 'venue',
        label: 'Venue',
        href: '/admin/conference/venue',
        description: 'Update GCC Hotel & Club address, map coordinates, photo, and travel guidance.',
        requiredRole: 'EDITOR',
        iconName: 'MapPin',
      },
      {
        id: 'accommodation',
        label: 'Accommodation',
        href: '/admin/conference/accommodation',
        description: 'Configure Quadruple, Triple, and Double sharing room types and inclusions.',
        requiredRole: 'EDITOR',
        iconName: 'BedDouble',
      },
      {
        id: 'pricing',
        label: 'Pricing',
        href: '/admin/conference/pricing',
        description: 'Set package rates, featured badges, and registration policy notices.',
        requiredRole: 'EDITOR',
        iconName: 'Tag',
      },
    ],
  },
  {
    id: 'registrations',
    label: 'Registration Management',
    iconName: 'Users',
    requiredRole: 'REGISTRATION_MANAGER',
    items: [
      {
        id: 'all-registrations',
        label: 'All Registrations',
        href: '/admin/registrations',
        description: 'Search, filter, inspect, and manage all conference participant registrations.',
        requiredRole: 'REGISTRATION_MANAGER',
        iconName: 'Users',
      },
      {
        id: 'new-registrations',
        label: 'New Registrations',
        href: '/admin/registrations/new',
        description: 'Manually register a pastor or group participant and record payment status.',
        requiredRole: 'REGISTRATION_MANAGER',
        iconName: 'UserPlus',
      },
      {
        id: 'participant-details',
        label: 'Participant Details',
        href: '/admin/registrations/participants',
        description: 'Directory of registered pastors with church, city, state, and room details.',
        requiredRole: 'REGISTRATION_MANAGER',
        iconName: 'Contact',
      },
      {
        id: 'payment-records',
        label: 'Payment Records',
        href: '/admin/registrations/payments',
        description: 'Track confirmed registration payments, transaction references, and revenue.',
        requiredRole: 'REGISTRATION_MANAGER',
        iconName: 'CreditCard',
      },
      {
        id: 'pending-payments',
        label: 'Pending Payments',
        href: '/admin/registrations/pending',
        description: 'Review and confirm registrations awaiting payment verification.',
        requiredRole: 'REGISTRATION_MANAGER',
        iconName: 'AlertCircle',
      },
      {
        id: 'export-participants',
        label: 'Export Participants',
        href: '/admin/registrations/export',
        description: 'Download filtered participant lists in CSV or Excel-compatible formats.',
        requiredRole: 'REGISTRATION_MANAGER',
        iconName: 'Download',
      },
    ],
  },
  {
    id: 'media',
    label: 'Media Management',
    iconName: 'Image',
    requiredRole: 'MEDIA_MANAGER',
    items: [
      {
        id: 'hero-images',
        label: 'Hero Images',
        href: '/admin/media/hero',
        description: 'Upload and manage hero banner photography and About section frame photos.',
        requiredRole: 'MEDIA_MANAGER',
        iconName: 'Image',
      },
      {
        id: 'gallery',
        label: 'Gallery',
        href: '/admin/media/gallery',
        description: 'Organise conference highlight slides, captions, and masonry grid photos.',
        requiredRole: 'MEDIA_MANAGER',
        iconName: 'Images',
      },
      {
        id: 'speaker-photos',
        label: 'Speaker Photos',
        href: '/admin/media/speakers',
        description: 'Upload and manage speaker portrait photographs.',
        requiredRole: 'MEDIA_MANAGER',
        iconName: 'UserSquare',
      },
      {
        id: 'partner-logos',
        label: 'Partner Logos',
        href: '/admin/media/partners',
        description: 'Upload and manage organiser and partner ministry logos.',
        requiredRole: 'MEDIA_MANAGER',
        iconName: 'Award',
      },
      {
        id: 'media-library',
        label: 'Media Library',
        href: '/admin/media/library',
        description: 'Upload files to Vercel Blob Storage and copy permanent CDN URLs.',
        requiredRole: 'MEDIA_MANAGER',
        iconName: 'FolderOpen',
      },
    ],
  },
  {
    id: 'partners',
    label: 'Partners & Sponsors',
    iconName: 'Handshake',
    requiredRole: 'EDITOR',
    items: [
      {
        id: 'manage-partners',
        label: 'Manage Partners',
        href: '/admin/partners',
        description: 'Add, edit, or remove partner ministries and organiser details.',
        requiredRole: 'EDITOR',
        iconName: 'Handshake',
      },
      {
        id: 'partners-logos',
        label: 'Partner Logos',
        href: '/admin/partners/logos',
        description: 'Update and preview logos for Equip Indian Churches and partners.',
        requiredRole: 'EDITOR',
        iconName: 'Award',
      },
      {
        id: 'partners-info',
        label: 'Partner Information',
        href: '/admin/partners/info',
        description: 'Edit ministry descriptions, website links, and section headings.',
        requiredRole: 'EDITOR',
        iconName: 'FileText',
      },
    ],
  },
  {
    id: 'communication',
    label: 'Communication',
    iconName: 'MessageSquare',
    requiredRole: 'EDITOR',
    items: [
      {
        id: 'faqs',
        label: 'FAQs',
        href: '/admin/communication/faqs',
        description: 'Create, edit, and reorder frequently asked questions across both columns.',
        requiredRole: 'EDITOR',
        iconName: 'HelpCircle',
      },
      {
        id: 'contact-messages',
        label: 'Contact Messages',
        href: '/admin/communication/messages',
        description: 'Read incoming enquiries, record reply notes, and update status.',
        requiredRole: 'REGISTRATION_MANAGER',
        iconName: 'Mail',
      },
      {
        id: 'email-notifications',
        label: 'Email Notifications',
        href: '/admin/communication/notifications',
        description: 'Configure secretariat notification channels and registration confirmation info.',
        requiredRole: 'EDITOR',
        iconName: 'Bell',
      },
    ],
  },
  {
    id: 'settings',
    label: 'System Settings',
    iconName: 'Settings',
    requiredRole: 'SUPER_ADMIN',
    items: [
      {
        id: 'admin-users',
        label: 'Admin Users',
        href: '/admin/settings/users',
        description: 'Create, activate, deactivate, and manage administrator accounts.',
        requiredRole: 'SUPER_ADMIN',
        iconName: 'UserCog',
      },
      {
        id: 'roles-permissions',
        label: 'Roles & Permissions',
        href: '/admin/settings/roles',
        description: 'Review server-enforced access levels for all five AIPC admin roles.',
        requiredRole: 'SUPER_ADMIN',
        iconName: 'Shield',
      },
      {
        id: 'website-settings',
        label: 'Website Settings',
        href: '/admin/settings/website',
        description: 'Brand identity, header navigation, footer links, and raw JSON backup.',
        requiredRole: 'EDITOR',
        iconName: 'Sliders',
      },
      {
        id: 'payment-settings',
        label: 'Payment Settings',
        href: '/admin/settings/payments',
        description: 'Configure registration currency, payment instructions, and notes.',
        requiredRole: 'SUPER_ADMIN',
        iconName: 'Wallet',
      },
      {
        id: 'activity-logs',
        label: 'Activity Logs',
        href: '/admin/settings/logs',
        description: 'Audit trail of administrator logins, user changes, and edits.',
        requiredRole: 'SUPER_ADMIN',
        iconName: 'History',
      },
    ],
  },
];

export interface NavMatch {
  category: NavCategory;
  subGroup?: NavSubGroup;
  item: NavLeafItem;
  breadcrumbs: Array<{ label: string; href?: string }>;
}

export function getAllNavItems(): NavLeafItem[] {
  const list: NavLeafItem[] = [];
  for (const cat of ADMIN_NAV_CATEGORIES) {
    if (cat.items) list.push(...cat.items);
    if (cat.subGroups) {
      for (const sg of cat.subGroups) {
        list.push(...sg.items);
      }
    }
  }
  return list;
}

export function normalizeAdminPath(path: string): string {
  const clean = path.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) return clean.slice(0, -1);
  return clean;
}

export function findNavMatch(asPath: string): NavMatch {
  const target = normalizeAdminPath(asPath);

  for (const cat of ADMIN_NAV_CATEGORIES) {
    if (cat.items) {
      for (const item of cat.items) {
        if (item.href === target) {
          return {
            category: cat,
            item,
            breadcrumbs: [
              { label: 'Admin', href: '/admin' },
              { label: cat.label },
              { label: item.label },
            ],
          };
        }
      }
    }
    if (cat.subGroups) {
      for (const sg of cat.subGroups) {
        for (const item of sg.items) {
          if (item.href === target) {
            return {
              category: cat,
              subGroup: sg,
              item,
              breadcrumbs: [
                { label: 'Admin', href: '/admin' },
                { label: cat.label },
                { label: sg.label },
                { label: item.label },
              ],
            };
          }
        }
      }
    }
  }

  // Fallback to Dashboard Overview
  const defaultCat = ADMIN_NAV_CATEGORIES[0];
  const defaultItem = defaultCat.items![0];
  return {
    category: defaultCat,
    item: defaultItem,
    breadcrumbs: [{ label: 'Admin', href: '/admin' }, { label: 'Overview' }],
  };
}

export function checkRoleAccess(userRole: AdminRole, requiredRole: AdminRole): boolean {
  if (userRole === 'SUPER_ADMIN') return true;
  if (requiredRole === 'VIEWER') return true;
  if (userRole === 'EDITOR') {
    return requiredRole === 'EDITOR' || requiredRole === 'MEDIA_MANAGER';
  }
  if (userRole === 'REGISTRATION_MANAGER') {
    return requiredRole === 'REGISTRATION_MANAGER';
  }
  if (userRole === 'MEDIA_MANAGER') {
    return requiredRole === 'MEDIA_MANAGER';
  }
  return false;
}
