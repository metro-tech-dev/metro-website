/**
 * File: src/components/ui/icons.ts
 * Purpose: Single entry point for all UI icons, re-exported from lucide-react.
 * Used by: All layout, section, UI, and page components that display icons.
 * Notes: Import icons from here rather than directly from lucide-react so the icon library stays swappable in one place.
 */

import { createElement, type FC, type SVGProps } from 'react';

export {
  Archive,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Briefcase,
  Calendar as CalendarBlank,
  ChevronDown as CaretDown,
  ChevronRight as CaretRight,
  CheckCircle2 as CheckCircle,
  Clock,
  Cpu,
  Download as DownloadSimple,
  ExternalLink as ArrowSquareOut,
  Eye,
  EyeOff as EyeSlash,
  FilePlus2 as FilePlus,
  FileText as Article,
  Globe,
  Handshake,
  Home as HouseSimple,
  Info,
  Landmark,
  Layers,
  LayoutDashboard,
  Loader2 as CircleNotch,
  Lock as LockKey,
  LogIn,
  LogOut,
  Mail as EnvelopeSimple,
  Menu,
  MessageCircle as ChatCircle,
  Pencil,
  Search as MagnifyingGlass,
  Trash2,
  TrendingUp,
  Users,
  X,
  X as Cross,
} from 'lucide-react';
export type { LucideIcon } from 'lucide-react';

export const LinkedinLogo: FC<SVGProps<SVGSVGElement>> = ({ className = '', ...props }) =>
  createElement(
    'svg',
    {
      'aria-hidden': true,
      viewBox: '0 0 24 24',
      fill: 'currentColor',
      className,
      ...props,
    },
    createElement('path', {
      d: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z',
    }),
  );
