import type { User, AttendanceDay, WorkRecord, Task, LeaveRequest, LeaveBalance, Notification, DashboardStats, Location, RegularizationRequest, Issue } from '../types';

export const CURRENT_USER: User = {
  id: 'u1', employeeId: 'EMP001', name: 'Ramesh Kumar', phone: '+919876543210',
  role: 'worker', department: 'mess', supervisorId: 'u10', status: 'active',
  deviceId: 'dev-abc123', joiningDate: '2024-01-15', language: 'hi',
};
export const SUPERVISOR_USER: User = {
  id: 'u10', employeeId: 'SUP001', name: 'Priya Sharma', phone: '+919876543211',
  role: 'supervisor', department: 'mess', status: 'active', joiningDate: '2022-06-01', language: 'en',
};
export const ADMIN_USER: User = {
  id: 'u20', employeeId: 'ADM001', name: 'Vikram Singh', phone: '+919876543212',
  role: 'admin', department: 'hostel_housekeeping', status: 'active', joiningDate: '2020-03-01', language: 'en',
};
export const ALL_USERS: User[] = [
  CURRENT_USER, SUPERVISOR_USER, ADMIN_USER,
  { id: 'u2', employeeId: 'EMP002', name: 'Suresh Patel', phone: '+919812345678', role: 'worker', department: 'hostel_housekeeping', supervisorId: 'u10', status: 'active', joiningDate: '2024-02-01', language: 'hi' },
  { id: 'u3', employeeId: 'EMP003', name: 'Anita Devi', phone: '+919823456789', role: 'worker', department: 'academic_housekeeping', supervisorId: 'u10', status: 'active', joiningDate: '2023-11-15', language: 'pa' },
  { id: 'u4', employeeId: 'EMP004', name: 'Mohan Lal', phone: '+919834567890', role: 'store_staff', department: 'inventory', supervisorId: 'u20', status: 'active', joiningDate: '2023-05-20', language: 'hi' },
  { id: 'u5', employeeId: 'EMP005', name: 'Kavita Rani', phone: '+919845678901', role: 'worker', department: 'mess', supervisorId: 'u10', status: 'active', joiningDate: '2024-03-10', language: 'hi' },
  { id: 'u6', employeeId: 'EMP006', name: 'Deepak Verma', phone: '+919856789012', role: 'worker', department: 'catering', supervisorId: 'u10', status: 'active', joiningDate: '2024-04-01', language: 'en' },
];

const d = new Date().toISOString().slice(0, 10);

export const ATTENDANCE_TODAY: AttendanceDay = {
  userId: 'u1', date: d, status: 'present', totalHours: 3.5, lateMinutes: 0, regularized: false,
  logs: [{ id: 'al1', userId: 'u1', type: 'in', timestamp: d + 'T06:24:00', lat: 30.7046, lng: 76.7179, method: 'qr', deviceId: 'dev-abc123', syncedAt: d + 'T06:24:05' }],
};

export const WORK_RECORDS: WorkRecord[] = [
  { id: 'wr1', assignmentId: 'a1', userId: 'u1', locationId: 'l1', locationName: 'Serving Counter 2', date: d, shift: 'Breakfast', taskType: 'Setup', status: 'pending', checklist: [{ id: 'c1', label: 'Wipe counter', done: false }, { id: 'c2', label: 'Restock steel plates', done: false }, { id: 'c3', label: 'Check hot water urn', done: false }] },
  { id: 'wr2', assignmentId: 'a2', userId: 'u1', locationId: 'l2', locationName: 'Dining Tables 5-8', date: d, shift: 'Breakfast', taskType: 'Service', status: 'pending', checklist: [{ id: 'c4', label: 'Wipe tables', done: false }, { id: 'c5', label: 'Set out condiments', done: false }] },
  { id: 'wr3', assignmentId: 'a3', userId: 'u1', locationId: 'l3', locationName: 'Dish Return Area', date: d, shift: 'Breakfast', taskType: 'Collection', status: 'done', completedAt: d + 'T07:15:00', checklist: [{ id: 'c6', label: 'Clear dishes', done: true }, { id: 'c7', label: 'Sanitize surface', done: true }] },
  { id: 'wr4', assignmentId: 'a4', userId: 'u1', locationId: 'l4', locationName: 'Wash Area', date: d, shift: 'Breakfast', taskType: 'Cleanup', status: 'done', completedAt: d + 'T07:45:00' },
  { id: 'wr5', assignmentId: 'a5', userId: 'u1', locationId: 'l5', locationName: 'Serving Counter 1', date: d, shift: 'Breakfast', taskType: 'Serving', status: 'pending' },
  { id: 'wr6', assignmentId: 'a6', userId: 'u1', locationId: 'l6', locationName: 'Floor Mopping', date: d, shift: 'Breakfast', taskType: 'Cleanup', status: 'pending' },
];

