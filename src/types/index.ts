// ==================== المستخدمون والأدوار ====================
export type UserRole = 'admin' | 'pm' | 'finance' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  avatar?: string;
  phone?: string;
  status: 'active' | 'inactive' | 'on_leave';
  createdAt: string;
}

export interface Session {
  email: string;
  name: string;
  role: UserRole;
  org: string;
  loginAt: string;
  avatar?: string;
  userId: string;
}

// ==================== المشاريع ====================
export type ProjectStatus = 'planning' | 'in_progress' | 'completed' | 'on_hold' | 'delayed';
export type RiskLevel = 'low' | 'medium' | 'high';

export interface Project {
  id: string;
  name: string;
  client: string;
  clientPhone?: string;
  location: string;
  description: string;
  status: ProjectStatus;
  risk: RiskLevel;
  budgetEstimated: number;
  budgetApproved: number;
  startDate: string;
  endDate: string;
  progress: number;
  managerId: string;
  teamIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  dueDate: string;
  progress: number;
  status: 'pending' | 'in_progress' | 'completed' | 'delayed';
  order: number;
}

export interface DailyReport {
  id: string;
  projectId: string;
  date: string;
  author: string;
  weather: string;
  workersCount: number;
  progress: string;
  issues?: string;
  notes?: string;
  createdAt: string;
}

// ==================== المالية ====================
export type ExpenseCategory = 'materials' | 'labor' | 'equipment' | 'transport' | 'other';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export type InvoiceStatus = 'draft' | 'approved' | 'sent' | 'paid' | 'overdue' | 'cancelled';
export type PaymentDirection = 'in' | 'out';
export type PaymentMethod = 'cash' | 'bank_transfer' | 'check' | 'credit_card';

export interface Expense {
  id: string;
  projectId: string;
  category: ExpenseCategory;
  vendor: string;
  description: string;
  amount: number;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  notes?: string;
  receiptUrl?: string;
  createdBy: string;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  projectId?: string;
  clientId: string;
  clientName: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  taxRate: number;
  discount: number;
  total: number;
  status: InvoiceStatus;
  dueDate: string;
  issuedAt: string;
  paidAt?: string;
  notes?: string;
  createdBy: string;
}

export interface Quote {
  id: string;
  quoteNumber: string;
  projectId?: string;
  clientId: string;
  clientName: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  taxRate: number;
  discount: number;
  total: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
  validUntil: string;
  createdAt: string;
  notes?: string;
  createdBy: string;
}

export interface Payment {
  id: string;
  direction: PaymentDirection;
  invoiceId?: string;
  projectId?: string;
  amount: number;
  date: string;
  method: PaymentMethod;
  status: PaymentStatus;
  reference?: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
}

export interface Liability {
  id: string;
  type: 'loan' | 'supplier_credit' | 'other';
  creditor: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  status: 'active' | 'paid' | 'overdue';
  notes?: string;
  projectId?: string;
  createdAt: string;
}

// ==================== الموارد البشرية ====================
export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  department: string;
  position: string;
  salary?: number;
  hireDate: string;
  status: 'active' | 'inactive' | 'on_leave';
  avatar?: string;
  emergencyContact?: string;
  address?: string;
  nationalId?: string;
}

// ==================== الإشعارات ====================
export type NotificationType = 'info' | 'warning' | 'error' | 'success';
export type NotificationCategory = 'project' | 'finance' | 'hr' | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  category: NotificationCategory;
  title: string;
  message: string;
  ref?: string;
  refType?: 'project' | 'invoice' | 'expense' | 'employee';
  createdAt: string;
  readAt?: string;
  userId?: string;
}

// ==================== سجل النشاط ====================
export interface ActivityLog {
  id: string;
  actor: string;
  actorId: string;
  action: string;
  entity: string;
  entityId: string;
  entityType: 'project' | 'invoice' | 'expense' | 'employee' | 'payment' | 'quote';
  details?: string;
  timestamp: string;
}

