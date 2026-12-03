// Core domain types

export type Role = 'worker' | 'store_staff' | 'supervisor' | 'admin' | 'super_admin';
export type Department = 'hostel_housekeeping' | 'academic_housekeeping' | 'mess' | 'catering' | 'inventory';
export type Lang = 'en' | 'hi' | 'pa';

export interface User {
  id: string;
  employeeId: string;
  name: string;
  phone: string;
  role: Role;
  department: Department;
  supervisorId?: string;
  status: 'active' | 'inactive';
  deviceId?: string;
  photo?: string;
  joiningDate: string;
  language: Lang;
}

export type PunchMethod = 'gps' | 'qr' | 'manual';
export type AttendanceStatus = 'present' | 'late' | 'half_day' | 'absent' | 'on_leave' | 'weekly_off' | 'holiday';

export interface AttendanceLog {
  id: string;
  userId: string;
  type: 'in' | 'out';
  timestamp: string;
  lat?: number;
  lng?: number;
  method: PunchMethod;
  selfieUrl?: string;
  deviceId: string;
  flag?: 'out_of_zone' | 'time_mismatch' | 'duplicate_gps';
  syncedAt?: string;
  offline?: boolean;
}

export interface AttendanceDay {
  userId: string;
  date: string;
  status: AttendanceStatus;
  totalHours: number;
  lateMinutes: number;
  regularized: boolean;
  logs: AttendanceLog[];
}

export type WorkStatus = 'pending' | 'in_progress' | 'done' | 'skipped' | 'needs_attention';
export type SkipReason = 'locked' | 'occupied' | 'student_request' | 'other';

export interface WorkRecord {
  id: string;
  assignmentId: string;
  userId: string;
  locationId: string;
  locationName: string;
  date: string;
  shift: string;
  taskType: string;
  status: WorkStatus;
  startedAt?: string;
  completedAt?: string;
  skipReason?: SkipReason;
  photoUrls?: string[];
  notes?: string;
  checklist?: ChecklistItem[];
  verifiedBy?: string;
  verificationStatus?: 'pass' | 'fail' | 'rework';
}

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export type TaskPriority = 'low' | 'normal' | 'urgent';
export type TaskStatus = 'pending' | 'in_progress' | 'done' | 'blocked';

export interface Task {
  id: string;
  title: string;
  description?: string;
  locationId?: string;
  locationName?: string;
  dueDate?: string;
  priority: TaskPriority;
  assignedBy?: string;
  assignedTo: string;
  status: TaskStatus;
  recurrence?: 'daily' | 'weekly' | 'monthly';
  source: 'system' | 'supervisor' | 'self';
  carriedOver?: boolean;
  attachments?: string[];
  completionNote?: string;
  completedAt?: string;
}

export type LeaveType = 'casual' | 'sick' | 'earned' | 'unpaid' | 'comp_off' | 'emergency' | 'maternity_paternity';
export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface LeaveRequest {
  id: string;
  userId: string;
  userName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  halfDay?: boolean;
  reason: string;
  attachmentUrl?: string;
  status: LeaveStatus;
  appliedAt: string;
  supervisorId?: string;
  supervisorAction?: 'approved' | 'rejected';
  supervisorNote?: string;
  adminAction?: 'approved' | 'rejected';
}

export interface LeaveBalance {
  userId: string;
  casual: number;
  sick: number;
  earned: number;
  comp_off: number;
  unpaid: number;
  emergency: number;
  maternity_paternity: number;
}

export interface Location {
  id: string;
  parentId?: string;
  type: 'campus' | 'hostel' | 'block' | 'floor' | 'room' | 'classroom' | 'station' | 'store' | 'lab' | 'corridor' | 'washroom' | 'common_area';
  name: string;
  geofence?: { lat: number; lng: number; radius: number };
  qrCode?: string;
}

export interface Department_Info {
  id: string;
  name: string;
  defaultShiftIds: string[];
}

export interface Shift {
  id: string;
  departmentId: string;
  name: string;
  start: string;
  end: string;
  graceMins: number;
  minHours: number;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'assignment' | 'task_change' | 'leave_decision' | 'regularization' | 'rework' | 'announcement' | 'reminder';
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actor: string;
  actorName: string;
  action: string;
  entity: string;
  entityId: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
  timestamp: string;
}

export interface RegularizationRequest {
  id: string;
  userId: string;
  userName: string;
  date: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  originalLog?: AttendanceLog;
}

export interface Issue {
  id: string;
  locationId: string;
  locationName: string;
  reportedBy: string;
  category: 'plumbing' | 'electrical' | 'damage' | 'pest' | 'safety' | 'supply_shortage';
  description: string;
  photoUrl?: string;
  status: 'open' | 'assigned' | 'resolved';
  createdAt: string;
}

export interface DashboardStats {
  totalStaff: number;
  presentToday: number;
  absentToday: number;
  onLeaveToday: number;
  coveragePercent: number;
  pendingLeaveRequests: number;
  pendingRegularizations: number;
  openIssues: number;
  locationsAssigned: number;
  locationsDone: number;
  locationsMissed: number;
}