export const TASKS: Task[] = [
  { id: 't1', title: 'Restock napkins at Counter 2', description: 'Bring from store room B', locationId: 'l1', locationName: 'Serving Counter 2', dueDate: d, priority: 'urgent', assignedBy: 'u10', assignedTo: 'u1', status: 'pending', source: 'supervisor' },
  { id: 't2', title: 'Check flour delivery', dueDate: d, priority: 'normal', assignedBy: 'u10', assignedTo: 'u1', status: 'in_progress', source: 'supervisor' },
  { id: 't3', title: 'Deep clean cold storage', dueDate: d, priority: 'low', assignedTo: 'u1', status: 'pending', source: 'self', recurrence: 'weekly' },
  { id: 't4', title: 'Replace mop heads', dueDate: d, priority: 'normal', assignedTo: 'u1', status: 'done', source: 'self', completedAt: d + 'T07:00:00' },
];

export const LEAVE_BALANCE: LeaveBalance = { userId: 'u1', casual: 6, sick: 8, earned: 12, comp_off: 2, unpaid: 0, emergency: 2, maternity_paternity: 0 };

export const LEAVE_REQUESTS: LeaveRequest[] = [
  { id: 'lr1', userId: 'u2', userName: 'Suresh Patel', type: 'sick', startDate: d, endDate: d, reason: 'Fever', status: 'pending', appliedAt: d + 'T05:00:00', supervisorId: 'u10' },
  { id: 'lr2', userId: 'u3', userName: 'Anita Devi', type: 'casual', startDate: d, endDate: d, reason: 'Personal work', status: 'pending', appliedAt: d + 'T04:30:00', supervisorId: 'u10' },
  { id: 'lr3', userId: 'u5', userName: 'Kavita Rani', type: 'earned', startDate: '2026-12-10', endDate: '2026-12-12', reason: 'Family function', status: 'approved', appliedAt: '2026-12-01T10:00:00', supervisorId: 'u10', supervisorAction: 'approved' },
  { id: 'lr4', userId: 'u1', userName: 'Ramesh Kumar', type: 'casual', startDate: '2026-11-20', endDate: '2026-11-20', reason: 'Doctor visit', status: 'approved', appliedAt: '2026-11-18T09:00:00', supervisorId: 'u10', supervisorAction: 'approved' },
];

export const NOTIFICATIONS: Notification[] = [
  { id: 'n1', userId: 'u1', type: 'assignment', title: 'New Station Assigned', body: 'Serving Counter 2 added to your breakfast shift', read: false, createdAt: d + 'T05:30:00' },
  { id: 'n2', userId: 'u1', type: 'reminder', title: 'Punch-in Reminder', body: 'Your breakfast shift starts in 15 minutes', read: true, createdAt: d + 'T06:15:00' },
  { id: 'n3', userId: 'u1', type: 'leave_decision', title: 'Leave Approved', body: 'Your casual leave on Nov 20 was approved', read: true, createdAt: '2026-11-18T14:00:00' },
  { id: 'n4', userId: 'u1', type: 'task_change', title: 'Urgent Task Added', body: 'Restock napkins at Counter 2 - urgent', read: false, createdAt: d + 'T06:00:00' },
];

export const DASHBOARD_STATS: DashboardStats = {
  totalStaff: 6, presentToday: 4, absentToday: 1, onLeaveToday: 1,
  coveragePercent: 67, pendingLeaveRequests: 2, pendingRegularizations: 1,
  openIssues: 3, locationsAssigned: 24, locationsDone: 16, locationsMissed: 2,
};

export const LOCATIONS: Location[] = [
  { id: 'loc1', type: 'hostel', name: 'Hostel Block A' },
  { id: 'loc2', parentId: 'loc1', type: 'floor', name: 'Floor 1' },
  { id: 'loc3', parentId: 'loc2', type: 'room', name: 'Room 101' },
  { id: 'loc9', type: 'station', name: 'Central Mess Hall 1' },
];

export const REGULARIZATION_REQUESTS: RegularizationRequest[] = [
  { id: 'rr1', userId: 'u2', userName: 'Suresh Patel', date: d, reason: 'Phone battery died, could not punch out', status: 'pending', submittedAt: d + 'T14:30:00' },
];

export const ISSUES: Issue[] = [
  { id: 'i1', locationId: 'loc5', locationName: 'Washroom 1A', reportedBy: 'u2', category: 'plumbing', description: 'Tap dripping', status: 'open', createdAt: d + 'T07:00:00' },
  { id: 'i2', locationId: 'loc7', locationName: 'Class 201', reportedBy: 'u3', category: 'electrical', description: 'Fan not working', status: 'assigned', createdAt: '2026-12-02T10:00:00' },
  { id: 'i3', locationId: 'loc11', locationName: 'Serving Counter 2', reportedBy: 'u1', category: 'supply_shortage', description: 'No sanitizer refill', status: 'open', createdAt: d + 'T06:50:00' },
];

