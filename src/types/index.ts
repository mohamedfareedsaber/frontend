export type RequestStatus =
  | 'تم إنشاء الطلب'
  | 'بانتظار الموافقة'
  | 'تمت الموافقة'
  | 'تم تحديد الموعد'
  | 'قيد التنفيذ'
  | 'مكتمل جزئيًا'
  | 'مكتمل'
  | 'مرفوض'
  | 'ملغي';

export type PaymentStatus =
  'مسدد' | 'مسدد جزئيًا' | 'مستحق' | 'متأخر' | 'معفى' | 'تحت التسوية';
export type ComplaintStatus =
  'تم الاستلام' | 'تحت الفحص' | 'تم التصعيد' | 'تم الرد' | 'تم الحل' | 'مغلقة';

export type TimelineEntry = {
  label: string;
  date: string;
  note?: string;
  completed: boolean;
};

export type ServiceStep = {
  id: string;
  name: string;
  status: 'مكتمل' | 'مجدول' | 'منتظر';
};

export type ServiceRequest = {
  id: string;
  title: string;
  category: string;
  provider: string;
  providerId: string;
  requestedAt: string;
  status: RequestStatus;
  completedUnits: number;
  totalUnits: number;
  totalCost: number;
  authorityShare: number;
  memberShare: number;
  appointment?: string;
  referralNumber: string;
  approvalNumber?: string;
  nextAction: string;
  doctor: string;
  unit: string;
  instructions: string[];
  documents: string[];
  items: ServiceStep[];
  timeline: TimelineEntry[];
};

export type FamilyMember = {
  id: string;
  name: string;
  relation: string;
  birthDate: string;
  age: number;
  nationalIdMasked: string;
  memberId: string;
  status: string;
  doctor: string;
  unit: string;
  chronicConditions: string[];
  lastVisit: string;
  activeRequests: number;
};

export type ServiceCategory = {
  id: string;
  title: string;
  icon: string;
  description: string;
  needsReferral: boolean;
  needsApproval: boolean;
  contribution: string;
  exemptions: string;
  examples: string[];
  requiredDocuments: string[];
};

export type Provider = {
  id: string;
  name: string;
  type: string;
  sector: string;
  governorate: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  distance: string;
  availableNow: boolean;
  needsReferral: boolean;
  specialties: string[];
  rating: number;
  lat: number;
  lng: number;
};

export type Payment = {
  id: string;
  period: string;
  amount: number;
  memberShare: number;
  employerShare: number;
  stateShare: number;
  status: PaymentStatus;
  paidAt?: string;
  method?: string;
  receipt?: string;
};

export type InstallmentPlan = {
  id: string;
  months: 3 | 6 | 12;
  title: string;
  monthlyAmount: number;
  totalAmount: number;
  firstPaymentDate: string;
  recommended?: boolean;
};

export type Complaint = {
  id: string;
  category: string;
  title: string;
  description: string;
  provider?: string;
  createdAt: string;
  status: ComplaintStatus;
  lastUpdate: string;
  response?: string;
  timeline: TimelineEntry[];
};

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  date: string;
  type: 'request' | 'payment' | 'appointment' | 'general';
  read: boolean;
};
