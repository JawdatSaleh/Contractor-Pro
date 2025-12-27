import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  Session, User, Project, Employee, Invoice, Expense, 
  Payment, Quote, Notification, Milestone, Liability,
  ActivityLog, DailyReport
} from '@/types';
import { 
  mockEmployees, mockUsers, mockProjects, mockMilestones, mockDailyReports,
  mockInvoices, mockExpenses, mockPayments, mockQuotes, mockLiabilities,
  mockNotifications, mockActivityLogs
} from '@/data';

// ==================== Auth Store ====================
interface AuthState {
  session: Session | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuth: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      session: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        // Demo accounts
        const demoAccounts = [
          { email: 'admin@demo.sa', password: 'admin123', role: 'admin' as const, name: 'أحمد محمد العمري', userId: 'emp-001' },
          { email: 'pm@demo.sa', password: 'pm123', role: 'pm' as const, name: 'محمد عبدالله الشمري', userId: 'emp-002' },
          { email: 'finance@demo.sa', password: 'finance123', role: 'finance' as const, name: 'فهد ناصر الدوسري', userId: 'emp-004' },
          { email: 'user@demo.sa', password: 'user123', role: 'user' as const, name: 'عبدالرحمن علي الحربي', userId: 'emp-006' },
        ];
        
        const account = demoAccounts.find(a => a.email === email && a.password === password);
        
        if (account) {
          const session: Session = {
            email: account.email,
            name: account.name,
            role: account.role,
            org: 'ContractorPro',
            loginAt: new Date().toISOString(),
            userId: account.userId,
          };
          
          set({ session, isAuthenticated: true });
          return true;
        }
        
        return false;
      },
      
      logout: () => {
        set({ session: null, isAuthenticated: false });
      },
      
      checkAuth: () => {
        const { session } = get();
        return !!session;
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);

// ==================== Projects Store ====================
interface ProjectsState {
  projects: Project[];
  milestones: Milestone[];
  dailyReports: DailyReport[];
  getProject: (id: string) => Project | undefined;
  getProjectMilestones: (projectId: string) => Milestone[];
  getProjectReports: (projectId: string) => DailyReport[];
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addMilestone: (milestone: Milestone) => void;
  updateMilestone: (id: string, updates: Partial<Milestone>) => void;
  addDailyReport: (report: DailyReport) => void;
}

export const useProjectsStore = create<ProjectsState>()(
  persist(
    (set, get) => ({
      projects: mockProjects,
      milestones: mockMilestones,
      dailyReports: mockDailyReports,
      
      getProject: (id: string) => get().projects.find(p => p.id === id),
      
      getProjectMilestones: (projectId: string) => 
        get().milestones.filter(m => m.projectId === projectId).sort((a, b) => a.order - b.order),
      
      getProjectReports: (projectId: string) =>
        get().dailyReports.filter(r => r.projectId === projectId).sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        ),
      
      addProject: (project: Project) => 
        set(state => ({ projects: [...state.projects, project] })),
      
      updateProject: (id: string, updates: Partial<Project>) =>
        set(state => ({
          projects: state.projects.map(p => 
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        })),
      
      deleteProject: (id: string) =>
        set(state => ({ projects: state.projects.filter(p => p.id !== id) })),
      
      addMilestone: (milestone: Milestone) =>
        set(state => ({ milestones: [...state.milestones, milestone] })),
      
      updateMilestone: (id: string, updates: Partial<Milestone>) =>
        set(state => ({
          milestones: state.milestones.map(m => m.id === id ? { ...m, ...updates } : m),
        })),
      
      addDailyReport: (report: DailyReport) =>
        set(state => ({ dailyReports: [...state.dailyReports, report] })),
    }),
    {
      name: 'projects-storage',
    }
  )
);

