import { create } from 'zustand';
import type { User, AttendanceDay, WorkRecord, Task, LeaveRequest, LeaveBalance, Notification, DashboardStats, RegularizationRequest, Issue, Lang } from '../types';
import {
  CURRENT_USER, ADMIN_USER, SUPERVISOR_USER, ATTENDANCE_TODAY,
  WORK_RECORDS, TASKS, LEAVE_BALANCE, LEAVE_REQUESTS, NOTIFICATIONS,
  DASHBOARD_STATS, REGULARIZATION_REQUESTS, ISSUES, ALL_USERS
} from './mockData';

type AppRole = 'worker' | 'supervisor' | 'admin';

interface AppState {
  /* session */
  currentUser: User;
  activeRole: AppRole;
  lang: Lang;
  /* attendance */
  attendanceToday: AttendanceDay;
  punchedIn: boolean;
  /* work */
  workRecords: WorkRecord[];
  /* tasks */
  tasks: Task[];
  /* leave */
  leaveBalance: LeaveBalance;
  leaveRequests: LeaveRequest[];
  /* notifications */
  notifications: Notification[];
  unreadCount: number;
  /* dashboard */
  dashboardStats: DashboardStats;
  /* admin */
  allUsers: User[];
  regularizationRequests: RegularizationRequest[];
  issues: Issue[];
  /* actions */
  setActiveRole: (r: AppRole) => void;
  setLang: (l: Lang) => void;
  punchIn: () => void;
  punchOut: () => void;
  markWorkDone: (id: string, note?: string) => void;
  markWorkSkipped: (id: string, reason: string) => void;
  completeTask: (id: string, note?: string) => void;
  addTask: (t: Omit<Task, 'id'>) => void;
  applyLeave: (req: Omit<LeaveRequest, 'id' | 'appliedAt' | 'status'>) => void;
  approveLeave: (id: string) => void;
  rejectLeave: (id: string, note?: string) => void;
  approveRegularization: (id: string) => void;
  rejectRegularization: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resolveIssue: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: CURRENT_USER,
  activeRole: 'worker',
  lang: 'en',
  attendanceToday: ATTENDANCE_TODAY,
  punchedIn: true,
  workRecords: WORK_RECORDS,
  tasks: TASKS,
  leaveBalance: LEAVE_BALANCE,
  leaveRequests: LEAVE_REQUESTS,
  notifications: NOTIFICATIONS,
  unreadCount: NOTIFICATIONS.filter(n => !n.read).length,
  dashboardStats: DASHBOARD_STATS,
  allUsers: ALL_USERS,
  regularizationRequests: REGULARIZATION_REQUESTS,
  issues: ISSUES,

  setActiveRole: (r) => {
    const user = r === 'worker' ? CURRENT_USER : r === 'supervisor' ? SUPERVISOR_USER : ADMIN_USER;
    set({ activeRole: r, currentUser: user });
  },
  setLang: (l) => set({ lang: l }),

  punchIn: () => {
    const now = new Date().toISOString();
    set(s => ({
      punchedIn: true,
      attendanceToday: {
        ...s.attendanceToday,
        status: 'present',
        logs: [...s.attendanceToday.logs, { id: `al-${Date.now()}`, userId: s.currentUser.id, type: 'in', timestamp: now, method: 'gps', deviceId: s.currentUser.deviceId ?? 'dev', lat: 30.7046, lng: 76.7179 }],
      },
    }));
  },

  punchOut: () => {
    const now = new Date().toISOString();
    set(s => ({
      punchedIn: false,
      attendanceToday: {
        ...s.attendanceToday,
        totalHours: s.attendanceToday.totalHours + 3.5,
        logs: [...s.attendanceToday.logs, { id: `al-${Date.now()}`, userId: s.currentUser.id, type: 'out', timestamp: now, method: 'gps', deviceId: s.currentUser.deviceId ?? 'dev' }],
      },
    }));
  },

  markWorkDone: (id, note) => set(s => ({
    workRecords: s.workRecords.map(w => w.id === id ? { ...w, status: 'done', completedAt: new Date().toISOString(), notes: note ?? w.notes, checklist: w.checklist?.map(c => ({ ...c, done: true })) } : w),
  })),

  markWorkSkipped: (id, reason) => set(s => ({
    workRecords: s.workRecords.map(w => w.id === id ? { ...w, status: 'skipped', skipReason: reason as any } : w),
  })),

  completeTask: (id, note) => set(s => ({
    tasks: s.tasks.map(t => t.id === id ? { ...t, status: 'done', completedAt: new Date().toISOString(), completionNote: note } : t),
  })),

  addTask: (t) => set(s => ({
    tasks: [...s.tasks, { ...t, id: `t-${Date.now()}` }],
  })),

  applyLeave: (req) => set(s => ({
    leaveRequests: [...s.leaveRequests, { ...req, id: `lr-${Date.now()}`, status: 'pending', appliedAt: new Date().toISOString() }],
  })),

  approveLeave: (id) => set(s => ({
    leaveRequests: s.leaveRequests.map(r => r.id === id ? { ...r, status: 'approved', supervisorAction: 'approved' } : r),
    dashboardStats: { ...s.dashboardStats, pendingLeaveRequests: Math.max(0, s.dashboardStats.pendingLeaveRequests - 1) },
  })),

  rejectLeave: (id, note) => set(s => ({
    leaveRequests: s.leaveRequests.map(r => r.id === id ? { ...r, status: 'rejected', supervisorAction: 'rejected', supervisorNote: note } : r),
    dashboardStats: { ...s.dashboardStats, pendingLeaveRequests: Math.max(0, s.dashboardStats.pendingLeaveRequests - 1) },
  })),

  approveRegularization: (id) => set(s => ({
    regularizationRequests: s.regularizationRequests.map(r => r.id === id ? { ...r, status: 'approved' } : r),
    dashboardStats: { ...s.dashboardStats, pendingRegularizations: Math.max(0, s.dashboardStats.pendingRegularizations - 1) },
  })),

  rejectRegularization: (id) => set(s => ({
    regularizationRequests: s.regularizationRequests.map(r => r.id === id ? { ...r, status: 'rejected' } : r),
    dashboardStats: { ...s.dashboardStats, pendingRegularizations: Math.max(0, s.dashboardStats.pendingRegularizations - 1) },
  })),

  markNotificationRead: (id) => set(s => ({
    notifications: s.notifications.map(n => n.id === id ? { ...n, read: true } : n),
    unreadCount: Math.max(0, s.unreadCount - 1),
  })),

  markAllNotificationsRead: () => set(s => ({
    notifications: s.notifications.map(n => ({ ...n, read: true })),
    unreadCount: 0,
  })),

  resolveIssue: (id) => set(s => ({
    issues: s.issues.map(i => i.id === id ? { ...i, status: 'resolved' } : i),
    dashboardStats: { ...s.dashboardStats, openIssues: Math.max(0, s.dashboardStats.openIssues - 1) },
  })),
}));

