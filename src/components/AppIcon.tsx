import type { LucideIcon } from 'lucide-react-native';
import {
  Accessibility,
  ArrowLeft,
  BadgeCheck,
  Bell,
  Building2,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock3,
  CreditCard,
  FileText,
  FlaskConical,
  Headphones,
  HeartPulse,
  Home,
  Hospital,
  LogOut,
  MapPin,
  MessageSquareWarning,
  Pill,
  PhoneCall,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Siren,
  SlidersHorizontal,
  Sparkles,
  Star,
  Stethoscope,
  UserRound,
  UsersRound,
  WalletCards,
  X,
} from 'lucide-react-native';

export type IconName =
  | 'home'
  | 'unit'
  | 'requests'
  | 'dues'
  | 'account'
  | 'bell'
  | 'back'
  | 'forward'
  | 'shield'
  | 'family'
  | 'medical'
  | 'lab'
  | 'hospital'
  | 'accessibility'
  | 'emergency'
  | 'dental'
  | 'pill'
  | 'location'
  | 'phone'
  | 'clock'
  | 'calendar'
  | 'money'
  | 'check'
  | 'info'
  | 'search'
  | 'complaint'
  | 'support'
  | 'logout'
  | 'document'
  | 'profile'
  | 'chevron'
  | 'filter'
  | 'plus'
  | 'refresh'
  | 'close'
  | 'star'
  | 'sparkles';

const icons: Record<IconName, LucideIcon> = {
  home: Home,
  unit: Hospital,
  requests: FileText,
  dues: CreditCard,
  account: UserRound,
  bell: Bell,
  back: ChevronRight,
  forward: ArrowLeft,
  shield: ShieldCheck,
  family: UsersRound,
  medical: Stethoscope,
  lab: FlaskConical,
  hospital: Building2,
  accessibility: Accessibility,
  emergency: Siren,
  dental: HeartPulse,
  pill: Pill,
  location: MapPin,
  phone: PhoneCall,
  clock: Clock3,
  calendar: CalendarDays,
  money: WalletCards,
  check: Check,
  info: CircleAlert,
  search: Search,
  complaint: MessageSquareWarning,
  support: Headphones,
  logout: LogOut,
  document: FileText,
  profile: BadgeCheck,
  chevron: ChevronLeft,
  filter: SlidersHorizontal,
  plus: Plus,
  refresh: RefreshCw,
  close: X,
  star: Star,
  sparkles: Sparkles,
};

export function AppIcon({
  name,
  size = 22,
  color = '#123A56',
  weight = 'regular',
}: {
  name: IconName;
  size?: number;
  color?: string;
  weight?: 'light' | 'regular' | 'medium' | 'bold' | string;
}) {
  const Icon = icons[name];
  const strokeWidth =
    weight === 'light' ? 1.6 : weight === 'bold' ? 2.5 : weight === 'medium' ? 2.1 : 1.9;

  return <Icon color={color} size={size} strokeWidth={strokeWidth} />;
}