// ==================== Finance Store ====================
interface FinanceState {
  invoices: Invoice[];
  expenses: Expense[];
  payments: Payment[];
  quotes: Quote[];
  liabilities: Liability[];
  getInvoice: (id: string) => Invoice | undefined;
  getProjectExpenses: (projectId: string) => Expense[];
  getProjectPayments: (projectId: string) => Payment[];
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (id: string, updates: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;
  addExpense: (expense: Expense) => void;
  updateExpense: (id: string, updates: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  addPayment: (payment: Payment) => void;
  deletePayment: (id: string) => void;
  addQuote: (quote: Quote) => void;
  updateQuote: (id: string, updates: Partial<Quote>) => void;
  deleteQuote: (id: string) => void;
  addLiability: (liability: Liability) => void;
  updateLiability: (id: string, updates: Partial<Liability>) => void;
  deleteLiability: (id: string) => void;
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      invoices: mockInvoices,
      expenses: mockExpenses,
      payments: mockPayments,
      quotes: mockQuotes,
      liabilities: mockLiabilities,
      
      getInvoice: (id: string) => get().invoices.find(i => i.id === id),
      
      getProjectExpenses: (projectId: string) =>
        get().expenses.filter(e => e.projectId === projectId),
      
      getProjectPayments: (projectId: string) =>
        get().payments.filter(p => p.projectId === projectId),
      
      addInvoice: (invoice: Invoice) =>
        set(state => ({ invoices: [...state.invoices, invoice] })),
      
      updateInvoice: (id: string, updates: Partial<Invoice>) =>
        set(state => ({
          invoices: state.invoices.map(i => i.id === id ? { ...i, ...updates } : i),
        })),
      
      deleteInvoice: (id: string) =>
        set(state => ({
          invoices: state.invoices.filter(i => i.id !== id),
        })),
      
      addExpense: (expense: Expense) =>
        set(state => ({ expenses: [...state.expenses, expense] })),
      
      updateExpense: (id: string, updates: Partial<Expense>) =>
        set(state => ({
          expenses: state.expenses.map(e => e.id === id ? { ...e, ...updates } : e),
        })),
      
      deleteExpense: (id: string) =>
        set(state => ({
          expenses: state.expenses.filter(e => e.id !== id),
        })),
      
      addPayment: (payment: Payment) =>
        set(state => ({ payments: [...state.payments, payment] })),
      
      deletePayment: (id: string) =>
        set(state => ({
          payments: state.payments.filter(p => p.id !== id),
        })),
      
      addQuote: (quote: Quote) =>
        set(state => ({ quotes: [...state.quotes, quote] })),
      
      updateQuote: (id: string, updates: Partial<Quote>) =>
        set(state => ({
          quotes: state.quotes.map(q => q.id === id ? { ...q, ...updates } : q),
        })),
      
      deleteQuote: (id: string) =>
        set(state => ({
          quotes: state.quotes.filter(q => q.id !== id),
        })),
      
      addLiability: (liability: Liability) =>
        set(state => ({ liabilities: [...state.liabilities, liability] })),
      
      updateLiability: (id: string, updates: Partial<Liability>) =>
        set(state => ({
          liabilities: state.liabilities.map(l => l.id === id ? { ...l, ...updates } : l),
        })),
      
      deleteLiability: (id: string) =>
        set(state => ({
          liabilities: state.liabilities.filter(l => l.id !== id),
        })),
    }),
    {
      name: 'finance-storage',
    }
  )
);

// ==================== HR Store ====================
interface HRState {
  employees: Employee[];
  users: User[];
  getEmployee: (id: string) => Employee | undefined;
  getEmployeesByDepartment: (department: string) => Employee[];
  addEmployee: (employee: Employee) => void;
  updateEmployee: (id: string, updates: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
}

export const useHRStore = create<HRState>()(
  persist(
    (set, get) => ({
      employees: mockEmployees,
      users: mockUsers,
      
      getEmployee: (id: string) => get().employees.find(e => e.id === id),
      
      getEmployeesByDepartment: (department: string) =>
        get().employees.filter(e => e.department === department),
      
      addEmployee: (employee: Employee) =>
        set(state => ({ 
          employees: [...state.employees, employee],
          users: [...state.users, {
            id: employee.id,
            name: employee.name,
            email: employee.email,
            role: employee.role,
            department: employee.department,
            avatar: employee.avatar,
            phone: employee.phone,
            status: employee.status === 'inactive' ? 'inactive' : 'active',
            createdAt: employee.hireDate,
          }],
        })),
      
      updateEmployee: (id: string, updates: Partial<Employee>) =>
        set(state => ({
          employees: state.employees.map(e => e.id === id ? { ...e, ...updates } : e),
          users: state.users.map(u => u.id === id ? { ...u, ...updates } : u),
        })),
      
      deleteEmployee: (id: string) =>
        set(state => ({ 
          employees: state.employees.filter(e => e.id !== id),
          users: state.users.filter(u => u.id !== id),
        })),
    }),
    {
      name: 'hr-storage',
    }
  )
);

// ==================== Notifications Store ====================
interface NotificationsState {
  notifications: Notification[];
  activityLogs: ActivityLog[];
  unreadCount: number;
  getUnreadNotifications: () => Notification[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Notification) => void;
  deleteNotification: (id: string) => void;
  addActivityLog: (log: ActivityLog) => void;
}

export const useNotificationsStore = create<NotificationsState>()(
  persist(
    (set, get) => ({
      notifications: mockNotifications,
      activityLogs: mockActivityLogs,
      unreadCount: mockNotifications.filter(n => !n.readAt).length,
      
      getUnreadNotifications: () => get().notifications.filter(n => !n.readAt),
      
      markAsRead: (id: string) =>
        set(state => {
          const updated = state.notifications.map(n =>
            n.id === id ? { ...n, readAt: new Date().toISOString() } : n
          );
          return {
            notifications: updated,
            unreadCount: updated.filter(n => !n.readAt).length,
          };
        }),
      
      markAllAsRead: () =>
        set(state => ({
          notifications: state.notifications.map(n => ({
            ...n,
            readAt: n.readAt || new Date().toISOString(),
          })),
          unreadCount: 0,
        })),
      
      addNotification: (notification: Notification) =>
        set(state => ({
          notifications: [notification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        })),
      
      deleteNotification: (id: string) =>
        set(state => {
          const notification = state.notifications.find(n => n.id === id);
          const wasUnread = notification && !notification.readAt;
          return {
            notifications: state.notifications.filter(n => n.id !== id),
            unreadCount: wasUnread ? state.unreadCount - 1 : state.unreadCount,
          };
        }),
      
      addActivityLog: (log: ActivityLog) =>
        set(state => ({ activityLogs: [log, ...state.activityLogs] })),
    }),
    {
      name: 'notifications-storage',
    }
  )
);

// ==================== UI Store ====================
interface UIState {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  toggleSidebarCollapse: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  sidebarOpen: true,
  sidebarCollapsed: false,
  toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
  toggleSidebarCollapse: () => set(state => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
}));