// ==================== الإعدادات ====================
export interface Settings {
  companyName: string;
  companyLogo?: string;
  currency: string;
  taxRate: number;
  language: 'ar' | 'en';
  timezone: string;
  notifications: {
    email: boolean;
    push: boolean;
    invoiceReminders: boolean;
    projectUpdates: boolean;
  };
}

// ==================== الصلاحيات ====================
export interface Permission {
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

export interface RolePermissions {
  dashboard: Permission;
  projects: Permission;
  finance: Permission;
  hr: Permission;
  settings: Permission;
  reports: Permission;
}

export const ROLE_PERMISSIONS: Record<UserRole, RolePermissions> = {
  admin: {
    dashboard: { view: true, create: true, edit: true, delete: true },
    projects: { view: true, create: true, edit: true, delete: true },
    finance: { view: true, create: true, edit: true, delete: true },
    hr: { view: true, create: true, edit: true, delete: true },
    settings: { view: true, create: true, edit: true, delete: true },
    reports: { view: true, create: true, edit: true, delete: true },
  },
  pm: {
    dashboard: { view: true, create: false, edit: false, delete: false },
    projects: { view: true, create: true, edit: true, delete: false },
    finance: { view: true, create: true, edit: false, delete: false },
    hr: { view: true, create: false, edit: false, delete: false },
    settings: { view: false, create: false, edit: false, delete: false },
    reports: { view: true, create: true, edit: false, delete: false },
  },
  finance: {
    dashboard: { view: true, create: false, edit: false, delete: false },
    projects: { view: true, create: false, edit: false, delete: false },
    finance: { view: true, create: true, edit: true, delete: true },
    hr: { view: false, create: false, edit: false, delete: false },
    settings: { view: false, create: false, edit: false, delete: false },
    reports: { view: true, create: true, edit: false, delete: false },
  },
  user: {
    dashboard: { view: true, create: false, edit: false, delete: false },
    projects: { view: true, create: false, edit: false, delete: false },
    finance: { view: false, create: false, edit: false, delete: false },
    hr: { view: false, create: false, edit: false, delete: false },
    settings: { view: false, create: false, edit: false, delete: false },
    reports: { view: false, create: false, edit: false, delete: false },
  },
};

// ==================== الترجمات ====================
export const STATUS_LABELS: Record<string, string> = {
  // Project Status
  planning: 'قيد التخطيط',
  in_progress: 'قيد التنفيذ',
  completed: 'مكتمل',
  on_hold: 'متوقف',
  delayed: 'متأخر',
  // Invoice Status
  draft: 'مسودة',
  approved: 'معتمد',
  sent: 'مرسل',
  paid: 'مدفوع',
  overdue: 'متأخر',
  cancelled: 'ملغي',
  // Quote Status
  accepted: 'مقبول',
  rejected: 'مرفوض',
  expired: 'منتهي',
  // Payment Status
  pending: 'معلق',
  failed: 'فشل',
  refunded: 'مسترد',
  // Employee Status
  active: 'نشط',
  inactive: 'غير نشط',
  on_leave: 'في إجازة',
  // Risk Level
  low: 'منخفض',
  medium: 'متوسط',
  high: 'عالي',
};

export const EXPENSE_CATEGORIES: Record<ExpenseCategory, string> = {
  materials: 'مواد بناء',
  labor: 'أجور عمالة',
  equipment: 'معدات',
  transport: 'نقل ومواصلات',
  other: 'أخرى',
};

export const PAYMENT_METHODS: Record<PaymentMethod, string> = {
  cash: 'نقدي',
  bank_transfer: 'تحويل بنكي',
  check: 'شيك',
  credit_card: 'بطاقة ائتمان',
};

export const DEPARTMENTS = [
  'الإدارة العامة',
  'إدارة المشاريع',
  'المالية والمحاسبة',
  'الموارد البشرية',
  'المشتريات',
  'الهندسة',
  'السلامة والجودة',
  'اللوجستيات',
];

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'مدير النظام',
  pm: 'مدير مشاريع',
  finance: 'محاسب',
  user: 'مستخدم',
};
